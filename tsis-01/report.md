# TSIS #01 — Report: Vibe-Coded Personal Website

**Name:** A.S. (public initials; official report name not confirmed)
**Group:** Not provided yet
**Date:** 2026-12-11

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Vibe-coding platform and plan (`free` and its name) | Codex desktop assistant; no paid token purchase requested; account plan not verified |
| Assistant (tool) | Codex desktop assistant |
| Exact model (with its version, or `not displayed`) | GPT-6 (session model label) |
| Stack (HTML/CSS/JS, PHP, React…, and any CSS framework) | Planned: static HTML, CSS and JavaScript |
| Languages of the site (Kazakh, Russian, English; a mother tongue in place of one: say which) | Kazakh, Russian, English |
| Hosting (InfinityFree, the subdomain) | Pending; account and subdomain not created |

---

## 2. Task 1 — requirements baseline and Agile plan

### 2.1 Baseline

| | |
| --- | --- |
| Target audience | KBTU classmates, instructors and visitors interested in a small student portfolio. |
| User goals | Understand the owner’s interests and learning work, browse in a preferred language, and reach a public professional profile. |
| Scope | A single-page, responsive, three-language personal portfolio with truthful, owner-approved content and a safe external contact route. |
| Constraints | No paid services; free InfinityFree subdomain over HTTPS; no student ID, phone, address, grades or documents; no third-party content without permission; distinct design; static-hosting compatibility. |
| Risks | Oversharing, fabricated claims, translation errors, inaccessible controls, broken external links, unavailable hosting or SSL. |
| Exclusions | Authentication, analytics, backend/contact form, private content, third-party photographs, credentials, and unsupported biography details. |

### 2.2 Requirements

At least 8 functional requirements:

| ID | Functional requirement |
| --- | --- |
| FR-01 | The site presents an owner-approved introduction. |
| FR-02 | Visitors can navigate to profile, work, and contact sections. |
| FR-03 | Visitors can switch among Kazakh, Russian, and English. |
| FR-04 | Language switching retains the current section. |
| FR-05 | The site presents owner-confirmed interests or learning work without invented claims. |
| FR-06 | Visitors can open the owner’s chosen public contact/profile link. |
| FR-07 | The site displays a short privacy statement. |
| FR-08 | The site provides useful navigation and content on desktop and mobile. |

At least 6 non-functional requirements. **Quality:** responsiveness, usability, accessibility,
privacy, security, performance, maintainability: all seven covered between them.

| ID | Quality | Non-functional requirement (measurable) |
| --- | --- | --- |
| NFR-01 | Responsiveness | At 320–1440 CSS px, content remains readable, controls usable, and no horizontal page overflow occurs. |
| NFR-02 | Usability | Main sections are reachable from visible navigation and language labels use recognizable language names. |
| NFR-03 | Accessibility | Semantic landmarks, keyboard-operable links/buttons, visible focus, adequate text alternatives and declared document language are provided. |
| NFR-04 | Privacy and security | No prohibited personal data, tracking, authentication, secrets, or unvalidated user input is included. |
| NFR-05 | Performance | The static site uses no required third-party runtime and avoids large media assets. |
| NFR-06 | Maintainability | Translated content is separated from layout and the site documents run/deploy steps and acceptance criteria. |

### 2.3 User stories and acceptance criteria

At least 6 stories:

| ID | As a … I want … so that … |
| --- | --- |
| US-01 | As a visitor, I want a concise introduction so that I can understand the owner’s public learning focus. |
| US-02 | As a visitor, I want section navigation so that I can find information quickly. |
| US-03 | As a Kazakh/Russian/English reader, I want to change language so that I can read comfortably. |
| US-04 | As a visitor, I want language switching to keep my current section so that I do not lose my place. |
| US-05 | As a visitor, I want to view learning work so that I can see a concrete example. |
| US-06 | As a visitor, I want a safe contact route and privacy note so that I can connect without seeing sensitive details. |

At least one criterion per story, in Given / When / Then:

