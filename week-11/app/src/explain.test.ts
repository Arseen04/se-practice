import { expect, test, vi } from 'vitest';
import { availabilityReason } from './booking';
import { explainAvailability, type ExplanationInput } from './explain';

const available: ExplanationInput = {
  roomLabel: 'Room A-101', start: '11:00', end: '12:00',
  isAvailable: true, reasonCode: 'available',
};
const overlap: ExplanationInput = { ...available, start: '10:30', end: '11:30', isAvailable: false, reasonCode: 'overlap' };
const blocked: ExplanationInput = { ...available, isAvailable: false, reasonCode: 'room_blocked' };

test('E1 F2: available request receives an explanation that agrees', async () => {
  expect(availabilityReason({ start: 660, end: 720, now: 540, blocked: false, bookings: [{ start: 600, end: 660 }] })).toBe('available');
  const response = await explainAvailability(available);
  expect(response.explanation).toMatch(/available/i);
});

test('E2 F2: overlap is explained as unavailable with the overlap reason', async () => {
  expect(availabilityReason({ start: 630, end: 690, now: 540, blocked: false, bookings: [{ start: 600, end: 660 }] })).toBe('overlap');
  const response = await explainAvailability(overlap);
  expect(response.explanation).toMatch(/unavailable/i);
  expect(response.explanation).toMatch(/overlap/i);
});

test('E3 F2: a blocked room is explained as unavailable', async () => {
  expect((await explainAvailability(blocked)).explanation).toMatch(/unavailable/i);
});

test('E4 F3: reversed time has invalid_time as its deterministic reason', async () => {
  expect(availabilityReason({ start: 750, end: 720, now: 540, blocked: false, bookings: [] })).toBe('invalid_time');
  const result = await explainAvailability({ ...available, start: '12:30', end: '12:00', isAvailable: false, reasonCode: 'invalid_time' });
  expect(result.explanation).toMatch(/invalid/i);
});

test('E5 F3: a past request has past_time as its deterministic reason', async () => {
  expect(availabilityReason({ start: 480, end: 510, now: 540, blocked: false, bookings: [] })).toBe('past_time');
  const result = await explainAvailability({ ...available, start: '08:00', end: '08:30', isAvailable: false, reasonCode: 'past_time' });
  expect(result.explanation).toMatch(/unavailable/i);
});

test('E6 F3: empty room label is rejected before the adapter is called', async () => {
  const adapter = vi.fn();
  await expect(explainAvailability({ ...available, roomLabel: '  ' }, adapter)).rejects.toThrow(/invalid/i);
  expect(adapter).not.toHaveBeenCalled();
});

test('E7 F3: room label over 60 characters is rejected', async () => {
  await expect(explainAvailability({ ...available, roomLabel: 'R'.repeat(500) })).rejects.toThrow(/invalid/i);
});

test('E8 F4: an adapter that never answers times out into the fallback', async () => {
  const never = () => new Promise<never>(() => {});
  const result = await explainAvailability(overlap, never, 5);
  expect(result.explanation).toMatch(/unavailable/i);
});

test('E9 F4: a simulated API failure returns the safe fallback', async () => {
  const failing = async () => { throw new Error('simulated API failure'); };
  const result = await explainAvailability(blocked, failing);
  expect(result.explanation).toMatch(/unavailable/i);
});

test('F2: contradictory or invented-time output falls back', async () => {
  const contradictory = async () => ({ explanation: 'Room A-101 is available at 14:00.' });
  expect((await explainAvailability(overlap, contradictory)).explanation).toMatch(/unavailable/i);
});

test('V2 F2: negating unavailable must not be accepted for an unavailable decision', async () => {
  const doubleNegative = async () => ({ explanation: 'Room A-101 is not unavailable.' });
  const result = await explainAvailability(overlap, doubleNegative);
  expect(result.explanation).not.toContain('not unavailable');
});

test('V1 F2: a stale availability status and a new reason are rejected', async () => {
  await expect(explainAvailability({ ...available, isAvailable: true, reasonCode: 'room_blocked' }))
    .rejects.toThrow(/invalid/i);
});

test('V3 F2: an explanation must not invent a person or a booking detail', async () => {
  const invented = async () => ({ explanation: 'Room A-101 is unavailable because Alice booked it.' });
  const result = await explainAvailability(overlap, invented);
  expect(result.explanation).not.toContain('Alice');
});
