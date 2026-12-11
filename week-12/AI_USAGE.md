# AI Usage Disclosure — Week 12

Required by the course academic policy (Generative AI use level **D — AI-integrated**). The student remains responsible for the accuracy and integrity of the submission.

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| Codex | model not displayed in the interface | Existing code-based checker implementation; current review and updates to the report, declaration, and low-code README | `app/index.html`, `app/styles.css`, `app/src/validation.js`, `app/src/availability.js`, `app/src/main.js`, `app/package.json`, `lab-report.md`, `submission.yml`, `AI_USAGE.md`, `lowcode/README.md` |
| Codex in the Appsmith editor | model not displayed; Appsmith free workspace | Authored the Appsmith Custom Widget HTML/CSS/JavaScript, ran its in-preview T1–T8 runner, and exported the app | `lowcode/appsmith-export.json` |
| Appsmith built-in AI | not used | none | none |
| Codex | model not displayed in the interface | Answered the deck comparison prompt using the contract and observed code/Appsmith results; answer is in §9.2 | none — chat response |

**Every file changed by AI for Task 3 was reviewed before acceptance:** no. The code source paths were inspected during this task, but the browser UI could not be launched locally.

**The contract and T1–T8 expected results were committed before either build:** yes.

**No booking rule was changed to make one build pass:** yes.

**No simulated, mocked, or hand-typed result is counted as a PASS in §6:** yes.

**Only my own builds and my own account were tested in §8:** yes.

**Every claim in §9.3 was labeled after checking it:** yes.

**Another assistant was used:** no.

**Every terminal output in the report is pasted unedited:** no. The direct Node.js output is recorded as a short summary; the Appsmith pass states were observed in its preview.

**AI changes not fully reviewed:** The code page's responsive behavior has not been visually checked in a browser. The Appsmith Custom Widget source uses React/ReactDOM from esm.sh; its SCA and portability outside Appsmith have not been established.

Signed: Arsen Shakirov  
Date: 2026-12-11