| ID | Story | Given | When | Then |
| --- | --- | --- | --- | --- |
| AC-01 | US-01 | The home section is loaded | I open the site | A short introduction and its declared language are visible. |
| AC-02 | US-02 | The page is loaded | I activate a section link | The matching section becomes the navigation target. |
| AC-03 | US-03 | Any section is open | I choose another language | All essential labels and content appear in that language. |
| AC-04 | US-04 | I am at a named section | I switch language | The same section remains the target. |
| AC-05 | US-05 | The work section is open | I inspect its example | The description is present and makes no unsupported claims. |
| AC-06 | US-06 | The contact section is open | I inspect contact and privacy controls | Only the owner-approved public contact route is shown with a privacy note. |

### 2.4 Backlog

**Priority:** `must`, `should` or `could`. **Iteration:** 1, 2, … (at least two).

| Item | Stories / requirements | Priority | Iteration | Status |
| --- | --- | --- | --- | --- |
| Requirements and privacy baseline | FR-01–FR-08, NFR-01–NFR-06 | must | 1 | drafted |
| Original design and responsive wireframes | US-01–US-06 | must | 1 | planned |
| Build, local review and deployment | AC-01–AC-06 | must | 2 | pending facts and hosting |

### 2.5 Checkpoints

The commit you pushed for each checkpoint, and what changed since the previous one. *Questions asked*
is optional: a question you asked me, and the answer, if any.

| Checkpoint | Date | Commit | Questions asked | What changed |
| --- | --- | --- | --- | --- |
| CP1 Requirements | 2026-12-11 | 1d2af93 | None | Scope, functional/non-functional requirements, stories, backlog, content classes and risks. |
| CP2 Design | 2026-12-11 | 12c59a2 | None | Sitemap, desktop and mobile wireframes, editable sequence/class diagrams, architecture and trade-offs. |
| CP3 Prototype | 2026-12-11 | a52a8e3 | None | First static AI output preserved with the prompt and hashes; owner-approved initials and KBTU status only. |
| CP4 Quality | 2026-12-11 | pending | Review requested on requirements, security, accessibility and maintainability. | Local review fixes and source/browser checks recorded; no classmate test or language-owner review. |
| CP5 Launch | pending | pending | Account signup handoff remains at password entry. | Not reached: no account, public deployment, release tag, deployed checks or reflection. |

---

## 3. Task 2 — content, privacy and ethics

### 3.1 Content inventory

Every page section, photograph, icon, certificate or external item. **kk / ru / en:** `yes` when that
language version exists (`n/a` for an image without text).

| Item | kk | ru | en | Source and owner | Licence or permission |
| --- | --- | --- | --- | --- | --- |
| Initials A.S. and KBTU student status | yes | yes | yes | Owner-confirmed facts; translation drafted by assistant | Owner permission for these facts; translation review pending |
| About and learning-project description | yes | yes | yes | Assistant drafted for owner; owner review pending | Original copy; no external licence |
| Navigation, section labels and privacy note | yes | yes | yes | Assistant drafted for owner | Original copy; no external licence |
| CSS abstract geometry | n/a | n/a | n/a | Assistant-created for site owner | Original CSS; no external image or font |
| GitHub profile link | n/a | n/a | n/a | Owner-approved public contact | GitHub public profile; link opened with `noopener noreferrer` |

### 3.2 Personal details

**Decision:** `public`, `private` (behind real authentication) or `omitted`. At least one `omitted`.

| Detail | Decision | Why |
| --- | --- | --- |
| Full name | omitted | Owner approved initials only; no full name appears. |
| Initials A.S. | public | Owner selected initials for this site. |
| KBTU student status | public | Owner confirmed this status for publication. |
| Portfolio source and design | public | This assignment is intended to publish the source. |
| Student ID, home address, phone, grades, documents | omitted | High sensitivity and outside scope. |
| GitHub profile | public | Owner approved the profile as the site’s contact method. |
| Other people’s names, images or information | omitted | No permission obtained; none included. |

