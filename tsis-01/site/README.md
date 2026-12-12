# Personal learning portfolio

A small website built for TSIS #01. It has one page in Kazakh, Russian and English, using only the approved public identity (initials A.S. and confirmed KBTU student status). The public page is static; an optional Google Apps Script receiver emails consented visitor names and GitHub profile URLs to the owner. The geometric artwork is made with CSS.

## Run locally

Open `index.html` directly in a browser, or serve this folder with any static HTTP server, for example:

```sh
python3 -m http.server 8000
```

Then visit `http://localhost:8000`. This preview is local only; it is not the public launch URL.

## Contact form setup

Follow [`../deploy/SETUP.md`](../deploy/SETUP.md) to deploy the Apps Script email receiver. Set `RECIPIENT_EMAIL` in Apps Script project properties and `CONTACT_ENDPOINT` in `app.js` to the deployed `/exec` URL. Until configured, the form displays a setup notice and blocks submission; it does not claim that entries were delivered. Never commit account credentials or the recipient address.

## Deploy

Upload the deployable assets in `site/` to the web root of a free InfinityFree subdomain after the owner has configured HTTPS. Do not upload workflow files such as `AGENTS.md` or `README.md`. Keep credentials outside this repository. The GitHub profile link was approved by the owner as a public contact method. Hosting deployment and public URL verification are still pending.

## Structure and conventions

- `index.html` provides semantic page structure and stable section IDs.
- `content.js` owns translated text and page metadata.
- `app.js` switches languages, keeps the current section, updates `lang` and stores only a language preference. The contact form only submits after a Google Apps Script endpoint is configured.
- `styles.css` owns all visual presentation and responsive behavior.
- Use semantic elements, visible keyboard focus, CSS-only decoration, no external assets, and no personal information unless the owner approves it.

## Acceptance criteria

- All essential copy and page metadata exist in `kk`, `ru`, and `en`.
- Language switching updates the document language and retains the current section.
- Navigation works by keyboard and touch; mobile menu state is announced.
- The page remains readable from 320px wide, supports reduced motion, and has no horizontal overflow.
- No prohibited personal data, tracking, credentials, or third-party media is included.
- Any new personal fact is confirmed by the site owner and any reused asset is recorded with its licence.
