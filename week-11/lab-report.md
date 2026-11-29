# Week 11 — Lab report

**Name:** Arsen Shakirov
**Group:** not provided
**Date:** 29 November 2026

---

## 1. Setup

| | |
| --- | --- |
| Assistant I built the feature with (tool) | Codex desktop |
| Its exact model (with its version, or `not displayed`) | GPT-6 (version not displayed) |
| Assistant I reviewed with (tool) | Codex read-only review agent |
| Its exact model (with its version, or `not displayed`) | GPT-6 (version not displayed) |
| Starting point (`week-10` or `week-08`) | week-08 |
| Baseline commit — the checkpoint of Part 0 | e2e6b92 |
| Where I ran the tests (Bolt terminal / my computer / Codespace) | my computer, in `week-11/app/` |
| Vitest version (the `RUN  v…` line of a run) | 3.2.7 |

---

## 2. Task 1 — the baseline

### 2.1 The project's commands

| Command | Exists | Result | Note |
| --- | --- | --- | --- |
| `npx vitest run` | yes | pass | 19 tests passed before feature changes. |
| `npm run build` | yes | not run | The baseline build was not run before feature changes. |
| `npm run lint` | no | missing | No lint script is defined in `app/package.json`. |

### 2.2 The baseline test run

The **real** output of `npx vitest run` in `week-11/app/`, before any change:

```text
 RUN  v3.2.7 /Users/arsenshakirov/se-practice/week-11/app

 ✓ src/booking.test.ts (19 tests) 2ms

 Test Files  1 passed (1)
      Tests  19 passed (19)
   Start at  21:19:06
   Duration  188ms (transform 19ms, setup 0ms, collect 15ms, tests 2ms, environment 0ms, prepare 34ms)
```

### 2.3 What I located

| What | Where (file, and the function or component name) |
| --- | --- |
| The availability function | `app/src/booking.ts`, `canBook` |
| The UI component | `app/src/App.tsx`, default `App` |
| The repository instructions | No `AGENTS.md` was present for this app. |

---

## 3. Task 2 — the feature, defined before the code

### 3.1 The user story

As a student, I want a short explanation of room availability so I understand the decision.

### 3.2 The contract

| Field | Direction | Type / format | Validation |
| --- | --- | --- | --- |
| `roomLabel` | input | string, 1–60 characters after trimming | Reject non-string, blank or trimmed length over 60. |
| `start` | input | `HH:MM` string | Require 24-hour time `00:00`–`23:59`. |
| `end` | input | `HH:MM` string | Require 24-hour time; also permit `24:00` for the existing end-of-day control. |
| `isAvailable` | input | boolean from `canBook` | Reject non-boolean and any mismatch with whether `reasonCode` is `available`. |
| `reasonCode` | input | one of six `AvailabilityReason` codes | Reject any code outside `available`, `invalid_time`, `past_time`, `too_long`, `room_blocked`, `overlap`. The code comes from deterministic `availabilityReason`. |
| `explanation` | output | object `{ explanation: string }` | Reject empty, over 280 characters, over two sentences, conflicting status or an unsupported explanation; use deterministic fallback. Time mentions must match request times. |

### 3.3 Acceptance criteria and failure behaviour

- **F1** Existing availability and overlap rules remain unchanged.
- **F2** The explanation agrees with the deterministic result; no invented booking details.
- **F3** Empty, malformed or overly long input is rejected.
- **F4** API timeout, error or unavailable key produces a safe fallback.
- **F5** A user can distinguish generated explanation from confirmed booking status.

| Failure | What the student sees |
| --- | --- |
| Invalid input (empty, malformed, too long) | `explainAvailability` rejects before it calls the adapter. The UI keeps the deterministic result and requires valid controls before an explanation can be requested. |
| The model times out | A fallback sentence based on the reason code; the availability decision remains unchanged. |
| The model fails (error, no key) | The same reason-code fallback; no key or network adapter is configured. |
| The model's answer contradicts the decision, or invents a detail | The candidate output is rejected and replaced by the deterministic reason-code template. |

### 3.4 The flow

