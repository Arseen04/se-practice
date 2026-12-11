# AI Usage Disclosure — SIS #06

Generative AI was used at level D. The student remains responsible for verifying and approving the deliverable.

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| Codex desktop | Model not displayed | Initial code draft, implementation notes and report drafting | `sis-06/code/*`, `sis-06/report.md`, `sis-06/lowcode/README.md` |
| Codex desktop | Model not displayed | Read-only code review across correctness, security, maintainability, testing and failure handling | none during review; later fixes are separately committed |
| Codex desktop | Model not displayed | Low-code formula draft and disclosure/report material | `sis-06/lowcode/*`, `sis-06/report.md` |

**The low-code platform's built-in AI:** not used.

**The code review ran in read-only mode and the review itself modified no files:** yes. The repository's `sis-06/` tree was clean immediately before review; code changes followed only in separately reviewed fixes.

**Every finding in report.md §6.2 was labelled after I opened the file or ran the case myself:** yes.

**The eight test cases in report.md §5 were written before I built either version:** yes; commit `06153ae` freezes the contract and cases before implementation commit `425b9bc`.

**No simulated or mocked result is counted as PASS:** yes; low-code T7 is marked SIMULATED.

**I tested only my own application, on my own machine and my own free account:** yes.

**The acceptance criteria, findings, threat model, selection and release decision are student-authored judgements:** no; this is an AI-assisted draft for the student to review. The student supplied the reflection text in §10; Codex lightly edited its wording and inserted it at the student's request.

**Every result reported in report.md is from a real test or inspection and is represented without changing its outcome:** yes.

**No production credentials, payment details, student records or real app-user data are in the implementation:** yes. The required author metadata in `submission.yml` identifies the submitting student; all application data is fictional.

**Anything accepted without full understanding:** none known; the student should review the formula syntax and limits before submission.

Signed: Arsen Shakirov  
Date: 2026-12-11
