(() => {
  const copy = window.PORTFOLIO_COPY;
  const allowed = ['kk', 'ru', 'en'];
  // Set this to the deployed Google Apps Script /exec URL after following ../deploy/SETUP.md.
  const CONTACT_ENDPOINT = '';
  const normalizeHash = () => {
    const raw = (location.hash || '#home').slice(1).split(/[?&]/, 1)[0];
    try {
      const id = decodeURIComponent(raw);
      return document.getElementById(id) ? `#${id}` : '#home';
    } catch {
      return '#home';
    }
  };
  const languageFromUrl = new URLSearchParams(location.search).get('lang');
  let language = allowed.includes(languageFromUrl) ? languageFromUrl : 'en';
  const invalidLanguage = Boolean(languageFromUrl && !allowed.includes(languageFromUrl));
  try {
    if (!languageFromUrl) {
      const saved = localStorage.getItem('portfolio-language');
      if (allowed.includes(saved)) language = saved;
    }
  } catch { /* Storage can be disabled; English remains available. */ }

  const applyLanguage = (next) => {
    if (!allowed.includes(next)) return;
    const currentHash = normalizeHash();
    language = next;
    const strings = copy[language];
    document.documentElement.lang = language;
    document.title = strings.title;
    document.querySelector('meta[name="description"]').content = strings.description;
    document.querySelectorAll('[data-i18n]').forEach((element) => {
      const value = strings[element.dataset.i18n];
      if (value !== undefined) element.innerHTML = value;
    });
    document.querySelectorAll('[data-i18n-aria]').forEach((element) => {
      const value = strings[element.dataset.i18nAria];
      if (value !== undefined) element.setAttribute('aria-label', value);
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach((element) => {
      const value = strings[element.dataset.i18nPlaceholder];
      if (value !== undefined) element.setAttribute('placeholder', value);
    });
    document.querySelectorAll('[data-i18n-title]').forEach((element) => {
      const value = strings[element.dataset.i18nTitle];
      if (value !== undefined) element.setAttribute('title', value);
    });
    const currentStatus = document.querySelector('#form-status');
    if (currentStatus.dataset.statusKey) currentStatus.textContent = strings[currentStatus.dataset.statusKey];
    document.querySelectorAll('[data-lang]').forEach((button) => {
      button.setAttribute('aria-pressed', String(button.dataset.lang === language));
    });
    const feedback = document.querySelector('#language-feedback');
    feedback.textContent = invalidLanguage && language === 'en' ? strings.validationRequired : '';
    const menu = document.querySelector('.menu-toggle');
    menu.setAttribute('aria-expanded', 'false');
    document.querySelector('.primary-nav').classList.remove('is-open');
    try { localStorage.setItem('portfolio-language', language); } catch { /* Optional preference only. */ }
    history.replaceState(null, '', currentHash);
  };

  document.querySelectorAll('[data-lang]').forEach((button) => {
    button.addEventListener('click', () => applyLanguage(button.dataset.lang));
  });
  const menu = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.primary-nav');
  menu.addEventListener('click', () => {
    const open = menu.getAttribute('aria-expanded') !== 'true';
    menu.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('is-open', open);
  });
  nav.addEventListener('click', (event) => {
    if (event.target.closest('a')) {
      menu.setAttribute('aria-expanded', 'false');
      nav.classList.remove('is-open');
    }
  });
  const form = document.querySelector('#contact-form');
  const status = document.querySelector('#form-status');
  const setFormStatus = (key) => { status.dataset.statusKey = key; status.textContent = copy[language][key]; };
  let formTimer;
  setFormStatus('formSetupNotice');
  if (CONTACT_ENDPOINT) {
    form.action = CONTACT_ENDPOINT;
    form.querySelector('[type="submit"]').disabled = false;
    setFormStatus('formReady');
  }
  form.addEventListener('submit', (event) => {
    if (!CONTACT_ENDPOINT) {
      event.preventDefault();
      setFormStatus('formSetupNotice');
      return;
    }
    setFormStatus('formSending');
    clearTimeout(formTimer);
    formTimer = setTimeout(() => { setFormStatus('formError'); }, 15000);
  });
  window.addEventListener('message', (event) => {
    const frame = document.querySelector('.form-result-frame');
    if (event.source !== frame.contentWindow || event.data?.type !== 'portfolio-contact-result') return;
    clearTimeout(formTimer);
    setFormStatus(event.data.ok ? 'formSuccess' : 'formError');
    if (event.data.ok) form.reset();
  });
  window.addEventListener('hashchange', () => {
    const safeHash = normalizeHash();
    if (location.hash !== safeHash) history.replaceState(null, '', safeHash);
  });
  applyLanguage(language);
})();