### 3.3 Privacy and ethical risks

| Risk | What could go wrong on my site | What I did about it |
| --- | --- | --- |
| Oversharing | Identifying or contact details may be exposed. | Keep sensitive details out; inspect generated copy and all files before release. |
| Copyright | A copied layout, image or font could violate rights and course originality policy. | Create an original layout and use no external image/font assets unless licensed and recorded. |
| False claims | AI could invent study history, awards or projects. | Publish only claims supplied or confirmed by the owner; omit unknown details. |
| Bias in generated text | Generated biography may stereotype or overstate identity and ability. | Review translations and remove assumptions not grounded in owner-provided facts. |
| Account security | Hosting or repository credentials could leak. | Keep credentials out of source and evidence; enable account protections; no secrets committed. |

### 3.4 Contact method

The owner approved the public GitHub profile as the contact method. The site links to that account in a new tab with `noopener noreferrer`. No email, phone, or visitor form is collected, so no additional contact data is exposed.

---

## 4. Task 3 — software design and UML

### 4.1 Sitemap and wireframes

```text
Home
  → About: A.S. and confirmed KBTU status
  → Work: this small trilingual web project
  → Contact: owner-approved GitHub profile and privacy note
Header: section navigation, kk/ru/en switch
Footer: return to home
```

| Wireframe | File in `design/` |
| --- | --- |
| Desktop | `design/wireframe-desktop.puml` (PlantUML Salt source) |
| Mobile | `design/wireframe-mobile.puml` (PlantUML Salt source) |

### 4.2 Diagrams

| Diagram | Kind | File in `design/` |
| --- | --- | --- |
| Behaviour | sequence | `design/sequence.mmd` |
| Structure | class | `design/components.mmd` |

### 4.3 Architecture

| | |
| --- | --- |
| Page or component structure | One static document with semantic header, main and footer; introduction, about, work and contact sections; content dictionary separated into a JavaScript module. |
| Navigation | Header anchors target section IDs; URL fragments preserve position. A skip link goes to main content. |
| Language switching | Buttons update the text dictionary, document `lang`, title/description and aria labels while keeping the current hash. Preference is stored in localStorage with a guarded fallback. |
| Storage | No server or personal-data storage. Browser localStorage is used only for the visitor language preference; content remains in static source files. |

### 4.4 Design decisions

At least two.

| # | Decision | Alternative considered | Trade-off |
| --- | --- | --- | --- |
| 1 | Use semantic HTML and plain CSS instead of a component framework. | A framework/template | Smaller static release and no external runtime; hand-written styles require care for responsive and accessible states. |
| 2 | Keep one HTML page with content dictionaries for three languages. | Three separate translated pages | Easier consistency and hash-preserving switching; client-side JS is required for translation. |

### 4.5 Reused components

A template, a CSS framework, an icon set, a font, a library. Write `none` in the first cell if there
is none.

| Component | Where it is used | Licence |
| --- | --- | --- |
| GitHub profile link | Contact section of `site/index.html` | Owner-approved public profile link; no third-party code or media reused |

---

## 5. Task 4 — vibe-coded implementation

### 5.1 The first version

**First usable output, committed unchanged:** `a52a8e3` (the first usable source was committed unchanged before later review fixes; file SHA-256 at that commit: `index.html` 9d2e6aca7738cef9b2f8bef452489f4167709eb2a62e5b754a9d48a0ea559746; `styles.css` 896f07909ad1352041bb36e455e05c6872fdca1df449373a3c472fc5568669b0; `content.js` 77ca67a697517503fdbdde55fd1fb8ee2eed76b08981b211f692644f8a34ad8e; `app.js` f4f6bac00a36592039f143c9a8c5e077b3b401f2dac14a2b26ed7a85c1477f1d).

A separate vibe-coding platform prompt was not used. The source was generated in this Codex conversation from the user’s request and the attached handout/README. The following is a **reconstructed summary, not a verbatim prompt**, so the course requirement for an exact initial prompt remains unmet:

