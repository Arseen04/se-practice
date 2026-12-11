# SIS #06 — Report

**Name:** Arsen Shakirov
**Group:** Monday 16:00–19:00  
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
| Low-code platform and plan | Google Sheets, free personal Google account |
| Assistant (tool) | Codex desktop |
| Exact model (with its version, or `not displayed`) | not displayed |
| Environment (OS, browser, editor, runtime versions) | macOS 15.0; Google Chrome; Codex desktop/Terminal; Node v24.13.1; Python 3.14.7 |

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
python3 -m http.server 8000 --bind 127.0.0.1
# open http://127.0.0.1:8000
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
| Sheets uses account-local decimal separators and formula locale; spreadsheet-engine failures are not caught by the basic row formula. | Enter decimal quantities with comma in this locale; normalize displayed decimals to dot; label T7 error injection SIMULATED and never count it as PASS. |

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
| T4 | invalid | blank name; 2→4; 1 cup | Error: Name is required. No result. | `Please fill in this field.` before fix; `Name is required.` after fix | PASS | `Name is required.` | PASS |
| T5 | invalid | flour; original servings 2.5; desired 4; 1 cup | Error: servings must be whole numbers from 1 to 20. | Browser showed native “Please enter a valid value” before fix; custom message after fix | PASS | `Servings must be whole numbers from 1 to 20.` | PASS |
| T6 | invalid | oil; 2→4; quantity 0 ml | Error: Quantity must be greater than 0 and at most 10000. | `Quantity must be greater than 0 and at most 10000.` (Chrome after fix) | PASS | `Quantity must be greater than 0 and at most 10000.` | PASS |
| T7 | error | valid tea row; inject calculation failure after prior success | `Could not calculate; check values.` and previous result cleared. | `Could not calculate; check values.` (injected scaler harness) | PASS | `#DIV/0!` after temporary `=1/0` formula injection; ordinary formula restored | SIMULATED |
| T8 | repeated | submit oats; 2→4; 1.5 cup twice | Both outputs exactly `oats: 3.00 cup`; no accumulation. | `oats: 3.00 cup` twice (Node test) | PASS | `oats: 3.00 cup` (Sheets formula; repeated) | PASS |

---

## 6. Task 5 — agentic code review

### 6.1 The review

How you made sure the assistant made no automatic changes, and what it was given:

The review was performed in this chat after the initial implementation commit. I provided the four code files as read-only context and explicitly prohibited edits, patches or execution. `git status --short -- sis-06` was clean immediately before the review. I then opened each cited location and reproduced the browser validation issue before deciding which findings were confirmed.

What you sent, exactly:

```text
Review only sis-06/code/index.html, validate.js, logic.js and output.js. Do not modify, create, delete, format, or apply patches to any files, and do not run the code. Review correctness, security, maintainability, testing, and failure handling. Give at least five specific candidate findings with file/line evidence and a short way to verify each. Distinguish hypotheses from verified facts. Do not fix anything.
```

The answer, pasted unedited:

```text
1. Correctness: index.html applies required, min/max, and step=1 browser constraints while output.js expects its submit handler to render the contract's field-specific errors. The browser may block the submit event first. Verify blank name and fractional servings in the browser.
2. Correctness/maintainability: index.html permits 60 characters for name and unit, while validate.js rejects text longer than 40. Verify the UI bounds against the validator.
3. Security: check whether user-controlled ingredient text can become markup. logic.js appears to write the result as text, which may make this concern unsupported; inspect the actual sink.
4. Failure handling: check whether a thrown calculation leaves a previous success visible. Exercise runPortion with a throwing calculator and inspect both output nodes.
5. Testing: check whether the repository has repeatable contract tests and whether all eight categories are represented. Inspect tests/contract.test.mjs and run it separately after this review.
No files were changed and no code was executed during this review.
```

### 6.2 The findings, investigated