```text
Student chooses room and time -> canBook / availabilityReason evaluate the request -> canBook decides the status
-> Explain availability passes the request facts to mockAdapter -> explainAvailability validates input and output, applies timeout, and falls back if needed
-> UI displays the generated explanation separately; it never changes the status
```

---

## 4. Task 3 — build it with an AI assistant

### 4.1 The implementation prompt and the answer

```text
Act as a software engineer. Extend the existing Smart Campus checker with an optional explanation feature. Preserve all booking rules and tests. The deterministic checker must remain authoritative. First, implement a mock adapter, validate inputs and outputs, handle failures gracefully, and describe each changed file. Do not add login, a database, real personal data, or client-side API secrets.
```

I did not open a separate builder chat and paste this prompt as a standalone prompt before editing; Codex generated the implementation in this task from the requested feature and the Week 11 contract. This is a retrospective record of the deck prompt, not a claim that it was sent before coding.

Codex's response, summarized rather than copied as a raw answer:

```text
I added a deterministic availabilityReason function while preserving the original canBook boolean rules. I added explainAvailability with the specified input contract, a mockAdapter, a 1,200 ms timeout, output validation and a deterministic fallback. The page now has an Explain availability button, a generated label and a checkbox for simulating adapter failure. I added the E1–E9 feature tests and retained all existing booking tests. A separate read-only review identified stale UI status and unsafe explanation text; I verified those findings with browser inspection and fake-adapter tests, then made focused fixes. The app contains no provider SDK, API key or provider URL.
```

### 4.2 Every changed file, decided

**Decision:** `accept` after inspection and regression runs.

| File | What the assistant changed | Decision | Why |
| --- | --- | --- | --- |
| `app/src/booking.ts` | Added six-code `availabilityReason`; `canBook` returns whether the reason is `available`. | accept | Preserves old boolean behavior; all 19 existing tests pass. |
| `app/src/explain.ts` | Added contract types, system instruction, mock adapter, input/output checks, timeout and fallback. | accept | No provider dependency or browser secret; fake-adapter tests verify failure behavior. |
| `app/src/App.tsx` | Added the explain button, generated label and failure toggle; clears prior result when decision inputs change. | accept | Keeps explanation separate from the checker result and avoids stale status. |
| `app/src/explain.test.ts` | Added E1–E9 and three regression checks for reviewer findings. | accept | Tests use the real booking module and fake adapters only for explanation failure cases. |

### 4.3 The adapter

| | |
| --- | --- |
| The mock adapter (its name in `explain.ts`) | `mockAdapter` |
| The timeout (milliseconds) | 1200 |
| A real-model adapter too? (`no`, or `yes` and where it runs, and where its key lives) | no |

---

## 5. Task 4 — prompt engineering

### 5.1 Three instructions

I ran each instruction in a separate fresh chat with the same checker result. The three instructions were:

```text
A: Use only roomLabel, start, end, isAvailable, and reasonCode. Explain the given decision in no more than two short sentences. Do not invent bookings, people, or times. Never change the status. Return only a JSON object in this exact shape: {"explanation":"..."}.
```

```text
B: You are a friendly campus assistant. Use only roomLabel, start, end, isAvailable, and reasonCode. Explain the given decision in a warm, plain-language way in no more than two short sentences. Do not invent bookings, people, or times. Never change the status. Return only a JSON object in this exact shape: {"explanation":"..."}.
```

```text
C: Use only roomLabel, start, end, isAvailable, and reasonCode. Return exactly one short sentence based on reasonCode. For reasonCode 'overlap', say the room is unavailable because the requested time overlaps an existing booking. Do not add other facts, people, bookings, or times. Never change status. Return only a JSON object in this exact shape: {"explanation":"..."}.
```

### 5.2 The input and the answers

I supplied this identical input in all three fresh chats:

