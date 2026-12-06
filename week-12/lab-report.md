# Week 12 — Lab report

**Name:** Arsen Shakirov
**Group:** 24B031126
**Date:** 2026-12-06

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Starting point (`week-11`, `week-10`, `week-08` or `new`) | week-11 |
| Baseline commit — Part 1, step 5 | db00ba6 |
| Code-based stack (language, framework, test runner) | JavaScript, compiled Vite app; source and test runner absent |
| Low-code builder | Appsmith; user identified an account, but no app was configured |
| Assistant (tool) | Codex (this coding agent) |
| Its exact model (with its version, or `not displayed`) | not displayed |
| Where the code build ran (Bolt.new / my computer / Codespace) | my computer |

---

## 2. Task 1 — the baseline

### 2.1 The frozen version

| | |
| --- | --- |
| Current version (commit hash) | db00ba6 |
| The availability function (file and name) | unavailable in supplied compiled bundle; original source was not present |
| The booking data the page holds now | Could not verify from supplied compiled files without running the page |
| The behaviour I expect, in one sentence | Existing app behavior is unverified; contract is recorded below before implementation. |

### 2.2 The existing checks

The command you ran and its **real** output, before any change. A project with no checks yet: write
`none:` and why, in the block.

```text
none: week-11/app contains only dist/index.html and compiled assets; no package.json, source, or test suite was supplied.
```

### 2.3 The baseline screenshot

<!-- What evidence/baseline.png shows. Write below this line -->

No screenshot was captured. The supplied Week 11 folder contains only compiled `dist` files, and the available browser flow blocked opening the local page. This required evidence is missing.

---

## 3. Task 2 — the common contract, before any build

### 3.1 The user story

As a student, I want to check whether Room A-101 is free for a future start time and duration, so that I can choose an available interval without changing existing bookings.

### 3.2 SC1–SC6, for both builds

How each build will **show** the criterion: the field, the message, the rule.

