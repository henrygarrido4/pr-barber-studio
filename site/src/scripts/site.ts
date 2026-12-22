// Site JS (budget ≤60 KB own JS; this is ~3 KB). Everything works without it except the
// sticky-bar reveal (bar is simply always visible without JS) and the gallery filter.
import { initAnalytics } from './analytics';

const html = document.documentElement;
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Static pages can stay deployed after the holiday schedule has expired.
const seasonalHours = document.querySelectorAll<HTMLElement>('[data-holiday-end]');
if (seasonalHours.length) {
  const today = new Intl.DateTimeFormat('sv-SE', { timeZone: 'America/Chicago' }).format();
  seasonalHours.forEach((section) => {
    if (today > section.dataset.holidayEnd!) section.remove();
  });
}

/* ---------- Analytics: CTA events (data-event links) and, in production, the tags ---------- */
initAnalytics();

/* ---------- Button fill origin ----------
   The hover fill (global.css, Buttons) grows from where the pointer entered and shrinks toward
   where it left. enter/leave don't bubble, so listen in the capture phase. */
const FILL = '.btn-book, .btn-primary, .btn-ghost';
const aimFill = (e: PointerEvent) => {
  const b = e.target as HTMLElement;
  if (!(b instanceof HTMLElement) || !b.matches(FILL)) return;
  const r = b.getBoundingClientRect();
  b.style.setProperty('--mx', `${e.clientX - r.left}px`);
  b.style.setProperty('--my', `${e.clientY - r.top}px`);
};
document.addEventListener('pointerenter', aimFill, true);
document.addEventListener('pointerleave', aimFill, true);

/* ---------- Menu sheet: focus trap, Esc, focus return ---------- */
const sheet = document.getElementById('menu-sheet');
const backdrop = document.querySelector<HTMLElement>('[data-menu-backdrop]');
const openBtn = document.querySelector<HTMLButtonElement>('[data-menu-open]');
if (sheet && openBtn && backdrop) {
  const focusables = () => Array.from(sheet.querySelectorAll<HTMLElement>('a[href],button'));
  const desktop = matchMedia('(min-width:1024px)'); // global.css hides the sheet and its button from here up
  let isOpen = false;
  let frame = 0;
  let hideTimer = 0;
  const close = () => {
    if (!isOpen) return;
    isOpen = false;
    cancelAnimationFrame(frame);
    sheet.classList.remove('open');
    backdrop.classList.remove('open');
    openBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
    const hide = () => { sheet.hidden = true; backdrop.hidden = true; };
    if (reduced || desktop.matches) hide();
    else hideTimer = window.setTimeout(hide, 280);
    // The menu button is gone on desktop: keep the keyboard user in the header
    (desktop.matches ? document.querySelector<HTMLElement>('.site-header .wordmark') : openBtn)?.focus({ preventScroll: true });
  };
  openBtn.addEventListener('click', () => {
    if (isOpen) return;
    isOpen = true;
    clearTimeout(hideTimer); // reopened while the last close was still sliding out
    sheet.hidden = false; backdrop.hidden = false;
    frame = requestAnimationFrame(() => {
      sheet.classList.add('open'); backdrop.classList.add('open');
      frame = requestAnimationFrame(() => focusables()[0]?.focus());
    });
    openBtn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  });
  desktop.addEventListener('change', (e) => { if (e.matches) close(); });
  sheet.querySelector('[data-menu-close]')?.addEventListener('click', close);
  backdrop.addEventListener('click', close);
  document.addEventListener('keydown', (e) => {
    if (!isOpen) return;
    if (e.key === 'Escape') { close(); return; }
    if (e.key !== 'Tab') return;
    const f = focusables(); const first = f[0]; const last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });
}

/* ---------- Sticky bar: shown only while the hero Book button is scrolled off the top ---------- */
const bar = document.querySelector<HTMLElement>('[data-sticky]');
const heroBook = document.getElementById('hero-book');
if (bar) {
  let past = true; // no hero Book button on the page: always on
  let typing = false; // on-screen keyboard open
  const sync = () => {
    bar.classList.toggle('show', past);
    bar.classList.toggle('kb', typing);
    bar.inert = !past || typing; // slid off screen: keep its links out of the tab order
  };
  if (heroBook && 'IntersectionObserver' in window) {
    past = false;
    // In landscape the button can start below the fold. Observe one more screen below it
    // so an End key or anchor jump can't skip the observer on the way past the top.
    // Use the page's own viewport when the website is embedded in the review viewer.
    new IntersectionObserver((entries) => {
      const en = entries[entries.length - 1]; // the newest state: a fast scroll can queue several
      past = !en.isIntersecting && en.boundingClientRect.top < 0;
      sync();
    }, { root: document, rootMargin: '0px 0px 100% 0px' }).observe(heroBook);
  } else sync();
  // Hide while the on-screen keyboard is open: something is being typed in, and the viewport is much shorter than
  // it was at this width. Rotating changes the width, so it starts a new baseline; × scale cancels pinch zoom.
  const vv = window.visualViewport;
  if (vv) {
    let width = 0;
    let tallest = 0;
    const measure = () => {
      const w = Math.round(vv.width * vv.scale);
      const h = vv.height * vv.scale;
      if (Math.abs(w - width) > 1) { width = w; tallest = 0; }
      tallest = Math.max(tallest, h);
      const field = !!document.activeElement?.matches('input,textarea,select,iframe,[contenteditable]');
      typing = field && Math.max(tallest, html.clientHeight) - h > 150;
      sync();
    };
    measure();
    vv.addEventListener('resize', measure);
  }
}

