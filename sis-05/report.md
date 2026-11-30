# SIS #05 — Report

**Name:** [complete from university register]
**Group:** [complete]
**Date:** 2026-11-30

## 1. Setup and the project

| | |
| --- | --- |
| Project (name, and what it does in one line) | Splitwise Lite, a CLI that divides a bill equally. |
| Language and stack | Python 3.9+, standard library only. |
| Where it comes from (my own / Smart Campus / other: say what) | Small non-sensitive project created in this repository for SIS #05. |
| Baseline commit — the project brought in unchanged (§3 of the README) | `70f7b3f` |
| Assistant (tool) | Codex desktop chat |
| Exact model (with its version, or `not displayed`) | not displayed |
| Where I ran the commands (my computer / Codespace / Bolt terminal / …) | Local computer, in `sis-05/project/` |

## 2. Task 1 — baseline and context

### 2.1 Repository map

| Part | Where (paths) and what it does |
| --- | --- |
| Entry points | `project/app.py`: `main()` parses two command-line arguments and prints the split. |
| Modules | `project/app.py`: `split_bill(total, people)` performs equal division; `main()` handles the CLI. |
| Dependencies (and where they are declared) | None beyond Python standard library (`argparse`, `unittest`); no dependency manifest is needed. |
| Tests | `project/tests/test_app.py`: one baseline test for an equal split. |
| Build / run scripts | No build script; `python app.py 48 3` runs the CLI. `python -m unittest discover -s tests -v` runs tests. |

### 2.2 Commands

| Command | Kind | Exists | Result | Note |
| --- | --- | --- | --- | --- |
| `python -m unittest discover -s tests -v` | test | yes | pass | One baseline test passed. |
| `python -m compileall -q app.py tests` | type | yes | pass | Python syntax compilation; not a type checker. |
| `python app.py 48 3` | run | yes | pass | Printed `Each person owes: 16.00`. |
| Linter command | lint | no | missing | No linter is configured or declared. |
| Build command | build | no | missing | Interpreted script has no build step. |

### 2.3 Baseline output

```text
test_equal_split (test_app.SplitBillBaselineTests.test_equal_split) ... ok

----------------------------------------------------------------------
Ran 1 test in 0.000s

OK
```

### 2.4 Weaknesses and missing checks

| # | Weakness or missing check | Evidence | Kind |
| --- | --- | --- | --- |
| 1 | A zero participant count raises an uncaught division-by-zero exception. | `project/app.py:8` divides by `people` without checking it; `python app.py 10 0` raises `ZeroDivisionError`. | fact |
| 2 | A negative total produces a negative share. | `project/app.py:8` has no total validation; `python app.py -10 2` prints `Each person owes: -5.00`. | fact |
| 3 | There is no configured linter, type checker, or CI workflow. | No config/workflow files in `project/`; command inventory in §2.2. | fact |
| 4 | Binary floating-point may not represent all decimal currency inputs exactly. | `python -c 'print(round(1.005, 2))'` prints `1.0`; current code uses `float` and `round` at `project/app.py:7-8`. | fact |

### 2.5 Acceptance criteria

| ID | Must remain true | How I check it (a test, a command, a step) |
| --- | --- | --- |
| AC1 | 48 divided among 3 returns 16.00. | `python app.py 48 3` prints `Each person owes: 16.00`. |
| AC2 | A non-positive participant count is rejected with a clear user-facing error. | `test_R1_rejects_zero_people` and `python app.py 10 0`. |
| AC3 | A negative bill total is rejected. | `test_R2_rejects_negative_total` and `python app.py -10 2`. |
| AC4 | All automated tests pass from the documented command. | `python -m unittest discover -s tests -v`. |

## 3. Task 2 — agent instructions

### 3.1 The file and how the assistant reads it

