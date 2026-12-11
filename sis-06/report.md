# SIS #06 — Report

**Name:** Arsen Shakirov (from local git identity; confirm registrar spelling)
**Group:** [NEEDS YOUR GROUP]  
**Date:** 2026-12-11 (Asia/Almaty)

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Application (name, and what it does in one line) | Pantry Portion Checker: scales a fictional ingredient amount to a requested serving count. |
| The feature (one line) | Validate and scale one ingredient quantity by requested servings. |
| Starting version (`new`, or the commit hash of the unchanged starting version) | new |
| Code-based stack (language, framework) | JavaScript, browser-native HTML |
| Low-code platform and plan | Google Sheets, free Google account (formula template; UI run not yet captured) |
| Assistant (tool) | Codex desktop |
| Exact model (with its version, or `not displayed`) | not displayed |
| Environment (OS, browser, editor, runtime versions) | macOS (host); browser/editor not verified; Node v24.13.1; Python 3.14.7 |

---

## 2. Task 1 — baseline and requirements

### 2.1 User, problem, feature and scope

A home cook preparing a fictional recipe needs to adjust one ingredient when the number of servings changes. Mental arithmetic can produce awkward fractional quantities, and accepting blank, negative or excessively large amounts can create confusing results. Pantry Portion Checker takes a recipe’s original serving count, the desired serving count, an ingredient name and its original numeric quantity. It checks that the values are present, correctly typed and inside stated limits, then calculates the scaled amount using the ratio desired/original servings. The output repeats the ingredient name, quantity and unit so the cook can read the result without interpreting an unexplained number. The one feature is this validated scaling operation; it does not store recipes, manage pantry stock, create accounts, or send data anywhere. The contract supports fictional examples only and does not make nutritional or food-safety claims. For this comparison, the coded page and spreadsheet formula use the same bounds, ratio, formatting precision and feedback. A deliberate failure case checks that calculation errors clear stale output and show a stable message. The Google Sheets implementation is private to the signed-in owner, and the workbook formula export is included under `lowcode/`. The code demo and spreadsheet results were captured in the evidence images. No real family, dietary, health or student data belongs in this exercise.

### 2.2 Acceptance criteria

Four to six, AC1–AC6. **Kind:** `normal`, `invalid input` or `failure`. At least one `invalid input`
and one `failure`.

| ID | Observable criterion | Kind | How I check it |
| --- | --- | --- | --- |
| AC1 | Valid values scale quantity by desired/original servings and show name, amount to 2 decimals, and unit. | normal | T1 |
| AC2 | Original and requested servings accept integers 1–20 inclusive. | normal | T1, T2 |
| AC3 | Quantity accepts finite values greater than 0 and at most 10000; zero, negative and larger values receive an error. | invalid input | T5, T6 |
| AC4 | Blank name, unit or nonnumeric quantity is rejected with a field-specific message and no result. | invalid input | T4, T7 |
| AC5 | Repeating the same valid submission produces the same result and no accumulated mutation. | normal | T8 |
| AC6 | If calculation cannot complete, show “Could not calculate; check values.” and clear previous output. | failure | T7 (failure-path injection documented) |

### 2.3 Feature contract

| Part | Specification |
| --- | --- |
| Inputs (types, allowed ranges) | name and unit: trimmed nonempty text, max 40 chars; original/requested servings: integer 1–20; quantity: finite decimal (0, 10000]. |
| Outputs | Success: `<name>: <scaled quantity to 2 decimals> <unit>`; invalid input: field-specific error and no result. |
| Rules | scaled = quantity × requested/original; round to two decimal places for display only. Identical repeated inputs are deterministic. |
| Error feedback | Name/unit required; servings must be whole numbers from 1 to 20; quantity must be >0 and ≤10000; unexpected calculation failure clears output and displays “Could not calculate; check values.” |

Example data, at least three rows:

| # | Input | Expected result |
| --- | --- | --- |
| 1 | oats, original 2 servings, desired 4, quantity 1.5, cup | oats: 3.00 cup |
| 2 | salt, original 4, desired 1, quantity 2, g | salt: 0.50 g |
| 3 | oats, original 2, desired 0, quantity 1.5, cup | Error: servings must be whole numbers from 1 to 20. |

---

## 3. Task 2 — code-based implementation

### 3.1 Structure

The file in `code/` for each part (add the function name if you like: `code/logic.js: decide`).

| Part | File in `code/` | What it does |
| --- | --- | --- |
| Input validation | `code/validate.js` | Validates fields, serving bounds and quantity. |
| Core logic | `code/logic.js` | Scales amount, clears stale output, catches injected calculation failure. |
| User-facing output | `code/output.js`, `code/index.html` | Handles form submission and renders text feedback with `textContent`. |

### 3.2 Build and run