/* ---------- Header (desktop): transparent over the hero → solid after 24 px, every page ---------- */
const header = document.querySelector('.site-header');
if (header) {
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
  const translations = Array.from(document.querySelectorAll<HTMLAnchorElement>('a[hreflang]'),
    (link) => ({ link, path: link.getAttribute('href')! }));
  const apply = (f: string) => {
    let n = 0;
    tiles.forEach((t) => {
      const on = f === 'all' || (t.dataset.tags || '').split(' ').includes(f);
      (t.closest('li') || t).toggleAttribute('hidden', !on);
      if (on) n++;
    });
    chips.forEach((c) => c.setAttribute('aria-pressed', String(c.dataset.filter === f)));
    translations.forEach(({ link, path }) => link.setAttribute('href', f === 'all' ? path : path + '#' + f));
    if (empty) empty.hidden = n > 0;
  };
  chips.forEach((c) => c.addEventListener('click', () => apply(c.dataset.filter!)));
  empty?.querySelector('button')?.addEventListener('click', () => apply('all'));
  // /gallery/#fades (links from home + service pages) pre-selects that chip
  const fromHash = () => {
    const h = location.hash.slice(1);
    apply(chips.some((c) => c.dataset.filter === h) ? h : 'all');
  };
  fromHash();
  addEventListener('hashchange', fromHash);
}

/* ---------- Review carousels: prev/next + "1–3 / 8" count over a scroll-snap row (swipe works without JS) ---------- */
document.querySelectorAll<HTMLElement>('[data-carousel]').forEach((rc) => {
  const track = rc.querySelector<HTMLElement>('[data-carousel-track]')!;
  const nav = rc.querySelector<HTMLElement>('[data-carousel-nav]')!;
  const prev = rc.querySelector<HTMLButtonElement>('[data-carousel-prev]')!;
  const next = rc.querySelector<HTMLButtonElement>('[data-carousel-next]')!;
  const count = rc.querySelector<HTMLElement>('[data-carousel-count]')!;
  const slides = Array.from(track.children) as HTMLElement[];
  const step = () => (slides[1] ? slides[1].offsetLeft - slides[0].offsetLeft : track.clientWidth);
  const update = () => {
    const s = step();
    const max = track.scrollWidth - track.clientWidth;
    nav.hidden = max <= 1;
    const first = Math.round(track.scrollLeft / s);
    const last = Math.min(slides.length, first + Math.max(1, Math.round((track.clientWidth + 1) / s)));
    const position = `${last - first > 1 ? `${first + 1}–${last}` : first + 1} / ${slides.length}`;
    if (count.textContent !== position) count.textContent = position;
    // Native disabled buttons lose keyboard focus when the scroll reaches an endpoint.
    prev.setAttribute('aria-disabled', String(track.scrollLeft <= 1));
    next.setAttribute('aria-disabled', String(track.scrollLeft >= max - 1));
  };
  const go = (dir: number) => {
    if ((dir < 0 ? prev : next).getAttribute('aria-disabled') === 'true') return;
    track.scrollBy({ left: dir * step(), behavior: reduced ? 'auto' : 'smooth' });
  };
  prev.addEventListener('click', () => go(-1));
  next.addEventListener('click', () => go(1));
  track.addEventListener('scroll', update, { passive: true });
  addEventListener('resize', update);
  update();
});

