# AI Usage Disclosure — SIS #05

Required by the course academic policy (Generative AI use level D — AI-integrated). I used Codex desktop chat on 2026-11-30; the exact model was not displayed.

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| Codex desktop chat | not displayed | Risk review, pattern evaluation and risk triage | No files changed during the review; the assistant had repository tools available, so write access was not technically disabled. |
| Codex desktop chat | not displayed | Drafted project code, tests, AGENTS.md, report, disclosure and submission metadata; implemented two mitigations | Files under `sis-05/` except the provided checker and validator. |

**The risk review was read-only in practice, but this interface did not disable the assistant's file tools. `git status --short` was the same immediately before and after; no files changed during the review.**

**Every finding in report.md §5.2 was labelled after the assistant inspected the relevant file or command output:** yes; the report records evidence and the unsupported claim.

**Every change to `project/` was reviewed as a diff before it was committed:** yes; the assistant inspected both mitigation diffs and corrected test placement before committing R1. The student still needs to review these diffs personally.

**`AGENTS.md`: the assistant loaded it by itself / I pasted it / I did not use it with an assistant:** I provided its requirements in the task context; the assistant created it during this work.

**The weaknesses, labels, scores and release decision were AI-drafted and need student review; the reflection is still unwritten and must be supplied by the student.**

**Every output in report.md was pasted from a real run, unedited:** yes; command output blocks are from the local runs.

**No real credentials, confidential data or personal data are anywhere in `sis-05/`:** no credentials or confidential data are included; course-required student name and ID are present in `submission.yml`.

**Anything I accepted from the AI without fully understanding it:** none claimed. I need to inspect and understand every committed diff before submission.

Signed: Arsen Shakirov
Date: 2026-11-30
