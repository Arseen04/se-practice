import type { AvailabilityReason } from './booking';

export type ExplanationInput = {
  roomLabel: string;
  start: string;
  end: string;
  isAvailable: boolean;
  reasonCode: AvailabilityReason;
};

export type ExplanationOutput = { explanation: string };
export type ExplanationAdapter = (input: ExplanationInput, systemInstruction: string) => Promise<ExplanationOutput>;

export const SYSTEM_INSTRUCTION =
  'Use only roomLabel, start, end, isAvailable, and reasonCode. Explain the given decision in no more than two short sentences. Do not invent bookings, people, or times. Never change the status. Return only {"explanation":"..."}.';

const REASONS: AvailabilityReason[] = [
  'available', 'invalid_time', 'past_time', 'too_long', 'room_blocked', 'overlap',
];

function fallback(input: ExplanationInput): ExplanationOutput {
  const text: Record<AvailabilityReason, string> = {
    available: `${input.roomLabel} is available from ${input.start} to ${input.end}.`,
    invalid_time: 'This time range is invalid, so the room is unavailable.',
    past_time: 'The start time has already passed, so the room is unavailable.',
    too_long: 'This request is longer than the 120-minute limit, so the room is unavailable.',
    room_blocked: 'This room is blocked, so it is unavailable.',
    overlap: 'This room is unavailable because the requested time overlaps an existing booking.',
  };
  return { explanation: text[input.reasonCode] };
}

function validTime(value: string, allowEndOfDay = false): boolean {
  if (allowEndOfDay && value === '24:00') return true;
  if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(value)) return false;
  return true;
}

function validInput(input: ExplanationInput): boolean {
  return Boolean(
    input && typeof input.roomLabel === 'string' &&
    input.roomLabel.trim().length >= 1 && input.roomLabel.trim().length <= 60 &&
    typeof input.start === 'string' && validTime(input.start) &&
    typeof input.end === 'string' && validTime(input.end, true) &&
    typeof input.isAvailable === 'boolean' && REASONS.includes(input.reasonCode) &&
    (input.isAvailable === (input.reasonCode === 'available')),
  );
}

function validOutput(output: ExplanationOutput, input: ExplanationInput): boolean {
  if (!output || typeof output.explanation !== 'string') return false;
  const text = output.explanation.trim();
  if (!text || text.length > 280) return false;
  const sentences = text.split(/[.!?]+/).filter((part) => part.trim());
  if (sentences.length > 2) return false;

  const statusAvailable = /\bavailable\b/i.test(text) && !/\bunavailable\b/i.test(text) && !/\bnot available\b/i.test(text);
  const statusUnavailable = /\bunavailable\b|\bnot available\b/i.test(text);
  if (input.isAvailable ? !statusAvailable : (!statusUnavailable || statusAvailable)) return false;

  const times = text.match(/\b(?:[01]?\d|2[0-3]):[0-5]\d\b/g) ?? [];
  if (!times.every((time) => time === input.start || time === input.end)) return false;

  // Only accept the explanation template supported by the deterministic facts. This prevents
  // a model from adding a person, a booking detail, or misleading status wording.
  return text === fallback(input).explanation;
}

export const mockAdapter: ExplanationAdapter = async (input) => {
  const explanation = input.isAvailable
    ? `${input.roomLabel} is available from ${input.start} to ${input.end}.`
    : fallback(input).explanation;
  return { explanation };
};

export async function explainAvailability(
  input: ExplanationInput,
  adapter: ExplanationAdapter = mockAdapter,
  timeoutMs = 1200,
): Promise<ExplanationOutput> {
  if (!validInput(input)) throw new TypeError('Invalid explanation input');
  if (!Number.isFinite(timeoutMs) || timeoutMs < 0) return fallback(input);

  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    const result = await Promise.race([
      adapter(input, SYSTEM_INSTRUCTION),
      new Promise<never>((_, reject) => {
        timer = setTimeout(() => reject(new Error('Explanation timed out')), timeoutMs);
      }),
    ]);
    return validOutput(result, input) ? { explanation: result.explanation.trim() } : fallback(input);
  } catch {
    return fallback(input);
  } finally {
    if (timer !== undefined) clearTimeout(timer);
  }
}