| | |
| --- | --- |
| File (`project/AGENTS.md` or `project/CLAUDE.md`) | `project/AGENTS.md` |
| Created or improved? | Created for this assignment. |
| Does the assistant load it by itself? (`yes` / `no, I pasted it` / `not sure, I pasted it`) | No; its requirements were supplied in this task context and it was written here. |

### 3.2 What it covers

| Topic | Where in the file |
| --- | --- |
| Purpose | `AGENTS.md`, “Purpose” |
| Architecture | “Architecture” |
| Setup | “Setup” |
| Safe commands | “Safe commands” |
| Coding conventions | “Coding conventions” |
| Test expectations | “Test expectations” |
| Forbidden actions | “Forbidden actions” |

## 4. Task 3 — a focused pattern decision

### 4.1 The maintainability problem

The CLI and calculation are in one module (`project/app.py:6-17`), but the calculation is already isolated in `split_bill`; there is no conditional policy branch or second integration to maintain. The actual behavior is only one equal-split algorithm.

### 4.2 The pattern I evaluated

Strategy could represent different allocation policies and let callers select one. There is currently only one policy and no requirement for alternatives. Adapter does not fit because the app integrates no external interface.

### 4.3 My decision, before and after

**Decision:** not warranted

Before: `main()` parses arguments, calls `split_bill()`, and prints the result; `split_bill()` holds the single calculation. After: unchanged structure. Introducing a Strategy class would add an interface and indirection without a second algorithm to substitute. No pattern refactoring was made; this commit records the decision and adds repository instructions.

### 4.4 The acceptance criteria still hold

```text
test_equal_split (test_app.SplitBillBaselineTests.test_equal_split) ... ok

----------------------------------------------------------------------
Ran 1 test in 0.000s

OK
Each person owes: 16.00
```

## 5. Task 4 — read-only AI risk review

### 5.1 The review

I used the code pasted into this chat and requested analysis only. I did not ask for or accept edits during the review. The repository status before and after the read-only review was unchanged; the assistant's answer was a proposal, not verification evidence.

What you sent, exactly:

```text
Read only: do not edit files or run commands, and do not invent test results. Review the pasted Splitwise Lite app.py, test_app.py and README. Propose concrete risks across correctness, maintainability, dependency, security, and agent operations. For each give the relevant location and a check I can perform. Mark uncertainty explicitly.
```

The answer, pasted unedited:

```text
1. Correctness: split_bill divides by people without validating that people is positive; zero can raise ZeroDivisionError, and negative values can produce nonsensical results. Reproduce with the CLI using 0 and a negative people count.
2. Correctness: total is not validated, so a negative bill can produce a negative share. Try `python app.py -10 2`.
3. Correctness: binary floating-point plus round(total / people, 2) can produce surprising currency rounding at decimal boundaries. Check values such as 1.005 directly.
4. Maintainability: calculation and command-line parsing share a module. This may become harder to extend if more front ends or allocation policies are added, but the function is already separated.
5. Agent operations: no CI or configured linter/type checker is present in the supplied project, so future changes have fewer automatic checks. Inspect project files for workflows/configuration.
6. Dependency: there are no third-party dependencies to pin or audit in the supplied source, so dependency risk appears low; confirm by checking imports and manifests.
```

### 5.2 The findings, investigated

| # | Finding (short) | Category | What I opened or ran | Label | Evidence or why not |
| --- | --- | --- | --- | --- | --- |
| 1 | Zero participants causes division by zero. | correctness | Read `project/app.py:6-8`; ran `python app.py 10 0`. | confirmed | Uncaught `ZeroDivisionError`; no guard precedes division. |
| 2 | Negative total is accepted. | correctness | Ran `python app.py -10 2`. | confirmed | Printed `Each person owes: -5.00`. |
| 3 | Decimal boundary can round unexpectedly. | correctness | Ran `python -c 'print(round(1.005, 2))'`; inspected `float` use. | confirmed | Output was `1.0`; this demonstrates Python binary-float rounding at this value. |
| 4 | One-module layout could limit future extension. | maintainability | Opened `project/app.py:6-17`. | plausible | Only one front end and one policy exist; extension cost is hypothetical and no present defect is demonstrated. |
| 5 | No CI/lint/type checks run automatically. | agent operations | Listed all `project/` files and searched for workflow/config files. | confirmed | No CI workflow, linter, or type checker is configured. |
| 6 | Third-party dependency vulnerability exposure. | dependency | Inspected imports and project files. | unsupported | The imports are standard library only and there is no third-party dependency manifest to audit. |

