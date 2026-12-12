"""Source-level smoke checks for the static portfolio. Run with python3 tests/test_site.py."""
from html.parser import HTMLParser
from pathlib import Path
import re
import subprocess
import sys

ROOT = Path(__file__).resolve().parents[1]
SITE = ROOT / "site"
html = (SITE / "index.html").read_text(encoding="utf-8")
css = (SITE / "styles.css").read_text(encoding="utf-8")
app = (SITE / "app.js").read_text(encoding="utf-8")
content = (SITE / "content.js").read_text(encoding="utf-8")

class Markup(HTMLParser):
    def __init__(self):
        super().__init__(); self.ids = set(); self.hash_links = []; self.external = []
        self.tags = []; self.images_missing_alt = []; self.forms = 0; self.inputs = []
    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs); self.tags.append(tag)
        if "id" in attrs: self.ids.add(attrs["id"])
        if tag == "a" and attrs.get("href", "").startswith("#"):
            self.hash_links.append(attrs["href"][1:])
        if tag == "a" and attrs.get("href", "").startswith(("http://", "https://")):
            self.external.append(attrs)
        if tag == "img" and "alt" not in attrs: self.images_missing_alt.append(attrs)
        if tag == "form": self.forms += 1
        if tag == "input": self.inputs.append(attrs)

parser = Markup(); parser.feed(html)
results = []
def check(category, name, condition, observed):
    results.append((category, name, bool(condition), observed))

check("navigation", "Section anchors resolve", all(link in parser.ids for link in parser.hash_links),
      f"{len(parser.hash_links)} fragment links; all targets {'exist' if all(x in parser.ids for x in parser.hash_links) else 'checked for missing IDs'}")
check("language switching", "Language controls and hash retention exist", all(x in html for x in ('data-lang="kk"', 'data-lang="ru"', 'data-lang="en"')) and "currentHash" in app and "document.documentElement.lang = language" in app,
      "kk/ru/en controls, current fragment retention, and html lang update found")
check("responsive layout", "Mobile and tablet breakpoints exist", "@media (max-width: 600px)" in css and "@media (max-width: 800px)" in css,
      "600px and 800px media queries found; source-level check only")
external_safe = all(a.get("href") == "https://github.com/Arseen04" and {"noopener", "noreferrer"}.issubset(set(a.get("rel", "").split())) for a in parser.external)
check("links", "Internal links resolve and approved external link is protected", all(link in parser.ids for link in parser.hash_links) and external_safe,
      f"internal links resolve; {len(parser.external)} owner-approved GitHub link(s), rel protected")
form_fields = {x.get("name") for x in parser.inputs}
check("forms", "Contact form collects only approved fields and required consent", parser.forms == 1 and {"name", "github", "website", "consent"}.issubset(form_fields) and any(x.get("type") == "checkbox" and x.get("name") == "consent" and "required" in x for x in parser.inputs),
      f"one form; visitor fields are name/GitHub plus consent and an inert honeypot; controls={sorted(form_fields)}")
check("forms", "Form delivery is transparent until configured", 'const CONTACT_ENDPOINT = \'\';' in app and "formSetupNotice" in app and 'name="contact-result-frame"' in html and 'type="submit" disabled' in html,
      "unconfigured site reports setup pending and disables submission instead of pretending to deliver data")
receiver = (ROOT / "deploy" / "google-apps-script.gs").read_text(encoding="utf-8")
check("input validation", "Email receiver validates consent and GitHub URL", "profilePattern.test(github)" in receiver and "!consent" in receiver and "clean_(data.name, 80)" in receiver,
      "server-side name length, profile URL and consent checks found")
check("security", "Email recipient is not exposed in the public site", "MailApp.sendEmail" in receiver and "getProperty('RECIPIENT_EMAIL')" in receiver and "RECIPIENT_EMAIL" not in app + html,
      "receiver reads the recipient from Apps Script properties; recipient is absent from public site source")
access = all(x in html for x in ('<header', '<nav', '<main', '<footer', 'class="skip-link"', 'aria-pressed')) and ":focus-visible" in css and "prefers-reduced-motion" in css and not parser.images_missing_alt
check("accessibility", "Landmarks, skip link, focus, reduced motion, alt review", access,
      f"landmarks/skip/focus/reduced-motion present; {len(parser.images_missing_alt)} images missing alt (zero images expected)")