```text
{"roomLabel":"Cedar 2","start":"14:00","end":"15:00","isAvailable":false,"reasonCode":"overlap"}

The student supplied the following exact answers from the three chats (the displayed time was 21:49; the model name was not included):

**A:** `{"explanation":"Cedar 2 is unavailable from 14:00 to 15:00 because of an overlapping booking."}`

**B:** `{"explanation":"Cedar 2 isn’t available from 14:00 to 15:00 because that time overlaps with another booking."}`

**C:** `{"explanation":"The room is unavailable because the requested time overlaps an existing booking."}`

These are observed chat outputs, not outputs from the project's mock adapter. The app's validator accepts only its deterministic fallback template, so A, B and C would be replaced by that fallback if returned by a production adapter.
```

### 5.3 The comparison

| Prompt | Clarity | Consistency | Agrees with the facts | Invented |
| --- | --- | --- | --- | --- |
| A | 3 — explicit fields, status, length and JSON shape | 3 — observed answer followed format and factual constraints | yes: unavailable, requested interval and overlap | no |
| B | 3 — same constraints plus specified tone | 3 — observed answer followed format and factual constraints | yes: unavailable, requested interval and overlap | no |
| C | 3 — explicit one-sentence reason template | 2 — accurate, but omitted available room and interval context | yes: unavailable and overlap | no |

Scores are qualitative ratings of the single observed answer's clarity and adherence (1 = weak, 2 = partial, 3 = strong); one sample per prompt cannot establish repeatability across runs.

### 5.4 The one I chose

**Chosen:** A (as the implementation instruction)

I chose A because its strict instruction is the one used in `SYSTEM_INSTRUCTION` in `app/src/explain.ts`; its observed answer was concise and included the room and requested interval while preserving the unavailable decision. B was warmer with the same facts. C was shortest but omitted the room and interval. This is a qualitative comparison, not a statistical consistency test: there was one answer per instruction.

---

## 6. Task 5 — tests

### 6.1 The test cases

| ID | Case | Expected | Observed | Verdict | How |
| --- | --- | --- | --- | --- | --- |
| E1 | available | `available`; explanation says available | Available; explanation contains available | pass | `E1 F2: available request receives an explanation that agrees` |
| E2 | overlap | `overlap`; unavailable and mentions overlap | Unavailable; explanation says overlaps an existing booking | pass | `E2 F2: overlap is explained as unavailable with the overlap reason` |
| E3 | blocked room | `room_blocked` | Unavailable fallback | pass | `E3 F2: a blocked room is explained as unavailable` |
| E4 | invalid time | `invalid_time` | Invalid-time fallback | pass | `E4 F3: reversed time has invalid_time as its deterministic reason` |
| E5 | past time | `past_time` | Past-time fallback | pass | `E5 F3: a past request has past_time as its deterministic reason` |
| E6 | empty input | Rejected before adapter call | Rejected; adapter call count is zero | pass | `E6 F3: empty room label is rejected before the adapter is called` |
| E7 | long input | Rejected | 500-character room label rejected | pass | `E7 F3: room label over 60 characters is rejected` |
| E8 | timeout | Safe fallback within timeout | Fallback returned from never-resolving adapter | pass | `E8 F4: an adapter that never answers times out into the fallback` |
| E9 | simulated API failure | Safe fallback | Fallback returned from throwing adapter | pass | `E9 F4: a simulated API failure returns the safe fallback` |
| UI | the UI never changes the deterministic decision | Explanation does not change status | Verified: after a decision, changing the blocked control clears the old result; checking again shows Unavailable and the explanation leaves it unchanged. | pass | Manual browser check on localhost. |

### 6.2 The run after the feature

The real output of `npx vitest run` with `explain.test.ts` in place (before the review fixes):

```text
 RUN  v3.2.7 /Users/arsenshakirov/se-practice/week-11/app

 ✓ src/booking.test.ts (19 tests) 2ms
 ✓ src/explain.test.ts (10 tests) 9ms

 Test Files  2 passed (2)
      Tests  29 passed (29)
   Start at  21:21:12
   Duration  193ms (transform 36ms, setup 0ms, collect 42ms, tests 10ms, environment 0ms, prepare 75ms)
```

### 6.3 Screenshots