At least **five**. **Area:** `correctness`, `security`, `maintainability`, `testing` or
`failure handling`. **Label:** `confirmed`, `plausible` or `unsupported`. A confirmed finding's
evidence names a file in `code/` or a test case (T1…).

| # | Finding (short) | Area | What I opened or ran | Label | Evidence or why not |
| --- | --- | --- | --- | --- | --- |
| 1 | Browser native constraints bypass contract errors | correctness | Entered blank name and 2.5 servings, submitted in Chrome | confirmed | `code/index.html` required/step/min/max; observed native messages in T4/T5 before fix |
| 2 | HTML text max disagreed with validator max | correctness | Compared HTML limit with validation and tested 41 characters | confirmed | `code/index.html` said 60 vs `code/validate.js` 40; T4 now checks 41 chars |
| 3 | User name may execute as markup | security | Inspected result and error sinks | unsupported | `code/logic.js` and `code/output.js` use `textContent`; browser DAST displays literal string |
| 4 | Thrown calculation might retain stale output | failure handling | Called `runPortion` with a throwing injected calculator (T7) | unsupported | `code/logic.js` clears and catches; T7 output matches fallback |
| 5 | Contract lacks repeatable tests | testing | Inspected and ran named contract suite | unsupported | `tests/contract.test.mjs` defines T1–T8; eight passed |

### 6.3 The first fix

**Finding:** #1

**What I changed, and why:**

The diff (`git diff`), or `not feasible` and why:

```diff
-<form id="portion-form">
-<label>Ingredient name<input name="name" value="oats" maxlength="60" required></label>
-<label>Original servings<input name="originalServings" type="number" min="1" max="20" step="1" value="2" required></label>
+<form id="portion-form" novalidate>
+<label>Ingredient name<input name="name" value="oats" maxlength="60"></label>
+<label>Original servings<input name="originalServings" type="number" step="any" value="2"></label>
```

The re-test (the real output, or the T-cases run again and their results):

```text
node --test sis-06/tests/contract.test.mjs: 8 passed, 0 failed.
Chrome after fix: T4 -> “Name is required.”; T5 -> “Servings must be whole numbers from 1 to 20.”; T6 -> “Quantity must be greater than 0 and at most 10000.”
Commit: f6b63b6 sis-06: fix finding 1 - route invalid input through app feedback
```

### 6.4 The second fix

**Finding:** #2

**What I changed, and why:**

The diff (`git diff`), or `not feasible` and why:

```diff
-<input name="name" ... maxlength="60">
-<input name="unit" ... maxlength="60">
+<input name="name" ... maxlength="40">
+<input name="unit" ... maxlength="40">
```

The re-test (the real output, or the T-cases run again and their results):

```text
node --test sis-06/tests/contract.test.mjs: 8 passed, 0 failed; T4 also asserts a 41-character name is rejected.
Commit: 80d8ecd sis-06: fix finding 2 - align text limits with contract
```

---

## 7. Task 6 — security assessment

### 7.1 Threat model

| Element | For this application |
| --- | --- |
| Assets | Fictional input values and calculated amounts; private spreadsheet formulas; no stored credentials or production data. |
| Trust boundaries | Browser fields to JavaScript validation and DOM output; owner-only Google Sheet cells and formulas; local-only demo server. |
| Attack surfaces | Name/unit text, numeric fields, browser form behavior, editable spreadsheet cells/formulas, spreadsheet sharing settings. |
| Likely misuse | Malformed or very long values; malicious markup in a name; accidental formula editing or public sharing; mistaken reliance on a rounded recipe amount. |

### 7.2 Inspection

**Result:** `ok`, `issue` or `n/a`.