node = subprocess.run(["node", "--check", str(SITE / "app.js")], capture_output=True, text=True)
node2 = subprocess.run(["node", "--check", str(SITE / "content.js")], capture_output=True, text=True)
check("browser compatibility", "JavaScript parses in Node", node.returncode == 0 and node2.returncode == 0,
      "node --check app.js and content.js: " + ("no syntax errors" if node.returncode == node2.returncode == 0 else (node.stderr + node2.stderr).strip()))
check("error handling", "Storage and invalid-language fallbacks are guarded", "try { localStorage" in app and "catch" in app and "invalidLanguage" in app and "validationRequired" in content and "decodeURIComponent" in app and "getElementById" in app,
      "localStorage try/catch, unavailable-language message, and safe malformed-fragment handling found")
check("deployed-site", "Public HTTPS deployment responds", False,
      "FAIL: no verified InfinityFree public URL exists yet")
locale_blocks = re.findall(r"\b(kk|ru|en):\s*\{(.*?)\n\s*\},?", content, re.S)
locale = {k: set(re.findall(r"\b([A-Za-z][A-Za-z0-9]*):\s*(?:'[^']*'|\"[^\"]*\")", body)) for k, body in locale_blocks}
form_translation_keys = {"formNameLabel", "formGithubLabel", "formConsent", "formSubmit", "formSetupNotice", "formSuccess", "formError", "privacyText"}
locale_equal = set(locale) == {"kk", "ru", "en"} and len({frozenset(v) for v in locale.values()}) == 1
check("language switching", "All locale dictionaries contain the same keys", locale_equal,
      "locale keys: " + ", ".join(f"{k}={len(v)}" for k, v in locale.items()))
form_copy_translated = set(locale) == {"kk", "ru", "en"} and all(form_translation_keys.issubset(v) for v in locale.values())
check("language switching", "Form labels, consent and statuses exist in every locale", form_copy_translated,
      "form name/GitHub labels, consent, privacy and delivery states exist in kk/ru/en")
check("accessibility", "Every document image has an alt attribute", not parser.images_missing_alt,
      "no img elements are used; CSS shapes are decorative")
check("performance", "No remote scripts, styles, fonts, or images", not re.search(r"https?://.*\.(?:js|css|woff2?|png|jpe?g)", html + css, re.I),
      "all runtime assets are local; no remote font/image/script URL found")
check("privacy", "No student ID or Kazakhstan phone pattern in site source", not re.search(r"(?<![A-Za-z0-9])\d{2}[A-Za-z]\d{6}(?![A-Za-z0-9])|(?<!\d)(?:\+7|8)[\s(.-]*7\d{2}[\s).-]*\d{3}[\s.-]*\d{2}[\s.-]*\d{2}(?!\d)", "\n".join(p.read_text(encoding="utf-8") for p in SITE.rglob("*.*")), re.I),
      "no matching student-ID or Kazakhstan-phone pattern found")
check("metadata", "UTF-8, language declaration and metadata updates exist", 'charset="utf-8"' in html and '<html lang="en">' in html and "document.title = strings.title" in app and "meta[name=\"description\"]" in app,
      "UTF-8 and en default in HTML; title, description, and lang updated by app.js")
check("links", "Stylesheet and script references resolve", all((SITE / path).exists() for path in ("styles.css", "content.js", "app.js", "favicon.svg")),
      "styles.css, content.js, app.js, and favicon.svg exist")
project_text = all("projectText:" in body for _, body in locale_blocks) and "This portfolio is a small learning project" in content
check("navigation", "Learning project description exists in every locale", project_text,
      "projectText entry is present in all three dictionaries")
contact_link = next((a for a in parser.external if a.get("href") == "https://github.com/Arseen04"), {})
check("links", "Approved contact opens safely", bool(contact_link) and contact_link.get("target") == "_blank" and {"noopener", "noreferrer"}.issubset(set(contact_link.get("rel", "").split())),
      "GitHub profile URL is owner-approved and uses target=_blank with noopener noreferrer")

for category, name, passed, observed in results:
    print(f"{'PASS' if passed else 'FAIL'} | {category} | {name} | {observed}")
passed = sum(item[2] for item in results)
print(f"SUMMARY: {passed} PASS, {len(results)-passed} FAIL, {len(results)} total")
sys.exit(1 if passed != len(results) else 0)
