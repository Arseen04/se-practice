import test from 'node:test';
import assert from 'node:assert/strict';
import { bookings, checkAvailability } from '../src/availability.js';

const request = (start, durationMinutes, roomBlocked = false) =>
  checkAvailability({ start, durationMinutes, roomBlocked, now: '09:00' });

test('C1: zero duration is invalid_time', () => {
  assert.equal(request('11:30', 0).reasonCode, 'invalid_time');
});

test('C2: 120 minutes remains available', () => {
  assert.equal(request('11:30', 120).reasonCode, 'available');
});

test('C3: 121 minutes is too_long and explains the limit', () => {
  const result = request('11:30', 121);
  assert.equal(result.reasonCode, 'too_long');
  assert.match(result.message, /121/);
  assert.match(result.message, /120/);
  assert.match(result.message, /choose/i);
});

test('C4: an overlapping booking remains unavailable', () => {
  assert.equal(request('10:30', 60).reasonCode, 'overlap');
});

test('C5: a blocked room remains unavailable', () => {
  assert.equal(request('11:30', 60, true).reasonCode, 'room_blocked');
});

test('C6: an adjacent booking interval remains available', () => {
  assert.equal(request('13:00', 60).reasonCode, 'available');
});

test('C7: the fixed bookings are unchanged', () => {
  assert.deepEqual(bookings, [
    { id: 'B1', start: '10:00', end: '11:00' },
    { id: 'B2', start: '14:00', end: '15:00' },
  ]);
});