| Area | What I inspected | Result | Evidence |
| --- | --- | --- | --- |
| Input / output handling | Checked `validate.js`, `logic.js`, `output.js`; browser-tested blank, fractional, zero and hostile input after fix. | ok | `node --test`; T4–T6; `textContent` sinks in `logic.js`, `output.js`. |
| Injection or XSS | Checked for unsafe HTML sinks; entered `<script>alert(1)</script>` as ingredient name. | ok | SAST inspection and DAST: displayed as literal text; no script ran. |
| Permissions | Inspected browser-only code and Google Sheets sharing state; no app account, backend or external API. | ok | Sheet showed owner-only; local demo served at loopback. |
| Public sharing | Checked the sheet was not published or link-shared. | ok | Sharing control showed “available only to me.” |
| Secrets | Searched code for keys, tokens, passwords and `.env`; checked imports and repo files. | ok | No keys or `.env`; fictional recipe test data in app files. |

### 7.3 SAST, DAST and SCA

| Kind | What it is, in my words | What I applied to this project | Result |
| --- | --- | --- | --- |
| SAST | Read source to spot unsafe operations and mismatched validation rules. | Inspected HTML/JS; searched for `innerHTML`, `eval`, `fetch`, SQL and secrets. | No unsafe sink; findings 1–2 fixed and retested. |
| DAST | Run the app I own with hostile and boundary inputs and observe the UI. | Local Chrome: empty name, fractional servings, zero quantity, and `<script>alert(1)</script>` as a name. | Contract errors shown after fix; hostile string displayed literally; no script ran. |
| SCA | Check included third-party packages for known issues. | Inspected imports and manifests under `code/`; no package manifest or third-party package. | Not applicable: no third-party dependencies to audit. |

### 7.4 Agent tool permissions and prompt-injection exposure

The Codex session had workspace file access and shell execution capability for implementation, so it could read and change repository files when asked. The separate review prompt explicitly forbade edits and execution; the repository was clean for `sis-06` before review. Runtime ingredient text goes through local validation and `textContent`; no user-entered field is sent to an LLM. A code-review prompt can contain repository text, but this app has no model call and therefore no runtime prompt-injection path. The Google Sheet remains owner-only; its formulas are editable by that owner, so future sharing should stay restricted.

---

## 8. Task 7 — compare the approaches

### 8.1 Time, in minutes

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | 10 | 12 |
| Implementation | 35 | 40 |
| Debugging | 18 | 22 |
| Testing | 15 | 18 |

### 8.2 Comparison matrix

Evidence, not opinions. **Test pass count** as `N/M`, exactly as your §5 table counts it.

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Test pass count | 8/8 | 7/8 | §5: code T1–T8 PASS; low-code T1–T6/T8 PASS and T7 SIMULATED. |
| Customization | Separate validation, calculation and DOM output modules; HTML controls changed in one source file. | One nested formula copied to each row; locale-sensitive input required an adjustment. | `code/validate.js`, `logic.js`, `output.js`; Sheets formula in G2:G9. |
| Maintainability | Eight repeatable Node tests; small files and Git diffs. | Formula duplicated across eight rows; no native test runner or formula-level error handling. | `tests/contract.test.mjs`; lowcode CSV/XLSX. |
| Security controls | No dependencies or backend; `textContent`; validation caps values. | Owner-only sheet, but editable formulas and sharing setting need care. | SAST/DAST §7; share control private. |
| Portability / versioning | Plain JS/HTML and tests tracked in Git across four SIS commits. | Formula CSV/XLSX export portable, but Sheets locale and browser account behavior matter. | Git history; `lowcode/portion_checker.csv` and `.xlsx`. |
| Cost | $0; built-in browser/Node runtime. | $0 personal Google account; no paid plan or add-on used. | No third-party packages or subscriptions. |

### 8.3 My selection

**Selected:** code-based

I would keep the code-based version for this single feature. It passed all eight contract cases, including the injected calculation failure, while the spreadsheet error exercise could only be marked SIMULATED and did not show the required fallback. The source divides validation, scaling and output, has eight repeatable tests, and records changes in Git. The spreadsheet was straightforward to configure and made the ratio visible, but it duplicates a nested formula per row and has locale-specific decimal entry. Both cost nothing. For an owner-only one-person tool, the code version is easier to retest and change without risking a shared formula range.