## 6. Task 5 — risk register

### 6.1 The register

| ID | Category | Cause → event → consequence | Component | Evidence | Status | L | I | Score | Mitigation | Owner | Verification plan |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| R1 | correctness | No positive-count guard → user supplies zero → program crashes with traceback. | `project/app.py` | Baseline `python app.py 10 0` raised `ZeroDivisionError`. | confirmed | 2 | 3 | 6 | Reject counts below one with `ValueError` and a CLI error. | Student | Risk-named unit test plus CLI check; confirm no traceback. |
| R2 | correctness | No total guard → user enters negative amount → tool reports a negative share. | `project/app.py` | Baseline `python app.py -10 2` printed `-5.00`. | confirmed | 2 | 2 | 4 | Reject negative totals. | Student | Risk-named unit test and CLI check. |
| R3 | correctness | Float is used for decimal money → boundary inputs round unexpectedly → displayed amount can be off a cent. | `project/app.py` | `round(1.005, 2)` is `1.0`; `float` is used at line 7. | confirmed | 2 | 2 | 4 | Consider `Decimal` plus explicit rounding policy if exact currency semantics become required. | Student | Add currency boundary tests before changing representation. |
| R4 | agent operations | No CI workflow → a pushed change can omit checks → regression reaches review unnoticed. | `missing: CI workflow` | No workflow file in project; readiness 3a is no. | confirmed | 2 | 2 | 4 | Add CI when this project is hosted as a maintained app. | Student | Confirm workflow runs tests on every push. |
| R5 | maintainability | No lint/type checks → style/type regressions go undetected → review effort increases. | `missing: lint/type-check configuration` | No linter/type checker configured; §2.2. | confirmed | 2 | 1 | 2 | Select and configure one tool if code grows. | Student | Add config and demonstrate it catches a deliberate issue. |

### 6.2 The top two for action

1. **R1** — score 6, confirmed by a reproducible unhandled exception and serious enough to stop normal CLI use for a valid-looking zero input.
2. **R2** — score 4, confirmed by the negative share output, which is incorrect user-facing behavior for a bill.

## 7. Task 6 — agent-readiness audit

### 7.1 The rows

| Row | What | yes / no | Evidence |
| --- | --- | --- | --- |
| 1a | Tests, one command | yes | `project/tests/test_app.py`; `python -m unittest discover -s tests -v`. |
| 1b | Lint or type check | no | No configured lint or type-check command in project. |
| 1c | Build or run from a clean copy | yes | Python standard library only; `python app.py 48 3`. |
| 1d | Pinned dependencies | yes | No third-party dependencies. |
| 2a | README accurate | yes | Both README commands match working run/test commands. |
| 2b | Reproducible setup | yes | Python 3.9+ and no install step are stated in `project/AGENTS.md`; README run/test steps work. |
| 2c | `AGENTS.md` with safe commands and forbidden actions | yes | `project/AGENTS.md` contains exact commands and four prohibitions. |
| 3a | CI | no | No workflow file. |
| 3b | Logging an agent can read | yes | `argparse` errors are written to stderr; test runner reports failures with names and tracebacks. |
| 3c | Security safeguards | yes | User input is validated after R1/R2; no secrets or external services are handled. |
| 3d | Review gate before merge | no | Instructions require diff review, but no repository branch protection or required approval is configured. |

### 7.2 The level and the missing evidence

**Level:** 0

