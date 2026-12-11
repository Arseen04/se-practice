# Week 12 — Lab report

**Name:** Arsen Shakirov
**Group:** 24B031126
**Date:** 2026-12-11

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
| SC1 | Start time must be in the future. | `start` > `now`; show `past_time` otherwise. | `start` and `now` text controls; show `past_time` otherwise. |
| SC2 | Duration must be greater than zero and at most 120 minutes. | Reject ≤0 as `invalid_time`, >120 as `too_long`. | Numeric duration input; `invalid_time` for ≤0, `too_long` for >120. |
| SC3 | Overlapping bookings are unavailable. | Fixed B1/B2 and strict overlap predicate; `overlap`. | Fixed B1/B2 and strict overlap predicate; `overlap`. |
| SC4 | Blocked room is unavailable. | `roomBlocked` yes/no; `room_blocked`. | Room-blocked checkbox; `room_blocked`. |
| SC5 | Display a clear decision without changing existing bookings. | Show boolean, code, message; immutable bookings. | Show boolean, code, message; frozen booking array. |
| SC6 | Invalid input receives understandable feedback. | Validate time, duration and 24:00 bound; actionable message. | Validate time, duration and 24:00 bound; actionable message. |

### 3.3 Inputs and outputs

| Field | Type and allowed values | Code-based control or value | Low-code control or value |
| --- | --- | --- | --- |
| `start` | time HH:MM, same day | time input | text input in Custom Widget |
| `durationMinutes` | whole number of minutes | number input | number input, step 1 |
| `roomBlocked` | yes / no | checkbox | checkbox |
| `now` | time HH:MM | time input, default 09:00 | text input, default 09:00 |
| `bookings` | fixed list | B1 10:00–11:00; B2 14:00–15:00 | frozen B1/B2 array in Custom Widget JavaScript |
| `isAvailable` | boolean | result output | result panel |
| `reasonCode` | six exact codes | result output | result panel |
| `message` | clear sentence | text result output | result panel |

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
| `lowcode/appsmith-export.json`, `lowcode/README.md` | Exported the Appsmith custom widget app and described its constraints. | accept | Export was produced by Appsmith; the live app was run in its preview and the JSON was inspected for configuration/secrets. |

### 4.5 Desktop and narrow screens

<!-- What evidence/code-desktop.png and evidence/code-narrow.png show, and anything you changed so the
     page works at phone width. Write below this line -->

The CSS includes a narrow-screen breakpoint at 480px. Browser startup for the local code app was blocked by the environment's socket restriction, so responsive behavior is unverified and both required screenshots are missing.

---

## 5. Task 4 — the low-code build

### 5.1 The builder

| | |
| --- | --- |
| Builder | Appsmith, app `Smart Campus Availability Checker` in my personal workspace |
| Plan (must be a free one: say so) | Free account/workspace; no paid plan purchased |
| Built-in AI used (`no`, or `yes` and for what) | no |
| Export (what is in `lowcode/`) | `lowcode/appsmith-export.json`, exported from Appsmith on 2026-12-11 |

### 5.2 The configuration

| | |
| --- | --- |
| Start-time control | Text input in the Appsmith Custom Widget; default `11:30` |
| Duration control | Number input with step 1; default `60` |
| Room-status control | Checkbox, default unchecked |
| Current-time control | Text input; default `09:00` |
| Bookings data (where B1 and B2 live) | Frozen in the Custom Widget JavaScript: B1 10:00–11:00, B2 14:00–15:00 |
| Availability workflow (the rules, in order) | Custom Widget JavaScript checks invalid_time, past_time, too_long, room_blocked, overlap, available; output shows isAvailable, reasonCode and a message. T1–T8 control runs in the widget. |
| Expressions or scripts (paste each one) | Full JSX/JavaScript is in the exported `lowcode/appsmith-export.json` under Custom1's source configuration. It is too long to duplicate here; it is the exported source, not a hand-entered result. |

### 5.3 What the builder cannot implement

One row per requirement it could not meet, and what you did instead. If it met them all, one row:
`none`, and how you know.

| Requirement | What I did instead |
| --- | --- |
| The workflow is implemented inside Appsmith's Custom Widget source editor rather than with only standard widgets/expressions. This required HTML/CSS/JS and reduces visual editability. | Used one custom widget containing the inputs, fixed data, deterministic rules and T1–T8 runner. The project is still a real Appsmith app, but its main workflow is code-based inside the low-code platform. |

### 5.4 Incomplete, mocked or simulated

The checker and T1–T8 runner are implemented. The test rows are computed by the Custom Widget function at runtime; none are mocked, typed in, or simulated.

---

## 6. Task 5 — the identical tests

**Input** and **Expected** come from README §3.5, copied **before** either build. **Verdict:**
`PASS`, `FAIL`, `SIMULATED` or `NOT RUN`.

