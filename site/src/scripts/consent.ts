export const CONSENT_KEY = 'pr-consent-v1';
export interface Choice { analytics: boolean; marketing: boolean }

function readChoice(win: Window): Choice | null {
  try {
    const saved = JSON.parse(win.localStorage.getItem(CONSENT_KEY) || 'null');
    if (typeof saved?.analytics === 'boolean' && typeof saved.marketing === 'boolean') {
      return { analytics: saved.analytics, marketing: saved.marketing };
    }
  } catch { /* No valid decision in this browser. */ }
  return null;
}

/** Remove accessible first-party identifiers for the categories being turned off. */
function clearCookies(doc: Document, hostname: string, choice: Choice) {
  try {
    const domain = hostname.replace(/^www\./, '');
    for (const entry of doc.cookie.split(';')) {
      const name = entry.trim().split('=')[0];
      if ((!choice.analytics && /^_ga(?:_[A-Za-z0-9]+)?$/.test(name)) ||
          (!choice.marketing && /^_fb[pc]$/.test(name))) {
        const expiry = name + '=; Max-Age=0; Path=/; Secure';
        doc.cookie = expiry;
        doc.cookie = expiry + '; Domain=' + domain;
      }
    }
  } catch { /* Cookie access may be disabled. */ }
}

/** Do not create a data layer, attach CTA listeners or initialize tags until a visitor opts in. */
export function askConsent(win: Window, doc: Document, hasMeta: boolean, start: (choice: Choice) => void) {
  const gpc = !!(win.navigator as Navigator & { globalPrivacyControl?: boolean })?.globalPrivacyControl;
  const allowMeta = hasMeta && !gpc;
  let current = readChoice(win);
  if (current && !allowMeta) current.marketing = false;
  if (current || gpc) clearCookies(doc, win.location.hostname, current ?? { analytics: true, marketing: false });
  if (current?.analytics || current?.marketing) start(current);

  const banner = doc.getElementById('cookie-banner');
  const dialog = doc.getElementById('cookie-dialog') as HTMLDialogElement | null;
  if (!banner || !dialog) return;
  const analytics = dialog.querySelector<HTMLInputElement>('[name="analytics"]')!;
  const marketing = dialog.querySelector<HTMLInputElement>('[name="marketing"]')!;
  banner.querySelector<HTMLElement>('[data-both]')!.hidden = !allowMeta;
  banner.querySelector<HTMLElement>('[data-google]')!.hidden = allowMeta;
  dialog.querySelector<HTMLElement>('[data-meta]')!.hidden = !hasMeta;
  dialog.querySelector<HTMLElement>('[data-gpc]')!.hidden = !(hasMeta && gpc);
  marketing.disabled = !allowMeta;

  const open = () => {
    analytics.checked = !!current?.analytics;
    marketing.checked = !!current?.marketing;
    dialog.showModal();
  };
  doc.querySelectorAll<HTMLButtonElement>('[data-cookie-settings]').forEach((button) => {
    button.hidden = false;
    button.addEventListener('click', open);
  });
  // Keep the prompt clear of mobile booking actions and the home page's shop links.
  if (!current) {
    const mobile = win.matchMedia('(max-width: 1023px)');
    const homeCopy = doc.querySelector('.hero-copy');
    const place = () => {
      if (current) return;
      if (mobile.matches) doc.getElementById('hero-book')?.parentElement?.after(banner);
      else if (homeCopy) homeCopy.after(banner);
      else dialog.before(banner);
    };
    place();
    mobile.addEventListener('change', place);
  }
  banner.hidden = current !== null;
  const save = (choice: Choice) => {
    const previous = current;
    current = choice;
    try { win.localStorage.setItem(CONSENT_KEY, JSON.stringify(choice)); } catch { /* Current page only. */ }
    clearCookies(doc, win.location.hostname, choice);
    if (dialog.open) dialog.close();
    banner.hidden = true;
    if (choice.analytics === previous?.analytics && choice.marketing === previous?.marketing) return;
    if (previous?.analytics || previous?.marketing) {
      // Already-loaded third-party tags and their listeners only disappear on a fresh document.
      win.location.reload();
    } else if (choice.analytics || choice.marketing) start(choice);
  };
  banner.querySelector('[data-accept]')!.addEventListener('click', () => save({ analytics: true, marketing: allowMeta }));
  banner.querySelector('[data-decline]')!.addEventListener('click', () => save({ analytics: false, marketing: false }));
  banner.querySelector('[data-customize]')!.addEventListener('click', open);
  dialog.querySelector('[data-cancel]')!.addEventListener('click', () => dialog.close());
  dialog.querySelector('[data-save]')!.addEventListener('click', () => save({
    analytics: analytics.checked, marketing: allowMeta && marketing.checked,
  }));

  // A change in another tab must also stop tags on an open or back/forward-cached page.
  win.addEventListener('storage', (e) => {
    if (e.key === CONSENT_KEY || e.key === null) win.location.reload();
  });
  win.addEventListener('pageshow', (e) => {
    if (!e.persisted) return;
    const saved = readChoice(win);
    if (saved?.analytics !== current?.analytics || (!!saved?.marketing && allowMeta) !== !!current?.marketing) win.location.reload();
  });
}