**Missing evidence for the next level:** Level 1 has 3 of 4 rows yes, below the 80% threshold requiring all 4: configure a lint or type check for row 1b. Rows 1a, 1c and 1d are evidenced. Once Level 1 is reached, Level 2 still needs reproducible setup evidence made explicit in the README, and Level 3 needs CI and a required human merge approval.

## 8. Task 7 — two mitigations and verification

### 8.1 The first mitigation

**Risk:** R1

**What I changed, and what I rejected from the assistant's proposal:** Added a positive participant-count guard in `split_bill`, plus CLI handling that prints a concise error and exits with status 2. Kept the change local to the existing function/entry point; rejected adding a custom exception hierarchy and a new dependency as unnecessary.

The test that fails before the fix (or why a test is not feasible):

```text
FAIL: test_R1_rejects_zero_people (test_app.RiskMitigationTests.test_R1_rejects_zero_people)
AssertionError: ValueError not raised

Ran 2 tests
FAILED (failures=1)
```

The diff (`git diff`):

```diff
 def split_bill(total: float, people: int) -> float:
     """Return the amount each person owes."""
+    if people <= 0:
+        raise ValueError("people must be a positive integer")
     return round(total / people, 2)
@@
-    print(f"Each person owes: {split_bill(args.total, args.people):.2f}")
+    try:
+        share = split_bill(args.total, args.people)
+    except ValueError as error:
+        parser.error(str(error))
+    print(f"Each person owes: {share:.2f}")
```

### 8.2 The second mitigation

**Risk:** R2

**What I changed, and what I rejected from the assistant's proposal:** Added a non-negative total guard and a risk-specific test. Rejected changing to `Decimal` in this mitigation because that is a separate currency semantics change tied to R3, not needed to prevent negative amounts.

The test that fails before the fix (or why a test is not feasible):

```text
FAIL: test_R2_rejects_negative_total (test_app.RiskMitigationTests.test_R2_rejects_negative_total)
AssertionError: ValueError not raised

Ran 3 tests
FAILED (failures=1)
```

The diff (`git diff`):

```diff
 def split_bill(total: float, people: int) -> float:
     """Return the amount each person owes."""
+    if total < 0:
+        raise ValueError("total must not be negative")
```

### 8.3 The final checks

```text
test_R1_rejects_zero_people (test_app.RiskMitigationTests.test_R1_rejects_zero_people) ... ok
test_R2_rejects_negative_total (test_app.RiskMitigationTests.test_R2_rejects_negative_total) ... ok
test_equal_split (test_app.SplitBillBaselineTests.test_equal_split) ... ok

----------------------------------------------------------------------
Ran 3 tests in 0.001s

OK
Each person owes: 16.00
```

Tests and checks I did not run, and why: No linter, type checker, CI, dependency audit, or build was run because none is configured or needed by this standard-library CLI. No platform matrix was run; only the local Python environment was available.

### 8.4 Updated scores and what remains

| ID | L before | I before | Score before | L after | I after | Score after | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| R1 | 2 | 3 | 6 | 1 | 3 | 3 | New test rejects zero people; CLI now reports usage error instead of traceback. |
| R2 | 2 | 2 | 4 | 1 | 2 | 2 | New test rejects negative total; function guard prevents negative output. |

**Remaining limitations and trade-offs:** R3 remains confirmed: float arithmetic has currency boundary behavior that this small tool has not resolved with a defined rounding policy. R4 and R5 remain confirmed gaps: there is no CI or lint/type check. The project is a local practice tool and has no stored data or external service, so these are controlled limitations for the conditional release decision. Values are rounded to two decimals but equal division may leave a remainder across participants.

## 9. Tasks 8–9 — background-agent safeguards and the release decision

### 9.1 A hypothetical background-agent task

