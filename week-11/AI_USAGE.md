# AI Usage Disclosure — Week 11

AI use was expected for this lab. The student remains responsible for reviewing and defending this work.

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| Codex desktop | GPT-6 (version not displayed) | Implemented the feature, wrote tests and drafted the report from the requested contract. The exact deck build prompt was recorded retrospectively, not sent as a separate prompt before editing. | `app/src/booking.ts`, `app/src/explain.ts`, `app/src/App.tsx`, `app/src/explain.test.ts`, `lab-report.md`, `AI_USAGE.md`, `submission.yml` |
| Codex read-only review agent | GPT-6 (version not displayed) | Inspected the diff, README, criteria and tests; reported three findings and made no edits. | none |
| No separate prompt-comparison assistant | not run | The three candidate instructions were drafted, but not sent in three fresh chats. | none |
| Codex desktop | GPT-6 (version not displayed) | Added regression tests, verified the findings and implemented two fixes. | `app/src/explain.test.ts`, `app/src/App.tsx`, `app/src/explain.ts` |

**Every file the assistant changed in Task 3 was reviewed by me before I accepted it (§4.2):** no — student review is still required before submission.

**No API key, token or provider call is anywhere in `app/src/`:** yes

**The review in Task 6 ran in a mode where the assistant could not edit, and `git status` showed no change afterwards:** yes — a separate read-only review agent was used and it reported no edits.

**I labelled every finding in §7.3 after verifying it myself:** yes — the report records code, test and UI checks.

**I used another assistant as well (to explain an error, to draft text in lab-report.md, …):** yes — Codex desktop produced the implementation, tests, report draft and fixes; the separate Codex review agent returned findings.

**Every terminal output in lab-report.md was pasted from a real run, unedited:** yes

**I can explain how explainAvailability handles a timeout and a contradicting answer, without the assistant:** yes — student should confirm this personally before submission.

**Anything I accepted from the AI without fully understanding it:** Student review of all TypeScript changes is still pending. Review and edit the report and declaration before submission.

Signed: Arsen Shakirov  
Date: 29 November 2026
