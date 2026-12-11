import { toMinutes, validateRequest } from './validation.js';
export const bookings = Object.freeze([{ id: 'B1', start: '10:00', end: '11:00' }, { id: 'B2', start: '14:00', end: '15:00' }]);
export function checkAvailability({ start, durationMinutes, roomBlocked, now }, fixedBookings = bookings) {
  const invalid = validateRequest({ start, durationMinutes });
  if (invalid) return { isAvailable: false, ...invalid };
  const startMin = toMinutes(start), endMin = startMin + Number(durationMinutes);
  if (startMin <= toMinutes(now)) return { isAvailable: false, reasonCode: 'past_time', message: 'Choose a start time later than now.' };
  if (Number(durationMinutes) > 120) return { isAvailable: false, reasonCode: 'too_long', message: `${durationMinutes} minutes is too long: a booking can last at most 120 minutes. Choose 120 or less.` };
  if (roomBlocked) return { isAvailable: false, reasonCode: 'room_blocked', message: 'Room A-101 is blocked.' };
  const overlap = fixedBookings.find(b => startMin < toMinutes(b.end) && endMin > toMinutes(b.start));
  if (overlap) return { isAvailable: false, reasonCode: 'overlap', message: `Overlaps booking ${overlap.start}–${overlap.end}.` };
  return { isAvailable: true, reasonCode: 'available', message: `Room A-101 is available ${start}–${String(Math.floor(endMin / 60)).padStart(2,'0')}:${String(endMin % 60).padStart(2,'0')}.` };
}