The commands, exactly as in `code/README.md`:

```sh
cd sis-06/code
python3 -m http.server 8000
# open http://localhost:8000
node --test ../tests/contract.test.mjs
```

### 3.3 Demonstration

`evidence/code-demo.jpg` shows the default fictional oats input and successful result `oats: 3.00 cup` in Chrome.

### 3.4 AI prompts, edits and my own decisions

**Kind:** `prompt` (what you asked), `edit` (a substantive change to the AI's output) or `decision`
(a choice you made yourself). At least three rows, at least one `prompt` and one `decision`.

| # | Kind | What | Why |
| --- | --- | --- | --- |
| 1 | prompt | Build a small browser-only recipe portion calculator from this contract, with validation, calculation and UI separated. | Used as an initial draft, then reviewed and tested independently. |
| 2 | edit | Split validation, calculation, and DOM rendering into three files and made output use `textContent`. | Keeps untrusted names out of HTML parsing. |
| 3 | decision | Chose Google Sheets as the free builder and fictional recipe data. | Same numeric contract, no production or personal data, free account. |

---

## 4. Task 3 — low-code implementation

### 4.1 Platform

| | |
| --- | --- |
| Platform | Google Sheets (formula grid) |
| Plan (`free` and its name) | free (personal Google account) |
| Built-in AI used? (`no` / `yes`: what it generated) | no |
| Export in `lowcode/` (the file names, or `none`: see `lowcode/README.md`) | `portion_checker.csv` formula source and `portion_checker.xlsx` offline workbook |

### 4.2 Configuration

How each part of the contract (§2.3) is configured in the builder.

| Part | How I configured it |
| --- | --- |
| Inputs | Columns B–F contain name, unit, original servings, desired servings and quantity for eight fictional cases. |
| Rules | Nested IF formula rejects empty/overlong text, noninteger or out-of-range servings, and quantity outside (0, 10000]. |
| Outputs | Column G displays field-specific errors or name, scaled amount to two decimals and unit. |
| Sample data | Same T1–T8 values as §5; this account uses comma decimal entry. |
| Expressions | `IF`, `LEN`, `OR`, `INT`, `TEXT`, `SUBSTITUTE`; scale is quantity × desired/original. |

### 4.3 Restrictions and workarounds

| Restriction | Workaround |
| --- | --- |
| | |

### 4.4 Incomplete, mocked or simulated

The ordinary input/output feature is formula-backed in Google Sheets. T7 uses a **simulated failure injection**: the result cell was temporarily replaced with `=1/0`, which displayed `#DIV/0!`; the ordinary formula was restored from T8 afterwards. This proves the sheet does not gracefully catch an engine error. The failure case is SIMULATED and not counted as a pass. No outputs were typed by hand.

---

## 5. Task 4 — common test suite

At least eight cases, T1–T8, written **before** either version was built. **Category:** `normal`,
`boundary`, `invalid`, `repeated`, `error`, every one at least once. **Verdict:** `PASS`, `FAIL`,
`SIMULATED` or `NOT RUN`. A simulated result is never `PASS`.

| ID | Category | Input | Expected | Code-based observed | Code verdict | Low-code observed | Low-code verdict |
| --- | --- | --- | --- | --- | --- | --- | --- |
| T1 | normal | oats; 2→4 servings; 1.5 cup | oats: 3.00 cup | `oats: 3.00 cup` (Node test) | PASS | `oats: 3.00 cup` (Sheets) | PASS |
| T2 | boundary | salt; 1→20 servings; 0.25 g | salt: 5.00 g | `salt: 5.00 g` (Node test) | PASS | `salt: 5.00 g` (Sheets) | PASS |
| T3 | boundary | pepper; 20→1 servings; 10000 mg | pepper: 500.00 mg | `pepper: 500.00 mg` (Node test) | PASS | `pepper: 500.00 mg` (Sheets) | PASS |
| T4 | invalid | blank name; 2→4; 1 cup | Error: Name is required. No result. | `Please fill in this field.` before fix; `Name is required.` after fix | PASS after fix | `Name is required.` | PASS |
| T5 | invalid | flour; original servings 2.5; desired 4; 1 cup | Error: servings must be whole numbers from 1 to 20. | Browser showed native “Please enter a valid value” before fix; custom message after fix | PASS after fix | `Servings must be whole numbers from 1 to 20.` | PASS |
| T6 | invalid | oil; 2→4; quantity 0 ml | Error: Quantity must be greater than 0 and at most 10000. | Custom validation returns expected error; form path rechecked after fix | PASS after fix | `Quantity must be greater than 0 and at most 10000.` | PASS |
| T7 | error | valid tea row; inject calculation failure after prior success | `Could not calculate; check values.` and previous result cleared. | `Could not calculate; check values.` (injected scaler harness) | PASS | `#DIV/0!` after temporary `=1/0` formula injection; ordinary formula restored | SIMULATED |
| T8 | repeated | submit oats; 2→4; 1.5 cup twice | Both outputs exactly `oats: 3.00 cup`; no accumulation. | `oats: 3.00 cup` twice (Node test) | PASS | `oats: 3.00 cup` (Sheets formula; repeated) | PASS |

---

## 6. Task 5 — agentic code review

### 6.1 The review

How you made sure the assistant made no automatic changes, and what it was given:

<!-- Write below this line -->

What you sent, exactly:

```text
(paste here)
```

The answer, pasted unedited:

```text
(paste here)
```

### 6.2 The findings, investigated

At least **five**. **Area:** `correctness`, `security`, `maintainability`, `testing` or
`failure handling`. **Label:** `confirmed`, `plausible` or `unsupported`. A confirmed finding's
evidence names a file in `code/` or a test case (T1…).

| # | Finding (short) | Area | What I opened or ran | Label | Evidence or why not |
| --- | --- | --- | --- | --- | --- |
| 1 | | | | | |
| 2 | | | | | |
| 3 | | | | | |
| 4 | | | | | |
| 5 | | | | | |

### 6.3 The first fix

**Finding:** #?

**What I changed, and why:**

The diff (`git diff`), or `not feasible` and why:

```text
(paste here)
```

The re-test (the real output, or the T-cases run again and their results):

```text
(paste here)
```

### 6.4 The second fix

**Finding:** #?

**What I changed, and why:**

The diff (`git diff`), or `not feasible` and why:

```text
(paste here)
```

The re-test (the real output, or the T-cases run again and their results):

```text
(paste here)
```

---

## 7. Task 6 — security assessment

### 7.1 Threat model

| Element | For this application |
| --- | --- |
| Assets | |
| Trust boundaries | |
| Attack surfaces | |
| Likely misuse | |

### 7.2 Inspection

**Result:** `ok`, `issue` or `n/a`.

| Area | What I inspected | Result | Evidence |
| --- | --- | --- | --- |
| Input / output handling | | | |
| Injection or XSS | | | |
| Permissions | | | |
| Public sharing | | | |
| Secrets | | | |

### 7.3 SAST, DAST and SCA

| Kind | What it is, in my words | What I applied to this project | Result |
| --- | --- | --- | --- |
| SAST | | | |
| DAST | | | |
| SCA | | | |

### 7.4 Agent tool permissions and prompt-injection exposure

<!-- At least 30 words: what the coding assistant could read, run and change, and where text a
     user types could reach a model as instructions. Write below this line -->

---

## 8. Task 7 — compare the approaches

### 8.1 Time, in minutes

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | | |
| Implementation | | |
| Debugging | | |
| Testing | | |

### 8.2 Comparison matrix

Evidence, not opinions. **Test pass count** as `N/M`, exactly as your §5 table counts it.

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Test pass count | | | |
| Customization | | | |
| Maintainability | | | |
| Security controls | | | |
| Portability / versioning | | | |
| Cost | | | |

### 8.3 My selection

**Selected:** code-based / low-code

<!-- At least 40 words: why, for THIS feature, from the evidence above. Write below this line -->

---

## 9. Task 8 — final engineering decision

### 9.1 Summary

| | |
| --- | --- |
| Confirmed defects | |
| Fixes | |
| Remaining limitations | |
| Residual security risks | |

### 9.2 Release decision

**Decision:** Ready / Ready with conditions / Not ready

<!-- Keep one answer above. Ready is not allowed while a code-based case in section 5 is FAIL.
     Then at least 30 words: why, naming the findings or test cases it rests on. -->

<!-- Write your justification below this line -->

---

## 10. Reflection

<!-- 150-200 words, in your own words, without the assistant: how useful the AI was, which of its
     suggestions were wrong, and what you verified yourself.
     Worthless: "The AI was very helpful and saved me a lot of time."
     Worth everything: "Claude (claude-sonnet-5-5) found that seats=2.5 was accepted (finding 1,
     confirmed by T5). It also claimed the counter could go negative; T7 showed it cannot." -->

<!-- Write your reflection below this line -->

**Next improvement:**

---

## 11. AI evidence appendix

At least **two** complete exchanges.

### 11.1 Exchange 1

| | |
| --- | --- |
| Tool and date | |
| Exact model | |
| Prompt (summary) | |
| Output I used | |
| Problems I found in it | |
| Changes I made | |
| Verification sources | |

### 11.2 Exchange 2

| | |
| --- | --- |
| Tool and date | |
| Exact model | |
| Prompt (summary) | |
| Output I used | |
| Problems I found in it | |
| Changes I made | |
| Verification sources | |

### 11.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |
