export function validateRequest({ start, durationMinutes }) {
  const duration = Number(durationMinutes);
  if (!Number.isInteger(duration) || duration <= 0 || !/^([01]\d|2[0-3]):[0-5]\d$/.test(start || '') || toMinutes(start) + duration > 1440) {
    return { reasonCode: 'invalid_time', message: 'Enter a valid start time and a whole duration from 1 minute that ends by 24:00.' };
  }
  return null;
}
export function toMinutes(time) { const [h, m] = time.split(':').map(Number); return h * 60 + m; }
