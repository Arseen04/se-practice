# TSIS #01 — Report: Vibe-Coded Personal Website

**Name:** Arseen (account author name; confirm preferred public name)
**Group:** Not provided yet
**Date:** 2026-12-11

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Vibe-coding platform and plan (`free` and its name) | Codex desktop, plan status not verified |
| Assistant (tool) | Codex desktop assistant |
| Exact model (with its version, or `not displayed`) | GPT-6 (session model label) |
| Stack (HTML/CSS/JS, PHP, React…, and any CSS framework) | Planned: static HTML, CSS and JavaScript |
| Languages of the site (Kazakh, Russian, English; a mother tongue in place of one: say which) | Kazakh, Russian, English |
| Hosting (InfinityFree, the subdomain) | Pending account/subdomain access |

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
| CP1 Requirements | 2026-12-11 | pending | None | Baseline, requirements, stories, backlog, content classification and risks drafted; owner confirmation remains required. |
| CP2 Design | CSS geometric motif | `site/styles.css` | Original CSS; no third-party assets. | |
| CP3 Prototype | 2026-12-11 | pending | None | First static AI output will be committed unchanged; owner review and first-output hash will be added after commit. |
| CP4 Quality | | | | |
| CP5 Launch | | | | |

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
| Direct contact method | n/a | n/a | n/a | No contact item included until owner selects one | No external item used |

### 3.2 Personal details

**Decision:** `public`, `private` (behind real authentication) or `omitted`. At least one `omitted`.

| Detail | Decision | Why |
| --- | --- | --- |
| Full name | omitted | Owner approved initials only; no full name appears. |
| Initials A.S. | public | Owner selected initials for this site. |
| KBTU student status | public | Owner confirmed this status for publication. |
| Portfolio source and design | public | This assignment is intended to publish the source. |
| Direct contact details | omitted | No email, phone, or account link has been approved for publication. |
| Student ID, home address, phone, grades, documents | omitted | High sensitivity and outside scope. |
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

A direct contact method is not included because the owner has not approved an email address, account link, or form. The site explains that a method can be added after the owner chooses one. This avoids exposing extra identity details or collecting visitor data; the contact requirement remains incomplete.

---

## 4. Task 3 — software design and UML

### 4.1 Sitemap and wireframes