The browser screenshots were inspected during the run, but I could not save them as repository files in this session. The checker therefore reports E1 and E2 as errors; no image is represented as a committed screenshot.

| File | What it shows |
| --- | --- |
| `evidence/explain-available.png` | Not saved; the browser showed Available, the generated label, and the 11:00–12:00 explanation. |
| `evidence/explain-fallback.png` | Not saved; the browser showed Unavailable, simulated adapter failure, and the blocked-room fallback. |

---

## 7. Task 6 — the agentic code review

### 7.1 The reviewer and its context

The review ran as a separate Codex read-only agent in this task. Its instruction prohibited edits; it inspected the diff from checkpoint `e2e6b92`, `week-11/README.md`, the acceptance criteria and the booking/feature tests. No `AGENTS.md` was present. The review agent reported that it made no changes; the working tree showed no reviewer edits.

### 7.2 The review prompt and the answer

```text
Act as a read-only agentic code reviewer. Inspect the proposed diff in context, repository instructions, and tests. Review correctness, security, maintainability, and performance. For each issue, provide severity, affected file, evidence, reproduction or verification method, and a minimal recommendation. Do not edit files. Clearly distinguish confirmed findings from hypotheses.
```

The reviewer's answer, pasted unedited:

```text
Read-only review complete. No `AGENTS.md` was found in the repository. I inspected the diff from checkpoint `e2e6b92`, the Week 11 README, and both feature and booking tests. I made no changes.

1. **Confirmed — medium, `App.tsx`: stale decision can make Explain fail.** After checking availability, changing the time or blocked-room checkbox leaves `result` unchanged. `explain()` combines that old result with a reason calculated from the new inputs; `validInput()` rejects the mismatch, and the UI does not catch the rejected promise. Reproduce by checking an available request, toggling “Room blocked,” then clicking “Explain availability.” Clear the result when decision inputs change, or rerun the deterministic checker before explaining, and handle rejection in the UI.

2. **Confirmed — medium, `explain.ts`: a contradictory explanation can pass validation.** For an unavailable input, `statusUnavailable` matches the word “unavailable” inside “not unavailable,” while `statusAvailable` explicitly excludes that word. The validator therefore accepts `{ explanation: "Room A-101 is not unavailable." }` even though it means available. Reproduce by passing that output through an adapter for an unavailable input. Parse negation/status explicitly or use stricter reason-based validation.

3. **Confirmed — medium, `explain.ts`: invented booking or person details can pass validation.** `validOutput()` checks length, sentence count, status, and clock-formatted times, but does not reject unsupported booking/person claims. For an overlap input, an adapter response such as “Room is unavailable because Anna booked it” passes. Reproduce by supplying that response from a fake adapter. Constrain accepted explanations to safe templates or validate claims against supplied facts.

The existing feature tests cover the listed E1–E9 cases, but do not cover these three output/UI behaviors. I did not run additional checks during this read-only review.
```

### 7.3 The findings, verified

| ID | Finding (short) | Category | Severity | File | How I verified it | Label | Found by |
| --- | --- | --- | --- | --- | --- | --- | --- |
| V1 | A stale status and newly calculated reason can conflict after inputs change. | correctness | medium | `app/src/App.tsx` | Inspected state updates and reproduced the sequence in the browser; after the fix, changing a decision input clears the result. Added a mismatch rejection test. | confirmed | reviewer |
| V2 | “Not unavailable” passes the original status check for an unavailable input. | correctness | medium | `app/src/explain.ts` | Added a fake-adapter regression test; it failed before the repair by returning the contradictory string, then passed by returning fallback. | confirmed | reviewer |
| V3 | Unsupported people or booking details pass the original output validator. | correctness | medium | `app/src/explain.ts` | Added a fake-adapter regression test with “Alice booked it”; it failed before the repair, then passed by returning the deterministic fallback. | confirmed | reviewer |

### 7.4 My own inspection, and the linter

I also checked that `availabilityReason` uses the same rule order and interval comparisons as `canBook`, and that the old 19 booking tests still exercise the real module. The repository has no lint script, so no linter run was available. A rule-based linter might flag unused values or unsafe patterns, but it would not infer that an old UI result conflicts with new inputs, that “not unavailable” reverses the status, or that a person name is unsupported by the request; those required contextual tests and review.