Code-based verification output (Node.js direct function calls; the local UI could not be launched):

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
| T1 | 11:30, 60 min | Available · `available` | direct function call: Available · `available` | PASS | App preview runner: `available` | PASS |
| T2 | 10:30, 60 min | Unavailable · `overlap` | direct function call: Unavailable · `overlap` | PASS | App preview runner: `overlap` | PASS |
| T3 | 11:30, 60 min, blocked=yes | Unavailable · `room_blocked` | direct function call: Unavailable · `room_blocked` | PASS | App preview runner: `room_blocked` | PASS |
| T4 | 11:30, 0 min | validation error · `invalid_time` | direct function call: validation error · `invalid_time` | PASS | App preview runner: `invalid_time` | PASS |
| T5 | 11:30, 121 min | validation error · `too_long` | direct function call: validation error · `too_long` | PASS | App preview runner: `too_long` | PASS |
| T6 | 08:00, 30 min | validation error · `past_time` | direct function call: validation error · `past_time` | PASS | App preview runner: `past_time` | PASS |
| T7 | 13:00, 60 min | Available · `available` | direct function call: Available · `available` | PASS | App preview runner: `available` | PASS |
| T8 | after T1–T7 | still exactly B1 and B2 · `unchanged` | direct check: fixed array still exactly B1 and B2 | PASS | App preview runner: bookings array remained frozen | PASS |

---

## 7. Task 6 — the engineering effort

### 7.1 Minutes per phase

Whole minutes, timed as you went.

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | not timed contemporaneously | not timed contemporaneously |
| Implementation | not timed contemporaneously | not timed contemporaneously |
| Debugging | not timed contemporaneously | not timed contemporaneously |
| Testing | not timed contemporaneously; current Node run is recorded in §6 | not timed contemporaneously; Appsmith preview run is recorded in §6 |

### 7.2 Results

| | Code-based | Low-code |
| --- | --- | --- |
| Acceptance tests passed (`N/8`, as in §6) | 8/8 direct rule checks | 8/8 Appsmith preview checks |
| Unresolved defects (a number) | 1 (UI, responsive layout and screenshots unverified) | 1 (main workflow lives in a custom-code widget; hostile-input runtime review and screenshot absent) |

### 7.3 Review, export and version control

| | Code-based | Low-code |
| --- | --- | --- |
| How a change is reviewed | Source diff and direct rule-function checks; browser review outstanding | Appsmith widget source/editor and preview; exported JSON can be diffed, though code is nested in the export |
| How it is exported | Git source files | Appsmith Export application → JSON in `lowcode/appsmith-export.json` |
| How it is version-controlled | Git commits on week-12 branch | Export JSON committed in this repository; live editor history remains in Appsmith |

### 7.4 Measured or impression

**Kind:** `measured` or `impression`. At least one of each.

| Statement | Kind |
| --- | --- |
| Direct Node.js rules and the Appsmith preview runner each returned 8/8 expected outcomes. | measured |
| The Appsmith app was faster to shape visually, but its custom widget required code and reduced the benefit of visual configuration. | impression |

---

## 8. Task 7 — the security review

**Result:** `ok`, `issue` or `n/a` (with the reason in the evidence).

| Area | What I inspected or tried | Code-based | Low-code | Evidence |
| --- | --- | --- | --- | --- |
| Input validation and output handling | Read validation and rendering paths; code output uses `textContent`. In Appsmith, entered `<img src=x onerror=alert(1)>` and `-5`; `invalid_time` appeared without script execution. The number control rejected `abc`. | ok | ok | `app/src/validation.js`, `app/src/main.js`, exported Custom1 source; Appsmith preview state showed `invalid_time`; no `innerHTML`/`dangerouslySetInnerHTML` in these paths |
| Permissions and public sharing | Code app is local only. Appsmith app is in personal workspace; I did not publish it or create a share link. | n/a | ok | No code deployment; Appsmith editor preview only. Workspace sharing controls were not changed. |
| Secrets | Reviewed code tree and Appsmith export for credential-like strings. | ok | ok | No API keys/tokens in app source or export; export contains fictional bookings only. |
| Connector access | Checked app sources and the exported app action/datasource lists. | n/a | n/a | Both builds use local fixed data; Appsmith has no configured external datasource/connector. |
| Dependency and platform updates (SCA) | Code app has no npm runtime dependencies; `npm audit` was not run. Custom Widget loads React/ReactDOM 18.2.0 from esm.sh; no SCA run was available for this cloud-hosted dependency. | ok | issue | `app/package.json` has no dependencies; exported widget source contains esm.sh imports. Appsmith/vendor updates its hosted platform; the widget author must review the CDN dependency. |
| Safe manual runtime checks (DAST) | Code UI: not run because the local server could not bind. Appsmith preview: the XSS string and `-5` returned `invalid_time`; input control rejected `abc`; no alert executed. | n/a | ok | This is limited to the Appsmith UI path tested; code UI manual DAST remains outstanding. |