| Safeguard | For this project |
| --- | --- |
| The task | Add support for an optional currency label to the CLI without changing split arithmetic. |
| Isolation (branch or worktree) | Separate `codex/currency-label` branch or disposable worktree from `sis-05`; never work on the release branch. |
| Allowed files | `project/app.py`, `project/tests/test_app.py`, and `project/README.md` only. |
| Commands | `python -m unittest discover -s tests -v`, `python app.py 48 3`, `python -m compileall -q app.py tests`. |
| Time limit | 20 minutes; stop and report if the interface change needs more scope. |
| Prohibited operations | No secrets, production deployment, destructive commands, dependency changes, network access, or edits outside allowed files. |
| Required artifacts | Change summary, reviewed diff, test log, run/build result (state no build exists), risk notes, and list of files changed. |
| Human approval, failure and rollback | Human inspects diff and logs before cherry-pick or merge. Any failed check blocks acceptance. Discard the isolated branch/worktree and return to `sis-05` if the change cannot be safely corrected. |

### 9.2 Release decision

**Decision:** CONDITIONAL

The three automated tests pass, the documented sample prints the expected 16.00, and R1 and R2 now have input guards and risk-specific regression tests; their scores fell from 6 to 3 and 4 to 2. R3 remains confirmed at 4 because binary floating-point currency boundaries have no explicit policy. R4 and R5 also remain: there is no CI and no lint/type check. The readiness audit is Level 0 because row 1b is missing and the 80% Level 1 threshold is not met. I would use this version only as a local practice calculator, with a human reviewing changes and outputs. Before broader use, define decimal rounding, add CI and a static check, and configure a merge approval gate. The release is conditional on that limited scope and review.

## 10. AI reflection

<!-- Student must write this section personally in 200–300 words. The assignment says this reflection must be in your own words, without the assistant. -->

[Replace this note with your own 200–300 word reflection before submission.]

## 11. AI evidence appendix

### 11.1 Exchange 1

| | |
| --- | --- |
| Tool and date | Codex desktop chat, 2026-11-30 |
| Exact model | not displayed |
| Prompt (summary) | Read-only risk review prompt quoted in §5.1, with the pasted app, test and README contents. |
| Output I used | Candidate list of six issues in §5.1; used as investigation leads only. |
| Problems I found in it | Maintainability concern was speculative; dependency concern was not a vulnerability finding and needed source inspection. |
| Changes I made | Reclassified each candidate after checking source/output; omitted unsupported dependency claim from the risk register. |
| How I verified it | Opened relevant source, ran input examples, checked imports/config files, and compared repository status before and after review. |

### 11.2 Exchange 2

| | |
| --- | --- |
| Tool and date | Codex desktop chat, 2026-11-30 |
| Exact model | not displayed |
| Prompt (summary) | Asked for a minimal mitigation for R1 with test-first coverage, no dependencies, and a CLI error rather than traceback. |
| Output I used | Positive-count guard and parser error handling described in §8.1. |
| Problems I found in it | A broader exception hierarchy would add complexity; only `ValueError` from this validation is caught. |
| Changes I made | Kept the guard in `split_bill`; added a regression test and concise `argparse` error handling. |
| How I verified it | Captured the risk test failing before the guard, reviewed the diff, and ran all tests and the CLI example after the change. |

### 11.3 Exchange 3

| | |
| --- | --- |
| Tool and date | Codex desktop chat, 2026-11-30 |
| Exact model | not displayed |
| Prompt (summary) | Asked whether Strategy or Adapter addresses the single equal-split calculation and its current module layout. |
| Output I used | Recommendation to consider Strategy only if multiple allocation policies are needed. |
| Problems I found in it | It was based on one function and did not demonstrate a current change requirement. |
| Changes I made | Chose not to add a pattern; recorded the located structure and rationale in §4. |
| How I verified it | Re-ran the baseline test and CLI example after the decision. |

### 11.4 Checks I am keeping as FAIL or ERROR

| Check | Why it stays |
| --- | --- |
| L14 | Deliberately incomplete until the student writes the required personal reflection in their own words. |