```text
Create a static, trilingual, responsive personal learning portfolio from the TSIS brief. Use semantic HTML, CSS and vanilla JavaScript; keep translations in a content module, preserve section navigation when switching language, and exclude unapproved personal details.
```

### 5.2 Clean-up of the generated code

What you looked for, and what you found and removed. `none found` is a result when you say how you
looked.

| Looked for | What I found and removed |
| --- | --- |
| Unused code | Reviewed the first-output source files; no unused package or runtime code was found. The only packages are none; the final static site needs no install step. |
| Placeholder text | Checked HTML and dictionaries for sample filler; no Lorem ipsum or named demo profile remains. |
| Fabricated claims | Inspected copy and assets for unsupported claims. No awards or third-party facts are claimed. A fallback contact sentence was reconciled with the approved GitHub link after the owner selected it. Translation review remains pending. |
| Exposed secrets | Searched the site source for credentials and key-like patterns; none found. |
| Unnecessary packages | No packages or external libraries are used. |

---

## 6. Task 5 — the three-language experience

### 6.1 Essential elements in every language

### 6.1 Essential elements in every language

| Element | Kind | Kazakh | Russian | English |
| --- | --- | --- | --- | --- |
| About navigation | navigation | Өзім туралы | Обо мне | About |
| Work navigation | navigation | Жұмыстар | Работы | Work |
| Mobile menu | button | Мәзір | Меню | Menu |
| Work call to action | button | Жұмыстарды көру | Посмотреть работы | See what I’m making |
| Unsupported-language fallback | validation | Бұл тіл қолжетімсіз. Ағылшын тілі таңдалды. | Этот язык недоступен. Выбран английский. | This language is unavailable. English is selected. |
| Page title metadata | metadata | A.S. — үйреніп, бөлісіп жүрмін | A.S. — учусь и делюсь процессом | A.S. — learning in public |
| Hero content | content | Қызығушылықты көрсетейік. | Любопытство, на виду. | Curiosity, made visible. |
| KBTU status | content | Мен KBTU студентімін. | Я учусь в KBTU. | I’m a KBTU student. |
| Privacy note | content | Сайт браузерде тек таңдалған тілді сақтайды. | Сайт хранит в браузере только выбранный язык. | This site stores only your language preference in your browser. |

### 6.2 Review and encoding

| | |
| --- | --- |
| How I reviewed the translations (and which tools assisted) | Drafted by GPT-6; not yet reviewed by the owner. Owner review remains a launch blocker. |
| How the switch keeps the visitor on the same page | JavaScript updates text/metadata and keeps the current URL fragment; verified locally in Chrome at `#contact` while switching to Russian. |
| `lang` attribute per language | `kk`, `ru`, `en`; the script updates the root `lang` value on selection. |
| UTF-8 and Kazakh letters checked on the deployed site | UTF-8 source and Kazakh Cyrillic rendered locally; deployed check pending because no hosting URL exists. |

---

## 7. Task 6 — testing, security and quality

### 7.1 Traceability

Every acceptance criterion from §2.3. Results reflect local source/browser checks; public deployment and a classmate test remain pending.

| Criterion | Requirement(s) | Test(s) | Result |
| --- | --- | --- | --- |
| AC-01 | FR-01, NFR-03 | T-14, T-16 | PASS |
| AC-02 | FR-02 | T-01 | PASS |
| AC-03 | FR-03, FR-08 | T-02, T-10 | PASS |
| AC-04 | FR-04 | T-02 | PASS |
| AC-05 | FR-05 | T-16 | PASS |
| AC-06 | FR-06, FR-07 | T-04, T-17 | PASS |

### 7.2 Executed tests