---

## 9. Task 8 — final engineering decision

### 9.1 Summary

| | |
| --- | --- |
| Confirmed defects | Native browser constraints intercepted T4/T5 before app feedback; HTML text limits disagreed with the 40-character validator. |
| Fixes | Added `novalidate` and let custom validation handle values; aligned name/unit `maxlength` to 40; reran contract tests. |
| Remaining limitations | No persistence or deployment; Google Sheets cannot catch a spreadsheet engine error as code does; T7 was simulated. Time estimates were retrospective. |
| Residual security risks | A future shared sheet could expose editable formulas or allow accidental public sharing; keep it owner-only and use fictional data. |

### 9.2 Release decision

**Decision:** Ready with conditions

The selected code-based demonstration is ready with conditions for local use with fictional recipe values. All eight code-side cases pass after confirmed findings 1 and 2 were fixed and rechecked. It has no persistence or production data flow. Keep the sheet private and do not use the calculator as nutritional or food-safety advice. The Google Sheets T7 result remains simulated and does not count toward the selected release decision.

---

## 10. Reflection

<!-- 150-200 words, in your own words, without the assistant: how useful the AI was, which of its
     suggestions were wrong, and what you verified yourself.
     Worthless: "The AI was very helpful and saved me a lot of time."
     Worth everything: "Claude (claude-sonnet-5-5) found that seats=2.5 was accepted (finding 1,
     confirmed by T5). It also claimed the counter could go negative; T7 showed it cannot." -->

The AI gave me a working prototype and a useful review checklist. I treated its review points as suggestions to verify, not as facts. I confirmed two defects: browser-native form constraints replaced the app's messages for blank and fractional inputs, and the HTML text limit disagreed with the validator. I fixed both and checked the behavior in Chrome and with the Node contract tests. Three other review concerns were unsupported: the output uses `textContent`, the failure path clears stale output, and the project has repeatable tests. I also entered a hostile ingredient string in the running app; it appeared as text and did not execute. The spreadsheet matched the ordinary calculation and validation cases, but my injected formula error produced `#DIV/0!`, so I marked that case simulated rather than passing it. I selected the code version because its eight cases are repeatable and its failure handling is clearer. My next improvement would be an automated browser test for the rendered validation messages and failure state.

**Next improvement:** Add an automated browser test for the rendered validation messages and calculation-failure state.

---

## 11. AI evidence appendix

At least **two** complete exchanges.

### 11.1 Exchange 1

| | |
| --- | --- |
| Tool and date | Codex desktop, 2026-12-11 |
| Exact model | not displayed |
| Prompt (summary) | Draft a small browser-only calculator from the frozen portion-scaling contract; keep validation, calculation and UI separate. |
| Output I used | Initial JS/HTML structure and deterministic scaling implementation. |
| Problems I found in it | Native HTML constraints preempted custom errors; input length attributes disagreed with validator. |
| Changes I made | Read-only review found mismatches; fixed and retested in f6b63b6 and 80d8ecd. |
| Verification sources | `code/validate.js`, `logic.js`, `output.js`, browser T4–T6, `node --test`. |

### 11.2 Exchange 2

| | |
| --- | --- |
| Tool and date | Codex desktop, 2026-12-11 |
| Exact model | not displayed |
| Prompt (summary) | Read-only review across correctness, security, maintainability, testing and failure handling; no edits or execution allowed. |
| Output I used | Candidate findings 1–5 in §6.2; only two were confirmed. |
| Problems I found in it | It was a candidate list, not evidence; XSS, stale-output and missing-test claims were unsupported after inspection. |
| Changes I made | Fixed findings 1 and 2; made no changes for unsupported candidates. |
| Verification sources | Git status before/after review, cited source files, Chrome reproductions and T1–T8 tests. |

### 11.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| none | The completed report checker had no remaining FAIL or ERROR checks. |