```text
Home: introduction → about → selected learning work → contact/privacy → footer.
Primary path: keyboard/skip navigation or section anchors. Language controls are always in the header; all three choices keep the same fragment.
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
| None external | Not applicable; all HTML, CSS, and JavaScript are original. | Not applicable |

---

## 5. Task 4 — vibe-coded implementation

### 5.1 The first version

**First usable output, committed unchanged:** `0ea93b4` (first-output files SHA-256: `index.html` c8b1912dcbee478a124bac17b232c606fdd782f9ae3a0b0faca7084f523a9b9b; `styles.css` 896f07909ad1352041bb36e455e05c6872fdca1df449373a3c472fc5568669b0; `content.js` ac97ea5bf7011e6ad112760c60f7a1c71c06ae18d7c6ffbfe7e05101ebfea84c; `app.js` f4f6bac00a36592039f143c9a8c5e077b3b401f2dac14a2b26ed7a85c1477f1d).

The exact initial prompt:

```text
Build a distinct, static, trilingual personal learning portfolio from the supplied TSIS brief and sitemap. Use semantic HTML, CSS and vanilla JavaScript, no paid service or third-party asset. Keep English, Russian and Kazakh text and metadata in one content module; preserve section hash while switching language, declare UTF-8 and lang, provide keyboard and mobile navigation, visible focus, reduced-motion support, and a privacy note. Avoid student ID, phone, address, grades, certificates, unsupported biography claims, other people’s details, and forms. Use initials A.S. and confirmed KBTU student status only. Do not add a full name or contact account. Create a warm editorial visual identity using CSS geometry only. Keep content concise and ensure 320px mobile layout.
```

### 5.2 Clean-up of the generated code

What you looked for, and what you found and removed. `none found` is a result when you say how you
looked.

| Looked for | What I found and removed |
| --- | --- |
| Unused code | Inspected all four first-output source files and removed the unused validation copy entry from the final content dictionary; no unused package/runtime code was found. |
| Placeholder text | Checked HTML and dictionaries for sample filler; no Lorem ipsum or named demo profile remains. |
| Fabricated claims | Replaced the tentative full name with A.S., added the owner-confirmed KBTU student status, removed city coordinates and changed “published project” wording to avoid claiming a launch. Translation review remains pending. |
| Exposed secrets | Searched the site source for credentials and key-like patterns; none found. |
| Unnecessary packages | No packages or external libraries are used. |

---

## 6. Task 5 — the three-language experience

### 6.1 Essential elements in every language

At least eight rows. **Kind:** `navigation`, `button`, `validation`, `metadata` or `content`: the
first four each at least once. Use the columns of your three languages.

| Element | Kind | Kazakh | Russian | English |
| --- | --- | --- | --- | --- |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |

### 6.2 Review and encoding

| | |
| --- | --- |
| How I reviewed the translations (and which tools assisted) | |
| How the switch keeps the visitor on the same page | |
| `lang` attribute per language | |
| UTF-8 and Kazakh letters checked on the deployed site | |

---

## 7. Task 6 — testing, security and quality

### 7.1 Traceability

Every acceptance criterion from §2.3. **Result:** `PASS` or `FAIL`.

| Criterion | Requirement(s) | Test(s) | Result |
| --- | --- | --- | --- |
| AC-01 | | | |
| AC-02 | | | |
| AC-03 | | | |
| AC-04 | | | |
| AC-05 | | | |
| AC-06 | | | |

### 7.2 Executed tests

At least 12. **Category:** navigation, language switching, responsive layout, links, forms,
accessibility, browser compatibility, error handling, deployed-site: all nine at least once.
**Result:** `PASS` or `FAIL`, as observed.

| ID | Category | Steps | Expected | Observed | Result | Environment |
| --- | --- | --- | --- | --- | --- | --- |
| T-01 | | | | | | |
| T-02 | | | | | | |
| T-03 | | | | | | |
| T-04 | | | | | | |
| T-05 | | | | | | |
| T-06 | | | | | | |
| T-07 | | | | | | |
| T-08 | | | | | | |
| T-09 | | | | | | |
| T-10 | | | | | | |
| T-11 | | | | | | |
| T-12 | | | | | | |

### 7.3 Automated checks

The tool, what it checked, and its real output or score.

| Tool | What it checked | Result |
| --- | --- | --- |
| | | |

```text
Build a distinct, static, trilingual personal learning portfolio from the supplied TSIS brief and sitemap. Use semantic HTML, CSS and vanilla JavaScript, no paid service or third-party asset. Keep English, Russian and Kazakh text and metadata in one content module; preserve section hash while switching language, declare UTF-8 and lang, provide keyboard and mobile navigation, visible focus, reduced-motion support, and a privacy note. Avoid student ID, phone, address, grades, certificates, unsupported biography claims, other people’s details, and forms. Use initials A.S. and confirmed KBTU student status only. Do not add a full name or contact account. Create a warm editorial visual identity using CSS geometry only. Keep content concise and ensure 320px mobile layout.
```

### 7.4 Manual user test

With at least one other person. Their role, not their name.

| Tester (role) | What they tried | What they found | What I corrected |
| --- | --- | --- | --- |
| | | | |

### 7.5 Security and dependability

| Area | Status | Evidence |
| --- | --- | --- |
| HTTPS | | |
| Input validation | | |
| Secret handling | | |
| Authentication (`none`, or the threat model) | | |
| Graceful failure | | |
| Backup of source files | | |

---

## 8. Task 7 — AI workflow and agentic review

### 8.1 Context engineering

What the assistant received, instead of a vague prompt.

| Context | How I gave it |
| --- | --- |
| Requirements | |
| Repository map | |
| Constraints | |
| Relevant files | |

### 8.2 The agentic review

The prompt you sent the reviewing agent, exactly. It reviews the code against your requirements,
security, accessibility and maintainability.

```text
Build a distinct, static, trilingual personal learning portfolio from the supplied TSIS brief and sitemap. Use semantic HTML, CSS and vanilla JavaScript, no paid service or third-party asset. Keep English, Russian and Kazakh text and metadata in one content module; preserve section hash while switching language, declare UTF-8 and lang, provide keyboard and mobile navigation, visible focus, reduced-motion support, and a privacy note. Avoid student ID, phone, address, grades, certificates, unsupported biography claims, other people’s details, and forms. Use initials A.S. and confirmed KBTU student status only. Do not add a full name or contact account. Create a warm editorial visual identity using CSS geometry only. Keep content concise and ensure 320px mobile layout.
```

### 8.3 Suggestions and decisions

At least 3 `accepted`, 1 `corrected` (accepted after you fixed it) and 1 `rejected`.

| # | Suggestion | Decision | Reason | Evidence |
| --- | --- | --- | --- | --- |
| 1 | | | | |
| 2 | | | | |
| 3 | | | | |
| 4 | | | | |
| 5 | | | | |

---

## 9. Task 8 — deployment and launch

### 9.1 Launch record

| | |
| --- | --- |
| Public URL (https://…) | |
| Final commit | |
| Release tag | |
| Launch date | |
| Hosting limitations | |
| Known limitations | |

### 9.2 Checks on the deployed site

**Result:** `PASS` or `FAIL`, on the public URL.

| Check | Result | Note |
| --- | --- | --- |
| Every language | | |
| Every navigation path | | |
| Every asset (images, fonts, styles) | | |
| Every form | | |
| Mobile layout | | |

### 9.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |

---

## 10. Reflection

<!-- 400-600 words, in your own words, without the assistant: what changed from the first prompt to
     launch, what you verified, the remaining limitations, and the next improvement.
     Worthless: "Vibe coding was fun and the AI built my website quickly."
     Worth everything: "The first output had one HTML file per language, three copies of every
     section; T-04 failed when I changed my major in one of them. Moving the texts into
     lang/kk.json, ru.json and en.json made ..." -->

<!-- Write your reflection below this line -->