| ID | Category | Steps | Expected | Observed | Result | Environment |
| --- | --- | --- | --- | --- | --- | --- |
| T-01 | navigation | Open the local page; activate the mobile menu and About link. | About section is reached and menu closes. | `#about`; `aria-expanded=false`; menu hidden. | PASS | Chrome, local HTTP, 320px |
| T-02 | language switching | At `#contact`, switch to Russian; repeat in other languages. | Text, metadata and `lang` change; current section remains. | Russian text/title and `lang=ru`; `#contact` retained. | PASS | Chrome, local HTTP |
| T-03 | responsive layout | Check document width at 320, 390 and 1280px in kk/ru/en. | `scrollWidth` equals viewport width. | All nine combinations had no horizontal overflow after fixing translated headings. | PASS | Chrome, viewport override |
| T-04 | links | Inspect internal targets and approved external contact link. | All fragment targets exist; GitHub link is safe. | 8 fragment targets exist; approved link uses `noopener noreferrer`. | PASS | Python source check |
| T-05 | forms | Check for form, input, textarea or select controls. | None; contact uses approved profile link. | No data-entry controls exist. | PASS | Python source check |
| T-06 | accessibility | Check landmarks, skip link, focus, reduced motion and image alternatives. | Required source features exist; decorative art is hidden. | Landmarks, skip link, focus and reduced-motion rules found; no images used. | PASS | Python source check; no axe run |
| T-07 | browser compatibility | Parse scripts and load site in a browser. | No syntax/runtime errors in available browser. | `node --check` passes; Chrome console had no errors. | PASS | Node 24; Chrome |
| T-08 | error handling | Open unsupported language query and malformed URL fragment. | English fallback/message and safe home fallback. | Fallback message rendered; malformed fragment became `#home`; no console errors. | PASS | Chrome, local HTTP |
| T-09 | deployed-site | Request the public HTTPS site. | Public InfinityFree URL responds. | No account/subdomain/URL is configured yet. | FAIL | Not deployed |
| T-10 | language switching | Compare dictionary keys across kk/ru/en. | Identical essential key sets. | 42 keys in each dictionary; all match. | PASS | `python3 tests/test_site.py` |
| T-11 | accessibility | Inspect all image elements and decorative geometry. | Every image has alt; CSS-only art is decorative. | Zero image elements; CSS art is `aria-hidden`. | PASS | Python/HTML source check |
| T-12 | performance | Inspect required runtime assets. | No remote scripts, fonts or images required. | All assets local; no remote runtime dependency found. | PASS | Python source check |
| T-13 | privacy | Scan site for student-ID and Kazakhstan-phone patterns. | No prohibited identifier/contact data. | No matching pattern found in site files. | PASS | Python source check |
| T-14 | metadata | Switch language and inspect title/description/`lang`; inspect UTF-8. | Correct localized metadata and language declaration. | Browser changed title and `lang`; HTML declares UTF-8. | PASS | Chrome; source check |
| T-15 | error handling | Load styles, content, app and favicon assets. | Every referenced local asset responds. | HTML, CSS, JS and SVG favicon loaded; no browser errors. | PASS | Chrome, local HTTP |
| T-16 | navigation | Inspect the work section in each locale. | Learning project description exists in all languages. | `projectText` exists in kk/ru/en dictionaries and rendered in the browser. | PASS | Python source check; Chrome |
| T-17 | links | Inspect contact destination and new-tab security attributes. | Owner-approved GitHub profile, protected new tab. | Correct URL with `target=_blank`, `noopener noreferrer`. | PASS | Python source check |

### 7.3 Automated checks

| Tool | What it checked | Result |
| --- | --- | --- |
| `python3 tests/test_site.py` | 17 source-level checks across all nine required categories | 16 PASS, 1 FAIL: public deployment unavailable. Raw output follows. |
| Node.js `node --check` | JavaScript syntax in app.js and content.js | Both parsed successfully; no syntax errors. |
| Chrome DevTools console | Runtime and asset errors in the local preview | No console errors after the favicon and language fixes. |
| Lighthouse, W3C validator, axe | Performance, markup and accessibility checks | Not run; no public deployment or those tools available in this session. No score/conformance claim. |

