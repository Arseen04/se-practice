import { checkAvailability, bookings } from './availability.js';
const form = document.querySelector('#checker');
form.addEventListener('submit', event => {
  event.preventDefault();
  const result = checkAvailability({ start: form.start.value, durationMinutes: form.durationMinutes.value, roomBlocked: form.roomBlocked.checked, now: form.now.value });
  document.querySelector('#decision').textContent = `${result.isAvailable ? 'Available' : 'Unavailable'} — ${result.message}`;
  document.querySelector('#reason').textContent = `reasonCode: ${result.reasonCode}`;
  document.querySelector('#reason').dataset.code = result.reasonCode;
  document.querySelector('#decision').dataset.available = String(result.isAvailable);
  if (bookings.length !== 2) throw new Error('Fixed booking data changed');
});