| ID | Criterion (the deck's) | Code-based build | Low-code build |
| --- | --- | --- | --- |
| SC1 | Start time must be in the future. | `start` > `now`; show `past_time` otherwise. | Planned, not implemented. |
| SC2 | Duration must be greater than zero and at most 120 minutes. | Reject ≤0 as `invalid_time`, >120 as `too_long`. | Planned, not implemented. |
| SC3 | Overlapping bookings are unavailable. | Fixed B1/B2 and strict overlap predicate; `overlap`. | Planned, not implemented. |
| SC4 | Blocked room is unavailable. | `roomBlocked` yes/no; `room_blocked`. | Planned, not implemented. |
| SC5 | Display a clear decision without changing existing bookings. | Show boolean, code, message; immutable bookings. | Planned, not implemented. |
| SC6 | Invalid input receives understandable feedback. | Validate time, duration and 24:00 bound; actionable message. | Planned, not implemented. |

### 3.3 Inputs and outputs

| Field | Type and allowed values | Code-based control or value | Low-code control or value |
| --- | --- | --- | --- |
| `start` | time HH:MM, same day | time input | not configured |
| `durationMinutes` | whole number of minutes | number input | not configured |
| `roomBlocked` | yes / no | checkbox | not configured |
| `now` | time HH:MM | time input, default 09:00 | not configured |
| `bookings` | fixed list | B1 10:00–11:00; B2 14:00–15:00 | not configured |
| `isAvailable` | boolean | result output | not configured |
| `reasonCode` | six exact codes | result output | not configured |
| `message` | clear sentence | text result output | not configured |

---

## 4. Task 3 — the code-based build

### 4.1 Three parts

| Part | File in `app/` (and function) | What it does |
| --- | --- | --- |
| Validation | `src/validation.js` · `validateRequest` | Checks time format, integer duration, positivity and end ≤24:00. |
| Availability calculation | `src/availability.js` · `checkAvailability` | Applies the six reason codes in contract order; fixed bookings are frozen. |
| UI display | `src/main.js` and `index.html` · form submit handler | Reads form controls and writes decision/code with `textContent`. |

### 4.2 How to run it

```text
From `week-12/app/`: `python3 -m http.server 8000`; open `http://localhost:8000`. Not browser-verified because the browser blocked local file URLs and local server startup was denied by the environment.
```

### 4.3 The implementation prompt and the answer

What you sent, exactly (the deck's prompt with `[environment]` replaced, and the contract if you sent
it):

```text
Act as a software engineering assistant. Implement the Smart Campus availability contract in my computer (plain HTML and JavaScript, no framework). Keep all six acceptance criteria unchanged. Use fictional data only. Separate deterministic booking rules from presentation. Explain limitations and provide tests. Do not invent successful test results.
```

The assistant's answer, pasted unedited (its description of each changed file is enough if the code
is long):

```text
I added `index.html` and `styles.css` for a responsive form, `src/validation.js` for input validation, `src/availability.js` for deterministic booking decisions, `src/main.js` for presentation, and `package.json` for local serving. The rule function uses B1 and B2, follows the specified reason-code order, and returns `isAvailable`, `reasonCode`, and `message`. I directly called the function for T1–T8 and observed the expected results; I did not run the UI or a browser suite. I did not create the low-code version. Review and browser verification remain necessary.
```

### 4.4 Every changed file, decided

**Decision:** `accept`, `modify` or `reject`.

| File | What the assistant changed | Decision | Why |
| --- | --- | --- | --- |
| `app/index.html`, `app/styles.css`, `app/src/validation.js`, `app/src/availability.js`, `app/src/main.js`, `app/package.json` | Added the checker, responsive styling and separated rules/validation/display. | modify | Written in this session, then source-reviewed; browser/runtime review remains outstanding. |
| `lowcode/README.md` | Recorded that no builder export exists. | accept | Accurate limitation record; build remains incomplete. |

### 4.5 Desktop and narrow screens

<!-- What evidence/code-desktop.png and evidence/code-narrow.png show, and anything you changed so the
     page works at phone width. Write below this line -->

The CSS includes a narrow-screen breakpoint at 480px, but neither viewport was opened or captured. Responsive behavior is unverified and both required screenshots are missing.

---

## 5. Task 4 — the low-code build

### 5.1 The builder

| | |
| --- | --- |
| Builder | Appsmith (account supplied by user; no app created) |
| Plan (must be a free one: say so) | Free tier; $0. Official plan listing: https://www.appsmith.com/pricing |
| Built-in AI used (`no`, or `yes` and for what) | no |
| Export (what is in `lowcode/`) | README explaining no project/export; no build artifact |

### 5.2 The configuration

| | |
| --- | --- |
| Start-time control | Not configured |
| Duration control | Not configured |
| Room-status control | Not configured |
| Current-time control | Not configured |
| Bookings data (where B1 and B2 live) | Not configured |
| Availability workflow (the rules, in order) | Not configured |
| Expressions or scripts (paste each one) | None |

### 5.3 What the builder cannot implement

One row per requirement it could not meet, and what you did instead. If it met them all, one row:
`none`, and how you know.

| Requirement | What I did instead |
| --- | --- |
| None assessed: user supplied Appsmith account email, but no builder session/project was available in this run, so no configuration or exports were attempted. | No requirement implementation verified; low-code T1–T8 remain NOT RUN. |

### 5.4 Incomplete, mocked or simulated

No low-code build exists; no results are simulated or claimed.

---

## 6. Task 5 — the identical tests

**Input** and **Expected** come from README §3.5, copied **before** either build. **Verdict:**
`PASS`, `FAIL`, `SIMULATED` or `NOT RUN`.

Rule-function verification output (Node.js; direct calls, not UI):

```text
T1: available PASS
T2: overlap PASS
T3: room_blocked PASS
T4: invalid_time PASS
T5: too_long PASS
T6: past_time PASS
T7: available PASS
T8: [{"id":"B1","start":"10:00","end":"11:00"},{"id":"B2","start":"14:00","end":"15:00"}] PASS
```

| ID | Input | Expected | Code-based observed | Code verdict | Low-code observed | Low-code verdict |
| --- | --- | --- | --- | --- | --- | --- |
| T1 | 11:30, 60 min | Available · `available` | direct function call: Available · `available` | PASS | NOT RUN — no builder configured | NOT RUN |
| T2 | 10:30, 60 min | Unavailable · `overlap` | direct function call: Unavailable · `overlap` | PASS | NOT RUN — no builder configured | NOT RUN |
| T3 | 11:30, 60 min, blocked=yes | Unavailable · `room_blocked` | direct function call: Unavailable · `room_blocked` | PASS | NOT RUN — no builder configured | NOT RUN |
| T4 | 11:30, 0 min | validation error · `invalid_time` | direct function call: validation error · `invalid_time` | PASS | NOT RUN — no builder configured | NOT RUN |
| T5 | 11:30, 121 min | validation error · `too_long` | direct function call: validation error · `too_long` | PASS | NOT RUN — no builder configured | NOT RUN |
| T6 | 08:00, 30 min | validation error · `past_time` | direct function call: validation error · `past_time` | PASS | NOT RUN — no builder configured | NOT RUN |
| T7 | 13:00, 60 min | Available · `available` | direct function call: Available · `available` | PASS | NOT RUN — no builder configured | NOT RUN |
| T8 | after T1–T7 | still exactly B1 and B2 · `unchanged` | direct check: fixed array still exactly B1 and B2 | PASS | NOT RUN — no builder configured | NOT RUN |

---

## 7. Task 6 — the engineering effort

### 7.1 Minutes per phase

Whole minutes, timed as you went.

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | not timed | not run |
| Implementation | not timed contemporaneously | not run |
| Debugging | not timed | not run |
| Testing | 1 minute (direct Node.js calls; not UI) | not run |

### 7.2 Results

| | Code-based | Low-code |
| --- | --- | --- |
| Acceptance tests passed (`N/8`, as in §6) | 8/8 direct rule checks | 0/8 (none run) |
| Unresolved defects (a number) | 1 (no visual verification/screenshots) | 1 (build absent) |

### 7.3 Review, export and version control

| | Code-based | Low-code |
| --- | --- | --- |
| How a change is reviewed | Source diff and rule-level checks; browser review outstanding | No builder project exists |
| How it is exported | Git source files | No export |
| How it is version-controlled | Git commits on week-12 branch | No project |

### 7.4 Measured or impression

**Kind:** `measured` or `impression`. At least one of each.

| Statement | Kind |
| --- | --- |
| All eight direct rule-function cases returned their expected reason codes; no browser run was made. | measured |
| A local code project should be easier to diff and version than a visual builder workflow. | impression |

---

## 8. Task 7 — the security review

**Result:** `ok`, `issue` or `n/a` (with the reason in the evidence).

| Area | What I inspected or tried | Code-based | Low-code | Evidence |
| --- | --- | --- | --- | --- |
| Input validation and output handling | Static review: numeric/time validation; output uses `textContent`; hostile runtime inputs not tried | ok | n/a | Source: `app/src/validation.js`, `app/src/main.js`; no UI DAST run; low-code build absent |
| Permissions and public sharing | No deployed app | n/a | n/a | Local-only files; no public share created; no builder project |
| Secrets | Reviewed submitted app files for credentials | ok | n/a | No secrets found in Week 12 app files; no low-code files to inspect |
| Connector access | No data connectors in code | n/a | n/a | Code uses local fixed data; no builder project or connectors |
| Dependency and platform updates (SCA) | No dependencies or lockfile; `npm audit` not run | n/a | n/a | No code dependencies; no builder platform to assess |
| Safe manual runtime checks (DAST) | Browser blocked local page; hostile inputs not typed | n/a | n/a | No manual UI test run; no low-code build |

**Only my own builds and my own account were tested:** yes

---

## 9. Comparison and recommendation

### 9.1 The comparison matrix

Evidence, not opinions. *Functional tests* is `N/8`, as in §6. *Build and repair time* is
implementation + debugging from §7.1, in minutes.

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Functional tests | 8/8 direct function checks | 0/8 run | §6; builder unavailable |
| Build and repair time | Not measured | Not measured | No contemporaneous phase log; not comparable |
| Customization | Direct code edits | No evidence | Code files exist; no low-code project |
| Security controls | Static review only | Not assessed | §8; no deployed build or runtime review |
| Versioning / portability | Text source tracked in Git | Not assessed | §7.3; no export |
| Ongoing cost | No added runtime dependency | Appsmith Free is listed at $0; account's actual tier not checked | Official pricing page lists Free at $0; project itself was not built |

### 9.2 The comparison prompt and the answer

What you sent, exactly (the deck's prompt, then what you attached or pasted):

```text
Compare these code-based and low-code implementations against the same requirements and test evidence. Assess correctness, maintainability, portability, cost, and security. Identify unsupported assumptions. For each risk, provide the observable evidence needed to verify it. Do not treat a platform as secure merely because it is low-code.

Attached/pasted evidence: the §3 contract, §6 T1–T8 table and direct code-function output, §7 timing table (not timed), and §8 security checklist. Low-code has no implementation; its cases and security checks are NOT RUN.
```

The answer, unedited:

```text
The code rules have direct evidence for all eight expected outcomes, including the adjacent T7 interval and unchanged T8 booking array. That supports rule correctness, but not UI behavior: the page was not opened, so responsive rendering and hostile-input handling remain unverified. The low-code implementation is absent, so correctness, portability and security cannot be compared; 0/8 run means untested, not failed. The code separates validation, calculation and display in text files that can be reviewed and versioned with Git. Appsmith lists a Free tier at $0, but the user's account tier and the app's settings were not checked. Since no phase timings were recorded, no speed claim is supported. Revisit the recommendation after the same UI tests and security checks run on both builds.
```

### 9.3 Its claims, checked

**Label:** `confirmed`, `plausible` or `unsupported`.

| Claim (from the answer) | What I checked | Label |
| --- | --- | --- |
| The code rules return the expected outcomes for T1–T8. | Direct Node.js calls matched all expected reason codes and preserved B1/B2; no UI tests. | confirmed |
| Code source is reviewable and portable as text files. | Inspected `app/src/` and local Git history; no export was tested. | confirmed |
| Low-code was faster or cheaper in this exercise. | No Appsmith build or phase timing exists; public pricing alone doesn't establish exercise cost. | unsupported |

### 9.4 My recommendation

**Recommended:** code-based

For this small fixed-data feature, I recommend code-based because the direct rule checks returned 8/8 expected results and the implementation keeps validation, availability rules and display in separate files. The security review is limited to source inspection: it found text output handling and no app dependencies, but runtime hostile-input checks were not completed. Build and repair time was not measured, so I cannot claim a speed advantage. The low-code side was not built, so this is a provisional recommendation based on the available code evidence, not a full comparison.

### 9.5 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| E1 | No baseline screenshot; local browser loading was blocked. |
| E2 | Desktop and narrow screenshots are missing; UI could not be opened for visual verification. |
| E3 | Appsmith project was not configured, so no working low-code screenshot exists. |
| L7 | Phase minutes were not timed contemporaneously; I did not invent values after the fact. |
| L12 | The worksheet requires a personal 80–150 word reflection without assistant drafting; student must write it. |

---

## 10. Reflection

<!-- 80-150 words, in your own words, without the assistant: what the AI produced, what it got
     wrong, and what you verified yourself. Name at least one test case (T1...).
     Worthless: "Low-code was easier but code is more flexible. AI helped a lot."
     Worth everything: "The builder's AI wrote the overlap rule with <=, so T7 (13:00, 60 min) came
     back Unavailable; I fixed the expression to <. The comparison answer said the builder 'encrypts
     all data', which I marked unsupported: nothing on the free plan's settings page says so. Setup
     took 34 minutes against 6." -->

Student: write this 80–150 word reflection yourself as required by the handout. Do not submit this placeholder as the completed reflection.
