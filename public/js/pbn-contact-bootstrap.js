/* The existing shared banner also runs this loader on deployed contact pages. */
(() => {
  if (window.__pbnContactLoading) return;
  const mounts = [...document.querySelectorAll('[data-pbn-contact-mount]')];
  const forms = [...document.querySelectorAll('form[data-pbn-contact],form[data-contact-form],form.contact-form')]
    .filter(f => f.querySelector('[name="message"]') && f.querySelector('[name="email"]'));
  if (!mounts.length && !forms.length) return;
  window.__pbnContactLoading = true;
  for (const f of forms) {
    f.addEventListener('submit', e => { e.preventDefault(); e.stopImmediatePropagation(); }, true);
    for (const b of f.querySelectorAll('button[type="submit"],input[type="submit"]')) b.disabled = true;
  }
  const script = document.createElement('script');
  script.src = (location.hostname.endsWith('.local') ? 'http://bizpages.org.local' : 'https://bizpages.org') + '/cgi-bin/pbn-contact-form-code/form.pl';
  script.onerror = () => {
    for (const el of [...mounts, ...forms]) {
      const p = document.createElement('p'); p.setAttribute('role','status');
      p.textContent = document.documentElement.lang.startsWith('ru') ? 'Форма недоступна. Обновите страницу позже.' : 'The form is unavailable. Please reload the page later.';
      el.replaceChildren(p);
    }
  };
  document.head.append(script);
})();