/* ---------- Gallery lightbox (native <dialog>: focus trap, Esc, inert page) ---------- */
// Same pattern as Elementor's lightbox: zoom-fade in and out, slide between photos, and a click on the dark area
// (anything that isn't the photo, a control or the caption) closes it.
const lb = document.querySelector<HTMLDialogElement>('[data-lightbox-dialog]');
if (lb && typeof lb.showModal === 'function') {
  const $ = <T extends HTMLElement>(sel: string) => lb.querySelector<T>(sel)!;
  const img = $<HTMLImageElement>('[data-lb-img]');
  const cap = $('[data-lb-cap]');
  const count = $('[data-lb-count]');
  const svcLink = $<HTMLAnchorElement>('[data-lb-svc]');
  const book = $<HTMLAnchorElement>('[data-lb-book]');
  const bookLabel = $('[data-lb-book-label]');
  const closeBtn = $<HTMLButtonElement>('[data-lb-close]');
  const all = Array.from(document.querySelectorAll<HTMLAnchorElement>('a[data-lightbox]'));
  const visible = () => all.filter((a) => !a.closest('li')?.hidden);
  let list: HTMLAnchorElement[] = [];
  let i = 0;
  let opener: HTMLAnchorElement | null = null;
  const show = (n: number, dir = 0) => {
    i = (n + list.length) % list.length;
    const a = list[i];
    const thumb = a.querySelector('img');
    img.src = a.href;
    img.alt = thumb?.alt || '';
    img.style.objectPosition = a.dataset.focal || '50% 50%';
    img.classList.remove('go-next', 'go-prev');
    if (dir && !reduced) { void img.offsetWidth; img.classList.add(dir > 0 ? 'go-next' : 'go-prev'); }
    cap.textContent = a.dataset.caption || '';
    svcLink.href = a.dataset.serviceHref || '#';
    svcLink.textContent = a.dataset.serviceLabel || '';
    book.href = a.dataset.bookHref || book.href;
    book.dataset.serviceId = a.dataset.serviceId || 'general';
    bookLabel.textContent = ' ' + (a.dataset.bookLabel || '');
    count.textContent = `${i + 1} / ${list.length}`;
  };
  const step = (d: number) => show(i + d, d);
  let closing = false;
  const close = () => {
    if (!lb.open || closing) return;
    if (reduced) { lb.close(); return; }
    closing = true;
    lb.classList.add('is-closing');
    const done = () => { lb.removeEventListener('animationend', onEnd); clearTimeout(t); lb.classList.remove('is-closing'); closing = false; lb.close(); };
    const onEnd = (e: AnimationEvent) => { if (e.target === lb) done(); };
    const t = setTimeout(done, 400);
    lb.addEventListener('animationend', onEnd);
  };
  all.forEach((a) => a.addEventListener('click', (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    list = visible();
    opener = a;
    show(list.indexOf(a));
    lb.showModal();
    document.body.style.overflow = 'hidden';
    closeBtn.focus();
  }));
  closeBtn.addEventListener('click', close);
  $('[data-lb-prev]').addEventListener('click', () => step(-1));
  $('[data-lb-next]').addEventListener('click', () => step(1));
  // Esc: run the same fade-out instead of the instant native close
  lb.addEventListener('cancel', (e) => { e.preventDefault(); close(); });
  lb.addEventListener('close', () => { document.body.style.overflow = ''; img.removeAttribute('src'); opener?.focus(); });
  lb.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); step(1); }
  });
  // Touch: horizontal swipe ≥40 px = prev/next; swipe down ≥80 px closes
  const stage = $('[data-lb-stage]');
  let x0: number | null = null; let y0 = 0; let swiped = false;
  stage.addEventListener('pointerdown', (e) => { swiped = false; if (e.pointerType !== 'mouse') { x0 = e.clientX; y0 = e.clientY; } });
  stage.addEventListener('pointerup', (e) => {
    if (x0 === null) return;
    const dx = e.clientX - x0; const dy = e.clientY - y0; x0 = null;
    if (Math.abs(dx) >= 40 && Math.abs(dx) > Math.abs(dy)) { swiped = true; step(dx < 0 ? 1 : -1); }
    else if (dy >= 80) { swiped = true; close(); }
  });
  // Click outside the photo closes. The photo, buttons, links and caption text stay interactive.
  lb.addEventListener('click', (e) => {
    if (swiped) { swiped = false; return; }
    const el = e.target as Element;
    if (!el.closest('.lb-frame, button, a, [data-lb-cap]')) close();
  });
}

/* ---------- Work strip progress track (mobile) ---------- */
document.querySelectorAll<HTMLElement>('[data-strip]').forEach((strip) => {
  strip.addEventListener('focusin', (ev) => {
    if (strip.scrollWidth <= strip.clientWidth || !(ev.target instanceof HTMLElement) || !ev.target.matches(':focus-visible')) return;
    ev.target.closest('.work, .strip-end')?.scrollIntoView({ block: 'nearest', inline: 'start', behavior: 'instant' });
  });
  const bar = strip.parentElement?.querySelector<HTMLElement>('[data-track] span');
  if (!bar) return;
  const update = () => {
    const max = strip.scrollWidth - strip.clientWidth;
    bar.style.transform = `translateX(${max > 0 ? (strip.scrollLeft / max) * 300 : 0}%)`;
  };
  strip.addEventListener('scroll', update, { passive: true });
  update();
});

/* ---------- Sideways scroll regions: a tab stop only while there is something to scroll ----------
   The markup ships tabindex="0" (keyboard access without JS); where the row fits, drop the empty stop. */
const scrollers = Array.from(document.querySelectorAll<HTMLElement>('[data-scroll-region]'));
if (scrollers.length) {
  const syncStops = () => scrollers.forEach((el) => {
    if (el.scrollWidth > el.clientWidth + 1) el.setAttribute('tabindex', '0');
    else if (document.activeElement !== el) el.removeAttribute('tabindex');
  });
  syncStops();
  addEventListener('resize', syncStops, { passive: true });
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
