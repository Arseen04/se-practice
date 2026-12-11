# Instructions for this site

## Scope

Maintain a static, single-page personal learning portfolio in Kazakh, Russian, and English. The site is for public learning notes and a minimal project showcase. Use only the approved public identity: initials A.S. and confirmed KBTU student status. The owner approved the public GitHub profile link in `index.html` as the site contact. Do not add a full name, another contact detail, biography, award, or project result unless approved. Do not add private identifiers, phone/address, grades, documents, analytics, credentials, or another person's data without permission.

## Commands

- Preview: `python3 -m http.server 8000` from `site/`, then open `http://localhost:8000`.
- Course checks: from `tsis-01/`, run `python tests/check_tsis.py` and `python tests/validate_submission.py`.
- No build step or package installation is required.

## Conventions

- Keep page structure in `index.html`, translations and metadata in `content.js`, behavior in `app.js`, and presentation in `styles.css`.
- Use semantic HTML, stable section IDs, keyboard-operable controls, visible focus, UTF-8, and the correct `lang` attribute.
- Keep the site dependency-free and static-host compatible. Decorative geometry belongs in CSS and must be hidden from assistive technology.
- Preserve the current fragment on language change. Store only the optional language preference, and keep the page usable if browser storage is unavailable.
- Record any external asset and its licence before using it. Never commit credentials or generated personal claims.

## Acceptance criteria

- FR-01–FR-08 and AC-01–AC-06 in `report.md` remain represented by the site and a documented observed test.
- All essential content, navigation, controls, and metadata are complete in `kk`, `ru`, and `en`.
- Desktop and mobile layouts work from 320px upward without horizontal overflow.
- Accessibility includes landmarks, a skip link, visible focus, accessible names/states, reduced-motion support, and meaningful language declarations.
- Privacy review finds no prohibited personal data or tracking. A public personal fact must be explicitly approved by the owner.
