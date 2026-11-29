# AI Usage Disclosure — Week 11

AI was used for parts of this lab, as expected by its Level D policy. The student supplied the assignment constraints and example prompt inputs, ran the three system-instruction comparisons in fresh chats and shared their outputs, started the app locally, and captured the two UI screenshots. Codex made and reviewed project changes, ran the automated checks, and prepared this disclosure and the report. The student remains responsible for reviewing and defending the submitted work.

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| Codex desktop | GPT-6 (version not displayed) | Assisted with implementation: added the reason code helper, explanation contract, mock adapter, timeout/fallback/output checks, UI controls, and feature tests. It also drafted report and declaration text. The deck build prompt is recorded retrospectively; it was not sent as a separate prompt before editing. | `app/src/booking.ts`, `app/src/explain.ts`, `app/src/App.tsx`, `app/src/explain.test.ts`, `lab-report.md`, `AI_USAGE.md`, `submission.yml` |
| Codex read-only review agent | GPT-6 (version not displayed) | Inspected the diff, README, criteria and tests; returned three findings without editing files. Codex then checked the findings with code inspection, regression cases, and UI inspection, and applied the two selected fixes. | none (review agent); the fixes touched `app/src/App.tsx`, `app/src/explain.ts`, and `app/src/explain.test.ts` |
| Fresh-chat assistants for prompt comparison | Tool/model not provided | Responded to the three system instructions A–C using the same overlap example. The student supplied the prompts and copied the observed outputs into the conversation; Codex transcribed them into §5 and compared their stated constraints with the answers. | No project files directly |
| Claude | Sonnet 5.5, Medium | Was asked for wording help on a reflection draft. It declined to understate AI contributions and offered an alternative that retained the known facts. That text was not inserted into §10; the student's own reflection remains pending. | No project files directly |

**Student participation and review status:** The student provided the fresh-chat results and captured the available and fallback UI states. Codex copied those screenshots into `evidence/`. The student still needs to review the code, report and declaration personally, write §10 in their own words, and confirm they can explain the implementation before submission.

**No API key, token or provider call is anywhere in `app/src/`:** yes.

**The Task 6 review was read-only and made no file changes:** yes; a separate read-only review agent was used.

**Findings in §7.3 were checked before two were fixed:** yes; the report records the verification methods and regression cases.

**Additional AI use for this lab:** The prompt-comparison responses and the Claude wording consultation are disclosed above. The generated reflection drafts remain comments in the worksheet, not submitted reflection text.

**Terminal output in the report:** Test and checker summaries were taken from actual command runs. The implementation response in §4.1 is explicitly marked as a retrospective summary, not a verbatim transcript.

**Student review still required:** The student must review the TypeScript changes, complete the personal reflection, and verify the claims they will submit.

Signed: Arsen Shakirov  
Date: 29 November 2026
