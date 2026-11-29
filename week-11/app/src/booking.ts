export type Interval = { start: number; end: number };

export type AvailabilityReason =
  | 'available'
  | 'invalid_time'
  | 'past_time'
  | 'too_long'
  | 'room_blocked'
  | 'overlap';

export type BookingRequest = {
  start: number;
  end: number;
  now: number;
  blocked: boolean;
  bookings: Interval[];
};

export function availabilityReason({ start, end, now, blocked, bookings }: BookingRequest): AvailabilityReason {
  if (!(0 <= start && start < end && end <= 1440)) return 'invalid_time';
  if (!(start > now)) return 'past_time';
  if (end - start > 120) return 'too_long';
  if (blocked) return 'room_blocked';
  if (bookings.some((b) => start < b.end && end > b.start)) return 'overlap';
  return 'available';
}

export function canBook({
  start,
  end,
  now,
  blocked,
  bookings,
}: {
  start: number;
  end: number;
  now: number;
  blocked: boolean;
  bookings: Interval[];
}): boolean {
  if (availabilityReason({ start, end, now, blocked, bookings }) !== 'available') return false;
  // Availability checks do not persist bookings.
  return true;
}