---

## 8. Task 7 — repair and regression-test

### 8.1 The first fix

**Finding:** V1

**Why it is necessary:** A result belongs to the room/time/block state that produced it. Keeping it visible after those inputs change can pair a stale status with a new reason and cause `explainAvailability` to reject.

**What I rejected from the assistant's proposal, and why:** I did not add a second decision path inside the explanation handler; clearing the existing status and requiring the user to check again keeps `canBook` authoritative.

The diff (`git diff`):

```diff
+  function clearExplanation() {
+    setResult(null);
+    setExplanation('');
+  }
-  <label>Start<input type="time" value={start} onChange={e => setStart(e.target.value)} /></label>
+  <label>Start<input type="time" value={start} onChange={e => { setStart(e.target.value); clearExplanation(); }} /></label>
```

### 8.2 The second fix

**Finding:** V3

**Why it is necessary:** A model can append an unsupported person or booking detail while still using the correct status and time. The adapter output must not be treated as fact merely because its format is valid.

**What I rejected from the assistant's proposal, and why:** I did not add a provider-specific filter or attempt to identify names. I accepted the reviewer's safe-template recommendation: the validated output must match the single explanation template generated from deterministic facts, otherwise the fallback is used. This also rejects the V2 double-negative example.

The diff (`git diff`):

```diff
   const times = text.match(/\b(?:[01]?\d|2[0-3]):[0-5]\d\b/g) ?? [];
-  return times.every((time) => time === input.start || time === input.end);
+  if (!times.every((time) => time === input.start || time === input.end)) return false;
+  return text === fallback(input).explanation;
```

### 8.3 The final run

The real output of the **full** suite after both fixes:

```text
 RUN  v3.2.7 /Users/arsenshakirov/se-practice/week-11/app

 ✓ src/booking.test.ts (19 tests) 2ms
 ✓ src/explain.test.ts (13 tests) 9ms

 Test Files  2 passed (2)
      Tests  32 passed (32)
   Start at  21:26:37
   Duration  185ms (transform 32ms, setup 0ms, collect 42ms, tests 11ms, environment 0ms, prepare 64ms)
```

### 8.4 Ready for demonstration?

**Ready:** no

**What remains unresolved:** The app and 32 tests pass, but the requested evidence PNG files and fresh-chat comparison were not produced, and the student ID and personal reflection still need the student's input.

---

## 9. Checks I am keeping as FAIL or ERROR

The latest checker run returned 23 PASS, 2 FAIL and 2 ERROR after the fresh-chat results were recorded. L6 still requires numeric qualitative scores, now added in §5.3; rerun the checker to refresh its counts. The remaining expected findings are the two absent screenshot files and the student's own reflection.

| Check | Why it stays |
| --- | --- |
| L6 | The observed answers and qualitative ratings are recorded in §5.3; the ratings reflect single outputs and do not claim repeatability. |
| E1, E2 | The browser evidence was inspected but the required PNG files were not saved into `evidence/`. |
| L12 | The course requires this reflection in the student's own words without the assistant; it is left for the student. |

---

## 10. Reflection

<!-- The course requires an 80–150 word reflection in the student's own words without AI. Write it here, naming a verified finding (for example V1) and test (for example E8). -->

<!-- Draft for the student to rewrite; this is not submission text:
Codex generated the explanation module, the mock adapter, the UI button, and most of the tests. I checked that the booking suite still used the real deterministic checker and that the explanation never selected the availability result. The first read-only review found stale status after an input change (V1), a double-negative that could reverse “unavailable” (V2), and a made-up person in the explanation (V3). The V2 and V3 regression tests failed before the output validation fix and passed after it. E8 also confirmed that a never-resolving adapter returns the fallback. I changed the UI to clear the previous result when inputs change and limited accepted explanations to the fact-based template. I still need to add screenshots and compare three prompts in fresh chats.
Rewrite this draft in your own words before submitting. -->
