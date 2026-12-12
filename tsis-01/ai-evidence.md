# TSIS #01 — AI Evidence

The work used Codex desktop (session model label GPT-6). The six-phase requirement calls for exact prompts and complete responses. I will not fabricate transcripts. The initial source instruction was summarized, not captured verbatim as a separate tool prompt.

## Captured exchange status

| Phase | Actual record | Status |
| --- | --- | --- |
| Planning | Requirements and backlog were drafted into report.md §2 from the brief. | Separate exact prompt/complete response was not captured. |
| Implementation | Static source was generated and committed at CP3; report.md §5.1 preserves hashes and explains that the prompt text is reconstructed. | Exact prompt transcript missing. |
| Testing | `python3 tests/test_site.py` output is transcribed in report.md §7.3; test rows are in §7.2. | Observed output recorded; no separate assistant transcript. |
| Debugging | Browser inspection found mobile overflow; report.md §8.3 records the issue, correction, and viewport results. | Separate exact prompt/complete response was not captured. |
| Refactoring | Review-driven source changes are documented in report.md §8.3. | Separate exact prompt/complete response was not captured. |
| Review | Separate review agent's exact request and findings are in report.md §8.2–§8.3. | Review result recorded there; not reproduced here as a full verbatim exchange. |

**Honesty note:** The checker requirement A1 is not met until the student supplies or captures six actual verbatim prompt/response exchanges covering all phases.

## Exchange 1

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | review |
| Tool and model | Codex desktop, separate review agent; GPT-6 session label |
| Date | 2026-12-11 |
| Context given (files, requirements, constraints) | Site source, site README and AGENTS instructions; report requirements and boundaries; no public URL and no user test. |

### Prompt

```text
Perform the assignment-required agentic code review of `/private/tmp/tsis01-worktree/tsis-01/site/` against requirements FR-01–FR-08, AC-01–AC-06, privacy/security, accessibility, and maintainability. Read `site/README.md`, `site/AGENTS.md`, and `report.md` sections 2–6. Review only; do not edit files. Return a concise but complete review prompt (the one you received may be summarized? please give exact task text), findings with severity and file/line evidence, any false positives, and at least five concrete suggestions suitable for accepted/corrected/rejected decisions. Explicitly note limits: no public URL and no user test. Preserve truthful claims; do not invent tests or findings.
```

### Response

```text
## Review

**Prompt used:** “Perform the assignment-required agentic code review of `/private/tmp/tsis01-worktree/tsis-01/site/` against requirements FR-01–FR-08, AC-01–AC-06, privacy/security, accessibility, and maintainability. Read `site/README.md`, `site/AGENTS.md`, and `report.md` sections 2–6. Review only; do not edit files. Return a concise but complete review prompt (the one you received may be summarized? please give exact task text), findings with severity and file/line evidence, any false positives, and at least five concrete suggestions suitable for accepted/corrected/rejected decisions. Explicitly note limits: no public URL and no user test. Preserve truthful claims; do not invent tests or findings.”

### Findings

- **Medium — one visible string is not translated.** `index.html` hardcodes “NOTES FROM HERE” outside the translation dictionary, so Russian and Kazakh pages retain English text. Move it into `content.js` and bind it with `data-i18n`.
- **Low — malformed URL fragments can throw.** `app.js` passes `location.hash` to `querySelector`. An invalid CSS selector in a user-edited fragment can raise `SyntaxError` before fallback. Resolve IDs with `getElementById` and handle malformed fragments.
- **Low — browser requests a missing favicon.** The page head has no icon link; the local server log showed `/favicon.ico` returning 404. Add a small original SVG favicon or otherwise handle that request.
- **Documentation mismatch.** In the reviewed report snapshot, §3.1 says no contact item is included while §3.4 says the GitHub profile is approved and the site links to it. Align the inventory with the current code. The code’s external link correctly uses `noopener noreferrer`.

### Review suggestions and decisions

1. **Accepted:** Translate “NOTES FROM HERE”; it is visible in every language.
2. **Accepted:** Make fragment lookup safe for malformed hashes; this improves graceful failure.
3. **Accepted:** Add a favicon to avoid the observed 404.
4. **Corrected:** Long Russian and Kazakh headings overflowed at narrow widths in the initial preview. Language-specific sizing is now present; the browser preview later showed no horizontal overflow for all three languages at 320px and 390px.
5. **Rejected:** A backend contact form is unnecessary. The owner approved the public GitHub link, and the static site intentionally collects no visitor data.

**False positives / limits:** The site has no images, so the missing-alt concern does not apply; CSS artwork is marked decorative. This review cannot verify a public deployment or a classmate’s user test: neither exists yet. The source-level test script does not replace the viewport checks; document the separate browser observations truthfully.
```

### My evaluation

The review found concrete issues that I reproduced in the local browser and source. I translated the decorative string, hardened hash parsing, added the favicon, and narrowed the long translated headings. I kept the public GitHub link because the owner approved it, and left deployment and classmate testing explicitly pending. The report inventory was updated to match that link.

---

Other phase transcripts were not captured as verbatim exchanges. The course-required total of six remains unmet; I will not construct retrospective prompts or responses and label them as exact.