```text
PASS | navigation | Section anchors resolve | 8 fragment links; all targets exist
PASS | language switching | Language controls and hash retention exist | kk/ru/en controls, current fragment retention, and html lang update found
PASS | responsive layout | Mobile and tablet breakpoints exist | 600px and 800px media queries found; source-level check only
PASS | links | Internal links resolve and approved external link is protected | internal links resolve; 1 owner-approved GitHub link(s), rel protected
PASS | forms | No form or user-input controls are exposed | no form/input controls by design; contact uses an owner-approved public profile
PASS | accessibility | Landmarks, skip link, focus, reduced motion, alt review | landmarks/skip/focus/reduced-motion present; 0 images missing alt (zero images expected)
PASS | browser compatibility | JavaScript parses in Node | node --check app.js and content.js: no syntax errors
PASS | error handling | Storage and invalid-language fallbacks are guarded | localStorage try/catch, unavailable-language message, and safe malformed-fragment handling found
FAIL | deployed-site | Public HTTPS deployment responds | FAIL: no InfinityFree account, subdomain, or public URL exists yet
PASS | language switching | All locale dictionaries contain the same keys | locale keys: en=42, ru=42, kk=42
PASS | accessibility | Every document image has an alt attribute | no img elements are used; CSS shapes are decorative
PASS | performance | No remote scripts, styles, fonts, or images | all runtime assets are local; no remote font/image/script URL found
PASS | privacy | No student ID or Kazakhstan phone pattern in site source | no matching student-ID or phone pattern found
PASS | metadata | UTF-8, language declaration and metadata updates exist | UTF-8 and en default in HTML; title, description, and lang updated by app.js
PASS | links | Stylesheet and script references resolve | styles.css, content.js, app.js, and favicon.svg exist
PASS | navigation | Learning project description exists in every locale | projectText entry is present in all three dictionaries
PASS | links | Approved contact opens safely | GitHub profile URL is owner-approved and uses target=_blank with noopener noreferrer
SUMMARY: 16 PASS, 1 FAIL, 17 total
```

### 7.4 Manual user test

With at least one other person. Their role, not their name.

| Tester (role) | What they tried | What they found | What I corrected |
| --- | --- | --- | --- |
| | | | |

No other person participated in this session. A classmate must complete this test before manual user testing can be claimed.

### 7.5 Security and dependability

| Area | Status | Evidence |
| --- | --- | --- |
| HTTPS | Pending | No hosted URL yet; do not claim HTTPS verification. |
| Input validation | Limited | No form or visitor input exists; invalid language query falls back safely. |
| Secret handling | PASS | No credentials are in source; local source scan and course checker will be run. |
| Authentication (`none`, or the threat model) | none | Public portfolio has no private content or login. |
| Graceful failure | PASS locally | Unsupported language and malformed fragment fall back; storage exceptions are caught. |
| Backup of source files | PASS | Source, design and tests are tracked in the Git branch. |

---

## 8. Task 7 — AI workflow and agentic review

### 8.1 Context engineering

What the assistant received, instead of a vague prompt.

| Context | How I gave it |
| --- | --- |
| Requirements | The ZIP README and handout were extracted into `tsis-01/README.md`; FR/NFR, stories and AC are in §2. |
| Repository map | Main-based branch `tsis-01`; static site under `site/`, UML and wireframes under `design/`, checks under `tests/`. |
| Constraints | Owner approved initials A.S., KBTU student status and public GitHub contact; no student ID, address, phone, grades, credentials, third-party assets, paid host or paid tokens. |
| Relevant files | `site/index.html`, `content.js`, `app.js`, `styles.css`, `README.md`, `AGENTS.md`; report sections 2–7. |

### 8.2 The agentic review

The exact review prompt sent to the reviewing agent:

