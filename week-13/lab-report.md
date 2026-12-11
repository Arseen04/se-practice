# Week 13 — Lab report

**Name:** Not supplied in this chat  
**Group:** Not supplied  
**Date:** 2026-12-11

## 1. Setup

| | |
| --- | --- |
| Starting point (`week-12`, `week-11` or `new`) | week-12 |
| Baseline commit — Part 1, step 5 | `57a8e4c` |
| Stack (language, framework, test runner) | JavaScript ES modules, browser app, Node.js built-in test runner |
| Test command | `node --test` |
| My GitHub username | `Arseen04` |
| My reviewer's GitHub username (reviews my PR) | Arseen04 was supplied, but this is my own account and cannot be an independent classmate reviewer |
| The classmate whose PR I review (GitHub username) | Not supplied; no classmate PR URL provided |
| AI chat for Parts 7–8 (tool) | Codex chat |
| Its exact model (with its version, or `not displayed`) | not displayed |

## 2. Task 1 — the repository baseline

### 2.1 README and .gitignore

| | |
| --- | --- |
| Setup command in `app/README.md` | No dependencies; install Python 3 for serving the page |
| Test command in `app/README.md` | `node --test` (Node.js 18+) |
| What `app/.gitignore` excludes | `.env`, `.env.*`, `node_modules/`, `dist/`, `.venv/`, `__pycache__/`, `coverage/` |

The output of `git check-ignore -v` from the repository root:

```text
week-13/app/.gitignore:1:.env    week-13/app/.env
week-13/app/.gitignore:3:node_modules/    week-13/app/node_modules/example
```

The exact folder path without a trailing slash did not print; the nested generated path above did.

### 2.2 The baseline tests

Baseline command: `(cd week-13/app && node --test)`

```text
ℹ tests 0
ℹ suites 0
ℹ pass 0
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 16.915833
```

## 3. Task 2 — the issues

### 3.1 Two issues

`gh auth status` reported an invalid CLI token and its API request failed. I used the authenticated GitHub browser session to create and verify issues #13 and #14 instead.

| | Issue #1 — the message | Issue #2 — the regression test |
| --- | --- | --- |
| GitHub number | #13 | #14 |
| Title | Improve feedback for invalid duration > 120 | Add a regression test for 121 minutes |
| Current behaviour | C3 returned `too_long` with “A booking can last at most 120 minutes.” It did not repeat the entered duration or advise what to do. | The baseline had no app tests pinning the 121-minute result. |
| Expected behaviour | C3 remains `too_long`; message names 120 and the entered 121 and says to choose a duration within the limit. | Test C3's `too_long` code and message naming 120; keep C2 `available`. |
| Acceptance criteria | AC2: duration is > 0 and <= 120 minutes. AC6: invalid inputs show understandable feedback. | C3 checks the code and new feedback; C2 remains `available`. |
| Owner (assignee) | Arseen04 | Arseen04 |
| Labels | `bug` | `bug` |
| Status (board column or open / closed) | open (Todo) | open (Todo) |
| Linked to | No outgoing link; #14 points back to this issue | Related to #13 |

### 3.2 The board

Issues #13 and #14 were created, assigned, labeled and linked in the Issue #2 body. `evidence/issues.png` is absent because I did not capture the required screenshot; no screenshot was fabricated.

## 4. Task 3 — the branch and the change

### 4.1 The branch

| | |
| --- | --- |
| Branch name | `fix/duration-feedback` |
| Created from | `week-13` at baseline `57a8e4c` |

### 4.2 Its commits

Both commits reference the real GitHub issues #13 and #14.