**Only my own builds and my own account were tested:** yes

---

## 9. Comparison and recommendation

### 9.1 The comparison matrix

Evidence, not opinions. *Functional tests* is `N/8`, as in §6. *Build and repair time* is
implementation + debugging from §7.1, in minutes.

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Functional tests | 8/8 | 8/8 | §6 Node.js output and Appsmith preview runner output |
| Build and repair time | Not measured | Not measured | §7.1; phases were not timed contemporaneously |
| Customization | Separate validation, calculation and display files | Custom Widget source contains the interface and rules | `app/src/`; exported Custom1 source |
| Security controls | Source review; no UI DAST | Source review; CDN dependency and no DAST | §8; text rendering; no secrets/connectors; CDN import |
| Versioning / portability | Plain source files and Git commits | Appsmith export JSON is present; requires Appsmith import and custom-widget runtime | `app/`; `lowcode/appsmith-export.json` |
| Ongoing cost | No paid hosting/dependencies used for this local build | Free account/workspace; no paid plan purchased | User supplied free-account constraint; no paid feature was used |

### 9.2 The comparison prompt and the answer

What you sent, exactly (the deck's prompt, then what you attached or pasted):

```text
Compare these code-based and low-code implementations against the same requirements and test evidence. Assess correctness, maintainability, portability, cost, and security. Identify unsupported assumptions. For each risk, provide the observable evidence needed to verify it. Do not treat a platform as secure merely because it is low-code.

Attached/pasted evidence: the §3 contract, §6 T1–T8 results from the Node.js code function and the Appsmith preview runner, §7 phase table (all phases not timed contemporaneously), and §8 source/security review. The Appsmith export has one Custom Widget with embedded HTML/CSS/JavaScript, no external datasource, and a React/ReactDOM 18.2.0 CDN import. Appsmith preview rejected the hostile start string and negative duration as `invalid_time`, and the number control rejected `abc`; the code UI was not run. The code UI screenshots are not available.
```

The answer, unedited:

```text
Both rule functions returned the contract’s expected reason codes for T1–T8; T7 verified the strict non-overlap boundary and T8 checked the frozen booking list. The code-based UI was not opened because the local server could not bind in this environment, so its visual behavior and DAST remain unverified. The Appsmith preview runner displayed eight computed passes, and the app export is available for review. Its core workflow uses a Custom Widget with embedded JSX/JavaScript, so the implementation is less visual and its rules are nested in an export file. The export imports into Appsmith, but portability outside that platform was not shown. Appsmith preview returned `invalid_time` for the hostile start string and `-5`, rejected `abc` at the number input, and showed no executed alert. No phase times were recorded; a speed comparison is unsupported. The code source has no npm dependencies, while the widget imports React from esm.sh and received no SCA scan. Both apps use fictional local data and have no connectors or committed secrets. The Appsmith app was not published or shared.
```

### 9.3 Its claims, checked

**Label:** `confirmed`, `plausible` or `unsupported`.

| Claim (from the answer) | What I checked | Label |
| --- | --- | --- |
| Both implementations pass the contract suite. | Ran the code function directly and pressed Run T1–T8 in the Appsmith preview; each displayed the expected code, including T7 and T8. | confirmed |
| The code build is easier to review and version as plain files. | Compared separate `app/src/` modules with the nested Custom1 source in the exported JSON; the code app is a plain text Git project. Portability claim is limited to the inspected format. | confirmed |
| Low-code was faster to build. | No contemporaneous phase times exist, so this claim cannot be supported by elapsed-time evidence. | unsupported |

### 9.4 My recommendation

**Recommended:** code-based

For this fixed-data checker, I recommend the code-based approach. Both versions passed 8/8 functional cases, so correctness alone does not distinguish them. The code version keeps validation, availability calculation, and display in separate files, while the Appsmith app places the interface and rules in one custom-code widget and imports React from a CDN. The Appsmith export is useful evidence that the project can be saved and reviewed, but it did not demonstrate portability outside Appsmith. I have no measured phase times, so this recommendation does not claim that code was faster. It favors the clearer source review and version-control path shown in this project. DAST and screenshots remain outstanding on both sides.

### 9.5 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| E1 | No baseline screenshot was captured before implementation. |
| E2 | Code desktop and narrow screenshots are absent; the local server could not bind because the environment denied socket access. |
| E3 | The Appsmith app works in preview, but a screenshot file was not saved into the repository. |
| L7 | Setup, implementation, debugging, and testing phase minutes were not timed contemporaneously; I did not reconstruct them. |
| L12 | The handout requires an 80–150 word reflection in the student's own words without assistant drafting. Student must write this section. |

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
