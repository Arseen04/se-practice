# AI Usage Disclosure — Week 11

I worked through the lab by defining the feature I wanted, running the three system-instruction comparisons in fresh chats, sharing their outputs, starting the app locally, and capturing the available and fallback screenshots. I used Codex for the AI-assisted coding and review parts required by the assignment. Codex generated the initial feature implementation and tests, ran the read-only review, checked its findings, and made two fixes. I looked over the prompt responses and UI evidence and provided them for the report. I am responsible for the final work and for explaining it.

| Tool | Exact model / plan | My use of it | Files it touched |
| --- | --- | --- | --- |
| Codex desktop | GPT-6 (version not displayed) | It generated the initial reason-code helper, explanation contract, mock adapter, timeout/fallback/output checks, UI controls, and feature tests. It also helped draft the report and declaration. The deck build prompt is recorded retrospectively; I did not send it as a separate prompt before editing. | `app/src/booking.ts`, `app/src/explain.ts`, `app/src/App.tsx`, `app/src/explain.test.ts`, `lab-report.md`, `AI_USAGE.md`, `submission.yml` |
| Codex read-only review agent | GPT-6 (version not displayed) | I used the read-only review required by the lab. It inspected the diff, README, criteria and tests, and returned three findings without editing files. I checked the findings and used Codex to make the two selected fixes. | none (review agent); fixes touched `app/src/App.tsx`, `app/src/explain.ts`, and `app/src/explain.test.ts` |
| Fresh-chat assistants for prompt comparison | Tool/model not provided | I sent the same overlap example with instructions A–C in separate chats and provided the resulting answers for the report. | No project files directly |
| Claude | Sonnet 5.5, Medium | I asked for wording help on a reflection draft. Claude advised keeping the AI contribution accurate and offered alternate wording. I did not use that text as my §10 reflection. | No project files directly |

**My work on the deliverable:** I supplied the task constraints and prompt-comparison results, ran the app locally, and captured the two UI states. Codex incorporated them into the report and submission files and handled the implementation, automated verification, review and repair steps listed above.

**API keys or provider calls in `app/src/`:** none.

**Read-only review:** the separate review agent could not edit files and reported no edits.

**Review findings:** §7.3 records the verification and labels. The report identifies V1 and V3 as the two repaired findings.

**Test and checker evidence:** terminal summaries in the report came from actual runs. The implementation response in §4.1 is a retrospective summary, not a verbatim transcript.

**My final responsibility:** I am accountable for the submitted code and claims, and for being able to explain the implementation. The §10 reflection is mine to write in my own words.

Signed: Arsen Shakirov  
Date: 29 November 2026