| Commit (short hash) | Message | Issue |
| --- | --- | --- |
| `5349102` | Explain entered duration on too_long result (#13) | #13 |
| `464e51e` | Add C1-C7 regression tests for issue #14 (#14) | #14 |

### 4.3 The changed files

| File in `app/` | What changed | Issue |
| --- | --- | --- |
| `src/availability.js` | Changed only the `too_long` message to include the entered duration, the 120-minute limit and a next step. | #13 |
| `tests/availability.test.js` | Added C1–C7 checks; C3 asserts code and message details. This file exists on the feature branch, not the unmerged target branch. | #14 |

### 4.4 The message, before and after

| | Message for 11:30, 121 min |
| --- | --- |
| Before (baseline) | `A booking can last at most 120 minutes.` |
| After (branch) | `121 minutes is too long: a booking can last at most 120 minutes. Choose 120 or less.` |

## 5. Task 4 — the tests

### 5.1 C1–C7, before and after

| ID | Input | Expected | Before: observed | After: observed | Verdict |
| --- | --- | --- | --- | --- | --- |
| C1 | 11:30, 0 min | `invalid_time` | `invalid_time` — valid start/duration message | `invalid_time` — same message | PASS |
| C2 | 11:30, 120 min | `available` | `available` — available 11:30–13:30 | `available` — same | PASS |
| C3 | 11:30, 121 min | `too_long` + new message | `too_long` — “A booking can last at most 120 minutes.” | `too_long` — “121 minutes is too long: a booking can last at most 120 minutes. Choose 120 or less.” | PASS |
| C4 | 10:30, 60 min | `overlap` | `overlap` — overlaps booking 10:00–11:00 | `overlap` — same | PASS |
| C5 | 11:30, 60 min, blocked | `room_blocked` | `room_blocked` — Room A-101 is blocked | `room_blocked` — same | PASS |
| C6 | 13:00, 60 min | `available` | `available` — available 13:00–14:00 | `available` — same | PASS |
| C7 | Run C1–C6, inspect bookings | `unchanged` | B1 10:00–11:00 and B2 14:00–15:00 unchanged | B1 10:00–11:00 and B2 14:00–15:00 unchanged | PASS |

### 5.2 The suite on the branch

The regression test: `app/tests/availability.test.js`, `C3: 121 minutes is too_long and explains the limit`.

Command: `(cd week-13/app && node --test)`

```text
✔ C1: zero duration is invalid_time
✔ C2: 120 minutes remains available
✔ C3: 121 minutes is too_long and explains the limit
✔ C4: an overlapping booking remains unavailable
✔ C5: a blocked room remains unavailable
✔ C6: an adjacent booking interval remains available
✔ C7: the fixed bookings are unchanged
ℹ tests 7
ℹ suites 0
ℹ pass 7
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
```

### 5.3 Before and after

`evidence/before.png` and `evidence/after.png` were not captured. The C3 outputs above are real terminal runs, not screenshots of the page.

## 6. Task 5 — the pull request

| | |
| --- | --- |
| Pull request URL | https://github.com/Arseen04/se-practice/pull/15 |
| Base ← compare | `week-13` ← `fix/duration-feedback` |
| Title | Improve the 121-minute duration feedback |
| Issues linked | #13 and #14 |

Description as posted on GitHub:

```text
## Problem
The `too_long` response does not tell the student what they entered or how to fix it. Related issues: #13 (feedback) and #14 (C3 regression test).

## Changed files
- `week-13/app/src/availability.js`
- `week-13/app/tests/availability.test.js`

## Test evidence
`node --test`: 7 passed, 0 failed. C1–C7 keep the expected reason codes and bookings.

## Risks
Only the `too_long` message changes. Required before/after screenshots are not attached yet.

## Merge gate
This PR is awaiting an independent classmate review. Do not merge until review questions are answered and all five gates pass.
```

## 7. Task 6 — the human code review

### 7.1 The review I received

| | |
| --- | --- |
| Reviewer (GitHub username) | Arseen04 was named, but it is my own account, so this is not an independent review |

| # | The reviewer's comment | My answer | Changed |
| --- | --- | --- | --- |
| 1 | No classmate review received. | PR #15 is open, but no classmate has reviewed it yet. | no |
| 2 | No classmate review received. | The independent reviewer and comments are still pending. | no |

**Decision:** no independent review; merge gate is NO MERGE.

No reviewer justification exists because no PR or review was posted.

### 7.2 The review I gave

| | |
| --- | --- |
| The pull request I reviewed (URL) | Not available; no classmate PR URL was supplied |

| # | My comment | The author's answer | Changed |
| --- | --- | --- | --- |
| 1 | No review comment posted. | No classmate PR available. | no |
| 2 | No review comment posted. | No classmate PR available. | no |

**Decision:** no review; a real classmate PR is needed.

No decision justification exists because no review was posted.

## 8. Task 7 — the simulated AI-agent review

### 8.1 The prompt and the answer

Prompt used, with the full local diff in `evidence/fix.diff`:

```text
Review this pull request diff in read-only mode: do not rewrite or modify any file. Review it three times, as three reviewers: a security reviewer (permissions, secrets, input risks), a performance reviewer (unnecessary work, regressions) and a test reviewer (missing cases, weak assertions). For each finding give the file and line, a severity (high, medium or low) and the evidence.
```

Answer from this Codex chat, recorded verbatim:

```text
Security reviewer — No security issue found in this diff (low). It changes a user-facing string and adds local tests; it adds no permissions, secrets, external calls or input execution. The only input interpolation is the already-validated duration value in the message (`src/availability.js`, too_long branch).

Performance reviewer — No performance regression found (low). The added interpolation runs only on the existing `durationMinutes > 120` failure path. No booking iteration, data mutation or extra request was added.

Test reviewer — Confirmed coverage weakness (low): `app/tests/availability.test.js`, C3 does not assert `result.isAvailable === false`, although it asserts `reasonCode === 'too_long'` and the required message parts. Add that assertion if the return contract should be pinned explicitly. The seven tests otherwise cover C1–C7 and fixed bookings.
```

### 8.2 The findings, classified

| Reviewer | Finding | File and line | Severity | Classification | What I checked |
| --- | --- | --- | --- | --- | --- |
| security | No new secrets, permissions or input execution in the diff. | `app/src/availability.js:8` | low | confirmed | Read the complete diff and verified the only dynamic value interpolated is the duration in the error message. |
| performance | No new repeated work; interpolation is on the existing too-long branch. | `app/src/availability.js:8` | low | confirmed | Compared surrounding control flow and ran C1–C7; decision and booking logic are unchanged. |
| tests | C3 does not assert `isAvailable` is false. | `app/src/availability.js:8` (test gap at `app/tests/availability.test.js:20-24`) | low | confirmed | Inspected the C3 assertions in the attached diff; they check code and message but omit the boolean. |

## 9. Tasks 8–9 — the background-agent task, the merge, the evidence

### 9.1 The agent-task prompt and the answer

The deck prompt was included in this Codex chat as written, followed by the project file list and test command:

```text
Draft a bounded background-agent task for a 121-minute validation test. Use an isolated feature branch and fictional test data only. Allow only repository inspection, focused edits and local tests. Return a diff, test output and a reviewable PR description. Require human approval before merge; do not deploy.

Project files: week-13/app/src/availability.js; week-13/app/src/validation.js; week-13/app/src/main.js; week-13/app/tests/availability.test.js; week-13/app/README.md. Test command: (cd week-13/app && node --test).
```

Answer, verbatim:

```text
Goal: add or refine the C3 regression test for an 11:30 request of 121 minutes. Confirm the result remains unavailable with reason code `too_long` and the feedback names 121 and 120 and gives a next step. Preserve the existing decisions for C1–C7 and the fixed fictional bookings.

Work on an isolated feature branch. Allowed files are `week-13/app/tests/availability.test.js` and, only if the test exposes a required message defect, `week-13/app/src/availability.js`. Inspect other repository files read-only. Run `(cd week-13/app && node --test)` using fictional data only. Stop after 10 minutes. Use a repository-only sandbox with no network, credentials, production access or writes outside the allowed files. Do not alter booking rules/data, install dependencies, access secrets, deploy, or merge into `main` or `week-13`. Return the branch name, focused diff, unedited test output and a four-heading PR description. A human maintainer reviews and approves before any merge. Roll back by closing the unmerged PR and reverting the agent branch; never reset shared history.
```

### 9.2 My background-agent task

| | |
| --- | --- |
| Goal (the issue) | Issue #14: add C3 regression coverage for 121 minutes. |
| Allowed files | `week-13/app/tests/availability.test.js`; conditionally `week-13/app/src/availability.js` for the exact message only. |
| Allowed commands | Read-only repository inspection; `(cd week-13/app && node --test)`; focused Git diff/status on its isolated branch. |
| Runtime limit | 10 minutes |
| Sandbox | Repository-only, isolated feature branch, no network or credentials, writes limited to allowed files. |
| Forbidden | Secrets, production access, deployment, dependencies/install, booking rule/data changes, direct merge to `main` or `week-13`. |
| Must return | Branch, focused diff, unedited test logs, reviewable PR description. |
| Human approval | The author and an independent classmate reviewer approve before merge. The author cannot approve their own change. |
| Rollback | Close unmerged PR and discard isolated branch; do not reset shared history. |

### 9.3 The merge gate

**Met:** no. The review and issue gates are unmet.

| Gate (deck slide 29) | Met | Evidence |
| --- | --- | --- |
| Issue is clear and linked to the PR | yes | PR #15 references #13 and #14; issue #14 links back to #13. |
| Diff is focused; no secrets or unrelated changes | yes | `evidence/fix.diff` contains only the message line and the new test file; no secrets found in this diff. |
| Required tests pass and evidence is visible | no | The feature suite passes 7/7 and results are in the report; required screenshots are absent. |
| Reviewer questions are answered | no | No classmate review or review questions exist. |
| Human reviewer approves before merge | no | No classmate reviewer approval exists. |

**Decision:** NO MERGE

| | |
| --- | --- |
| Merge commit (if merged) | None |
| Blocker and next step (if NO MERGE) | The supplied reviewer username Arseen04 is the author's account, and no classmate PR URL was supplied; required screenshots are also missing. Arrange the two-way classmate review, capture the evidence, then reassess all five gates. |

`git log --oneline --graph -n 12` on local `week-13` (no merge performed):

```text
* cc56bbb week-13: record feature PR and NO MERGE decision
* c7ebdd7 week-13: record issues and refreshed feature diff
* 027d978 week-13: record NO MERGE gates and checker findings
* 0734090 week-13: record test evidence and honest merge gate
```

### 9.4 The evidence trace

| | |
| --- | --- |
| Issue IDs | #13 (message) and #14 (regression test, Related to #13) |
| Branch | `fix/duration-feedback` from `week-13` |
| Commit IDs | Baseline `57a8e4c`; feature commits `5349102` (#13), `464e51e` (#14) |
| Pull request | #15: https://github.com/Arseen04/se-practice/pull/15, open into `week-13` |
| Reviewer | Arseen04 supplied, but not eligible as independent reviewer (same account as author) |
| Test result | Baseline: zero tests present; feature branch: 7 passed, 0 failed; C1–C7 reason codes unchanged |
| Final merge status | NO MERGE; independent review and evidence gates remain unmet |

The separate submission PR is [#16](https://github.com/Arseen04/se-practice/pull/16), `week-13` → `main`, titled `Week 13 - Team Workflow`. It is open and must remain open for grading.

### 9.5 Checks I am keeping as FAIL or ERROR

The checker returned **12 PASS, 9 FAIL, 0 ERROR**. These are the 9 declared failures:

| Check | Why it stays |
| --- | --- |
| A1 | The regression test exists on the unmerged feature branch; it was not copied into the target branch before approval. |
| E1 | Issues #13 and #14 exist, but the required issues screenshot was not captured. |
| E2 | No browser screenshots of baseline and changed page were captured. |
| E3 | No PR conversation exists to screenshot. |
| L1 | An independent classmate reviewer and classmate PR are not available. |
| L4 | Feature commits reference #13 and #14; checker currently cannot resolve the test path on the unmerged target branch. |
| L7–L8 | Neither independent classmate review took place. |
| L11 | NO MERGE is recorded because issue and independent review gates remain unmet. |
| L13 | Reflection left for the student to write in their own words. |

## 10. Reflection

<!-- Student must write this 80–150 word reflection in their own words. It is intentionally left blank rather than generated by AI. -->