```text
Perform the assignment-required agentic code review of `/private/tmp/tsis01-worktree/tsis-01/site/` against requirements FR-01–FR-08, AC-01–AC-06, privacy/security, accessibility, and maintainability. Read `site/README.md`, `site/AGENTS.md`, and `report.md` sections 2–6. Review only; do not edit files. Return a concise but complete review prompt (the one you received may be summarized? please give exact task text), findings with severity and file/line evidence, any false positives, and at least five concrete suggestions suitable for accepted/corrected/rejected decisions. Explicitly note limits: no public URL and no user test. Preserve truthful claims; do not invent tests or findings.
```

### 8.3 Suggestions and decisions

At least 3 `accepted`, 1 `corrected` (accepted after you fixed it) and 1 `rejected`.

| # | Suggestion | Decision | Reason | Evidence |
| --- | --- | --- | --- | --- |
| 1 | Translate the decorative “NOTES FROM HERE” label. | accepted | It was visible English on kk/ru pages. | `site/index.html` now binds `artFootNote`; `site/content.js` has 42 keys per locale. |
| 2 | Use safe ID lookup and guard malformed URL fragments. | accepted | `querySelector(location.hash)` could throw on a malformed fragment. | `site/app.js` now uses `getElementById` and catches `decodeURIComponent`; Chrome fallback reached `#home`. |
| 3 | Add a small original favicon. | accepted | The local preview requested a missing favicon and received 404. | `site/favicon.svg` linked from the head; final local asset load had no console errors. |
| 4 | Fix long translated headings that overflow narrow screens. | corrected | Reviewer identified the problem; I added language-specific type sizes and checked 320/390/1280px in all three languages. | `site/styles.css`; nine viewport/language combinations had matching scroll and viewport widths. |
| 5 | Add a backend contact form. | rejected | The owner approved a public GitHub contact link; collecting visitor messages adds a backend and data handling not needed for this site. | `site/index.html` links to the approved profile; the site contains no form/input controls. |

---

## 9. Task 8 — deployment and launch

### 9.1 Launch record

| | |
| --- | --- |
| Public URL (https://…) | Not launched; account signup is awaiting owner completion of password and Terms steps. |
| Final commit | Pending CP5. |
| Release tag | Pending; `tsis-01-release` will be created only after hosted checks. |
| Launch date | Not launched. |
| Hosting limitations | No InfinityFree account or subdomain has been created. |
| Known limitations | Public deployment and deployed checks, classmate test, owner translation review and reflection are pending. |

### 9.2 Checks on the deployed site

**Result:** `PASS` or `FAIL`, on the public URL.

| Check | Result | Note |
| --- | --- | --- |
| Every language | FAIL | No public URL yet; local kk/ru/en switching was observed. |
| Every navigation path | FAIL | No public deployment; local anchor paths were checked. |
| Every asset (images, fonts, styles) | FAIL | No public deployment; local assets loaded successfully. |
| Every form | FAIL | No public deployment; no form exists by design. |
| Mobile layout | FAIL | No public deployment; local viewport checks passed at 320/390px. |

### 9.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| E1 | No deployed desktop or mobile screenshot exists. |
| E2 | No deployed language screenshots exist. |
| A1 | Six complete verbatim phase exchanges have not been captured; no exchanges are invented. |
| L1 | The account plan/free token status is not verified. |
| L4 | CP5 has not happened; there is no final checkpoint commit. |
| L11 | No other person participated in the required user test. |
| L14 | No public HTTPS URL or final release commit exists. |
| L15 | The reflection must be written by the student after launch, without assistant authorship. |

---

## 10. Reflection

<!-- 400-600 words, in your own words, without the assistant: what changed from the first prompt to
     launch, what you verified, the remaining limitations, and the next improvement.
     Worthless: "Vibe coding was fun and the AI built my website quickly."
     Worth everything: "The first output had one HTML file per language, three copies of every
     section; T-04 failed when I changed my major in one of them. Moving the texts into
     lang/kk.json, ru.json and en.json made ..." -->

<!-- Write your reflection below this line -->
The owner must write the 400–600-word reflection in their own words after deployment, translation review and classmate testing. I have left this section unwritten, as the brief requires a student-authored reflection.
