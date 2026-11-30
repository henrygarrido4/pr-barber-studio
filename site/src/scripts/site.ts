// Site JS (budget ≤60 KB own JS; this is ~2 KB). Everything works without it except the
// sticky-bar reveal (bar is simply always visible without JS) and the gallery filter.

const html = document.documentElement;
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- GA4 event hooks (data attributes) ----------
   squire_booking_click {cta_location, service_id, destination_host}
   click_to_call / directions_click {cta_location}
   Common: page_path, language. No PII. Pushed to dataLayer (gtag if configured). */
type W = Window & { dataLayer?: unknown[]; gtag?: (...a: unknown[]) => void };
const w = window as W;
w.dataLayer = w.dataLayer || [];
document.addEventListener('click', (e) => {
  const a = (e.target as Element | null)?.closest?.('a[data-event]') as HTMLAnchorElement | null;
  if (!a) return;
  const name = a.dataset.event!;
  const params: Record<string, string> = {
    page_path: location.pathname,
    language: document.body.dataset.lang || 'en',
    cta_location: a.dataset.ctaLocation || 'unknown',
  };
  if (name === 'squire_booking_click') {
    params.service_id = a.dataset.serviceId || 'general';
    try { params.destination_host = new URL(a.href).host; } catch { /* ignore */ }
  }
  if (typeof w.gtag === 'function') w.gtag('event', name, params);
  else w.dataLayer!.push({ event: name, ...params });
});

/* ---------- Menu sheet: focus trap, Esc, focus return ---------- */
const sheet = document.getElementById('menu-sheet');
const backdrop = document.querySelector<HTMLElement>('[data-menu-backdrop]');
const openBtn = document.querySelector<HTMLButtonElement>('[data-menu-open]');
if (sheet && openBtn && backdrop) {
  const focusables = () => Array.from(sheet.querySelectorAll<HTMLElement>('a[href],button'));
  const close = () => {
    sheet.classList.remove('open');
    backdrop.classList.remove('open');
    openBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
    setTimeout(() => { sheet.hidden = true; backdrop.hidden = true; }, reduced ? 0 : 280);
    openBtn.focus();
  };
  openBtn.addEventListener('click', () => {
    sheet.hidden = false; backdrop.hidden = false;
    requestAnimationFrame(() => {
      sheet.classList.add('open'); backdrop.classList.add('open');
      requestAnimationFrame(() => focusables()[0]?.focus());
    });
    openBtn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  });
  sheet.querySelector('[data-menu-close]')?.addEventListener('click', close);
  backdrop.addEventListener('click', close);
  document.addEventListener('keydown', (e) => {
    if (!sheet.classList.contains('open')) return;
    if (e.key === 'Escape') { close(); return; }
    if (e.key !== 'Tab') return;
    const f = focusables(); const first = f[0]; const last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });
}

/* ---------- Sticky bar: reveal once the hero Book button leaves the viewport ---------- */
const bar = document.querySelector<HTMLElement>('[data-sticky]');
const heroBook = document.getElementById('hero-book');
if (bar) {
  if (heroBook && 'IntersectionObserver' in window) {
    new IntersectionObserver((entries) => {
      const en = entries[0];
      if (!en.isIntersecting && en.boundingClientRect.top < 0) bar.classList.add('show');
    }).observe(heroBook);
  } else bar.classList.add('show');
  // Hide while the on-screen keyboard is open
  const vv = window.visualViewport;
  if (vv) {
    const base = vv.height;
    vv.addEventListener('resize', () => bar.classList.toggle('kb', base - vv.height > 150));
  }
}

/* ---------- Home header: transparent → solid after 24 px ---------- */
const header = document.querySelector('.site-header');
if (header && document.body.classList.contains('is-home')) {
  const onScroll = () => header.classList.toggle('scrolled', scrollY > 24);
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* ---------- Gallery filter (progressive enhancement; full grid renders without JS) ---------- */
const chipbar = document.querySelector<HTMLElement>('[data-filter-bar]');
if (chipbar) {
  chipbar.hidden = false;
  const tiles = Array.from(document.querySelectorAll<HTMLElement>('[data-gallery] [data-tags]'));
  const empty = document.querySelector<HTMLElement>('[data-gallery-empty]');
  const chips = Array.from(chipbar.querySelectorAll<HTMLButtonElement>('[data-filter]'));
  const apply = (f: string) => {
    let n = 0;
    tiles.forEach((t) => {
      const on = f === 'all' || (t.dataset.tags || '').split(' ').includes(f);
      (t.closest('li') || t).toggleAttribute('hidden', !on);
      if (on) n++;
    });
    chips.forEach((c) => c.setAttribute('aria-pressed', String(c.dataset.filter === f)));
    if (empty) empty.hidden = n > 0;
  };
  chips.forEach((c) => c.addEventListener('click', () => apply(c.dataset.filter!)));
  empty?.querySelector('button')?.addEventListener('click', () => apply('all'));
}

/* ---------- Footer Visit/Hours disclosures: closed on mobile, always open on desktop ---------- */
const folds = Array.from(document.querySelectorAll<HTMLDetailsElement>('[data-fold]'));
if (folds.length) {
  const mq = matchMedia('(min-width:1024px)');
  const sync = () => folds.forEach((d) => {
    d.open = mq.matches;
    const s = d.querySelector('summary');
    if (s) { if (mq.matches) s.setAttribute('tabindex', '-1'); else s.removeAttribute('tabindex'); }
  });
  sync();
  mq.addEventListener('change', sync);
}

html.classList.add('js');
