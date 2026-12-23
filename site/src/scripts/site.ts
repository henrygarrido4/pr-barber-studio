// Progressive enhancements for the static site.
import { initAnalytics } from './analytics';
import { reducedMotion as motion, revealSelection } from './motion';
import { warmMenu } from './prefetch';

const html = document.documentElement;

// Use the same translated schedule for the home shortcut and every hours table.
const schedules = document.querySelectorAll<HTMLTableElement>('.hours');
if (schedules.length) {
  const shopDate = new Intl.DateTimeFormat('sv-SE', { timeZone: 'America/Chicago' });
  const weekdays = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];
  const label = document.querySelector<HTMLElement>('[data-today-label]');
  const value = document.querySelector<HTMLElement>('[data-today-hours]');
  const fallbackLabel = label?.textContent;
  const fallbackValue = value?.textContent;
  let date = '';
  const refreshHours = () => {
    const today = shopDate.format();
    if (today === date) return;
    date = today;
    const weekday = weekdays[new Date(today).getUTCDay()];
    schedules.forEach((table) => {
      const holidays = table.querySelector<HTMLElement>('[data-holiday-end]');
      if (holidays) holidays.hidden = today > holidays.dataset.holidayEnd!;
      table.querySelector('[aria-current="date"]')?.removeAttribute('aria-current');
      const row = table.querySelector(`[data-day="${today}"]`) ?? table.querySelector(`[data-day="${weekday}"]`);
      row?.setAttribute('aria-current', 'date');
    });
    if (label && value) {
      const hours = document.querySelector('.hours [aria-current="date"] [data-hours-value]')?.textContent;
      label.textContent = hours ? label.dataset.todayLabel! : fallbackLabel ?? '';
      value.textContent = hours || fallbackValue || '';
    }
  };
  refreshHours();
  window.addEventListener('pageshow', refreshHours);
  document.addEventListener('visibilitychange', refreshHours);
  window.setInterval(() => { if (!document.hidden) refreshHours(); }, 60_000);
}

/* ---------- Analytics: CTA events (data-event links) and, in production, the tags ---------- */
initAnalytics();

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
  let swipe: { x: number; y: number; time: number; width: number; dragging: boolean } | null = null;
  const resetSwipe = () => {
    if (!swipe) return;
    swipe = null;
    delete sheet.dataset.dragging;
    delete backdrop.dataset.dragging;
    sheet.style.removeProperty('--drag-x');
    backdrop.style.removeProperty('--drag-opacity');
  };
  const hide = () => {
    if (isOpen) return;
    clearTimeout(hideTimer);
    sheet.hidden = true;
    backdrop.hidden = true;
  };
  sheet.addEventListener('transitionend', (e) => {
    if (e.target === sheet && e.propertyName === 'transform') hide();
  });
  const close = () => {
    if (!isOpen) return;
    isOpen = false;
    resetSwipe();
    cancelAnimationFrame(frame);
    sheet.classList.remove('open');
    backdrop.classList.remove('open');
    openBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
    sheet.inert = true;
    if (motion.matches || desktop.matches) hide();
    else hideTimer = window.setTimeout(hide, 280);
    // The menu button is gone on desktop: keep the keyboard user in the header
    (desktop.matches ? document.querySelector<HTMLElement>('.site-header .wordmark') : openBtn)?.focus({ preventScroll: true });
  };
  openBtn.addEventListener('click', () => {
    if (isOpen) return;
    isOpen = true;
    clearTimeout(hideTimer); // reopened while the last close was still sliding out
    sheet.inert = false;
    sheet.hidden = false; backdrop.hidden = false;
    // Establish the offscreen position before starting the slide.
    if (!motion.matches) void sheet.offsetWidth;
    sheet.classList.add('open'); backdrop.classList.add('open');
    frame = requestAnimationFrame(() => focusables()[0]?.focus({ preventScroll: true }));
    openBtn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
    warmMenu(sheet);
  });
  desktop.addEventListener('change', (e) => { if (e.matches) close(); });
  // Leave a usable page in the back/forward cache after following a menu link.
  window.addEventListener('pagehide', () => {
    close();
    hide();
  });
  sheet.querySelector('[data-menu-close]')?.addEventListener('click', close);
  backdrop.addEventListener('click', close);

  // Commit only to a clear rightward gesture. Vertical scrolling and pinch zoom stay native.
  sheet.addEventListener('touchstart', (e) => {
    if (!isOpen || desktop.matches || e.touches.length !== 1) return resetSwipe();
    const touch = e.touches[0];
    swipe = { x: touch.clientX, y: touch.clientY, time: e.timeStamp, width: sheet.clientWidth, dragging: false };
  }, { passive: true });
  sheet.addEventListener('touchmove', (e) => {
    if (!swipe) return;
    if (e.touches.length !== 1) return resetSwipe();
    const dx = e.touches[0].clientX - swipe.x;
    if (!swipe.dragging) {
      const dy = Math.abs(e.touches[0].clientY - swipe.y);
      if (Math.max(Math.abs(dx), dy) < 10) return;
      if (dx <= dy * 1.25) return resetSwipe();
      swipe.dragging = true;
      if (!motion.matches) sheet.dataset.dragging = backdrop.dataset.dragging = '';
    }
    if (motion.matches) return;
    const offset = Math.min(swipe.width, Math.max(0, dx));
    sheet.style.setProperty('--drag-x', `${offset}px`);
    backdrop.style.setProperty('--drag-opacity', String(1 - offset / swipe.width));
  }, { passive: true });
  sheet.addEventListener('touchend', (e) => {
    if (!swipe?.dragging) return resetSwipe();
    if (e.cancelable) e.preventDefault(); // A drag starting on a link must not activate it.
    const dx = e.changedTouches[0].clientX - swipe.x;
    const flick = dx > 48 && dx > (e.timeStamp - swipe.time) * .55;
    if (dx >= swipe.width * .28 || flick) close();
    else resetSwipe();
  }, { passive: false });
  sheet.addEventListener('touchcancel', resetSwipe);
  window.addEventListener('resize', resetSwipe);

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

/* ---------- Separate the sticky header from the content beneath it on scroll ---------- */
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
  const grid = document.querySelector<HTMLElement>('[data-gallery]')!;
  const tiles = Array.from(grid.querySelectorAll<HTMLElement>('[data-tags]'));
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
  const select = (chip: HTMLButtonElement) => {
    const filter = chip.dataset.filter!;
    const pastStart = grid.getBoundingClientRect().top < chipbar.getBoundingClientRect().bottom;
    const changed = chip.getAttribute('aria-pressed') !== 'true';
    apply(filter);
    if (changed) revealSelection(grid);
    const url = new URL(location.href);
    url.hash = filter === 'all' ? '' : filter;
    history.replaceState(history.state, '', url);
    chip.focus({ preventScroll: true });
    // The grid stays put during the tile entrance, so it gives a stable scroll destination.
    if (pastStart) {
      (empty && !empty.hidden ? empty : grid).scrollIntoView({
        block: 'start', behavior: motion.matches ? 'instant' : 'smooth',
      });
    }
  };
  chips.forEach((c) => c.addEventListener('click', () => select(c)));
  empty?.querySelector('button')?.addEventListener('click', () => select(chips[0]));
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
    track.scrollBy({ left: dir * step(), behavior: motion.matches ? 'auto' : 'smooth' });
  };
  prev.addEventListener('click', () => go(-1));
  next.addEventListener('click', () => go(1));
  track.addEventListener('scroll', update, { passive: true });
  addEventListener('resize', update);
  update();
});

// The browser takes its outgoing snapshot before pagehide.
window.addEventListener('pagehide', () => {
  document.querySelectorAll<HTMLDialogElement>('dialog[open]').forEach(dialog => dialog.close());
  document.body.style.overflow = '';
});

/* ---------- Gallery lightbox (native <dialog>: focus trap, Esc, inert page) ---------- */
// Same pattern as Elementor's lightbox: zoom-fade in and out, slide between photos, and a click on the dark area
// (anything that isn't the photo, a control or the caption) closes it.
const lb = document.querySelector<HTMLDialogElement>('[data-lightbox-dialog]');
if (lb && typeof lb.showModal === 'function') {
  const $ = <T extends HTMLElement>(sel: string) => lb.querySelector<T>(sel)!;
  const img = $<HTMLImageElement>('[data-lb-img]');
  const frame = $('.lb-frame');
  const photo = $('.lb-photo');
  const cap = $('[data-lb-cap]');
  const count = $('[data-lb-count]');
  const svcLink = $<HTMLAnchorElement>('[data-lb-svc]');
  const book = $<HTMLAnchorElement>('[data-lb-book]');
  const bookLabel = $('[data-lb-book-label]');
  const defaultBookLabel = book.getAttribute('aria-label')!;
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
    // Paint the cached thumbnail immediately, then fade in the full-size photo when decoded.
    const focal = a.dataset.focal || '50% 50%';
    photo.style.backgroundImage = thumb?.currentSrc ? 'url("' + thumb.currentSrc + '")' : '';
    photo.style.backgroundPosition = focal;
    img.classList.remove('loaded');
    img.src = a.href;
    const ready = () => { if (img.src === a.href && lb.open) img.classList.add('loaded'); };
    img.decode().then(ready, () => { if (img.complete && img.naturalWidth) ready(); });
    img.alt = thumb?.alt || '';
    img.style.objectPosition = focal;
    photo.classList.remove('go-next', 'go-prev');
    if (dir && !motion.matches) {
      void photo.offsetWidth;
      photo.classList.add(dir > 0 ? 'go-next' : 'go-prev');
    }
    cap.textContent = a.dataset.caption || '';
    svcLink.href = a.dataset.serviceHref || '#';
    svcLink.textContent = a.dataset.serviceLabel || '';
    book.href = a.dataset.bookHref || book.href;
    book.dataset.serviceId = a.dataset.serviceId || 'general';
    const label = a.dataset.bookLabel || defaultBookLabel;
    book.setAttribute('aria-label', label);
    bookLabel.textContent = ' ' + label;
    count.textContent = `${i + 1} / ${list.length}`;
  };
  const step = (d: number) => show(i + d, d);
  // The square viewer opens from the chosen photo. Only return to it if it is still the same cut.
  const origin = () => {
    const openerImage = opener?.querySelector('img');
    const source = openerImage?.getBoundingClientRect();
    let from = 'scale(.94)';
    if (source && source.bottom > 0 && source.top < innerHeight && opener === list[i] && frame.offsetWidth) {
      const rect = frame.getBoundingClientRect();
      const x = source.left + source.width / 2 - (rect.left + rect.width / 2);
      const y = source.top + source.height / 2 - (rect.top + rect.height / 2);
      from = `translate(${x}px,${y}px) scale(${source.width / frame.offsetWidth})`;
    }
    frame.style.setProperty('--origin', from);
  };
  let closing = false;
  const close = () => {
    if (!lb.open || closing) return;
    if (motion.matches) { lb.close(); return; }
    closing = true;
    origin();
    lb.classList.add('is-closing');
    const done = () => {
      lb.removeEventListener('animationend', onEnd);
      lb.removeEventListener('animationcancel', onEnd);
      clearTimeout(t);
      lb.classList.remove('is-closing');
      closing = false;
      lb.close();
    };
    const onEnd = (e: AnimationEvent) => { if (e.target === lb && e.animationName === 'lb-out') done(); };
    const t = setTimeout(done, 400);
    lb.addEventListener('animationend', onEnd);
    lb.addEventListener('animationcancel', onEnd);
  };
  all.forEach((a) => a.addEventListener('click', (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    list = visible();
    opener = a;
    show(list.indexOf(a));
    lb.showModal();
    document.body.style.overflow = 'hidden';
    if (!motion.matches) origin();
    closeBtn.focus();
  }));
  closeBtn.addEventListener('click', close);
  $('[data-lb-prev]').addEventListener('click', () => step(-1));
  $('[data-lb-next]').addEventListener('click', () => step(1));
  // Esc: run the same fade-out instead of the instant native close
  lb.addEventListener('cancel', (e) => { e.preventDefault(); close(); });
  lb.addEventListener('close', () => {
    if (lb.open) return;
    document.body.style.overflow = '';
    img.removeAttribute('src');
    photo.style.backgroundImage = '';
    frame.style.removeProperty('--origin');
    const target = opener?.closest('li')?.hidden
      ? chipbar?.querySelector<HTMLButtonElement>('[aria-pressed="true"]')
      : opener;
    target?.focus({ preventScroll: true });
    opener = null;
  });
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

/* ---------- Work photos: native scroll snap, with controls when the row overflows ---------- */
document.querySelectorAll<HTMLElement>('[data-strip]').forEach((strip) => {
  strip.addEventListener('focusin', (ev) => {
    if (strip.scrollWidth <= strip.clientWidth || !(ev.target instanceof HTMLElement) || !ev.target.matches(':focus-visible')) return;
    ev.target.closest('.work')?.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'instant' });
  });
  const controls = strip.parentElement?.querySelector<HTMLElement>('[data-strip-controls]');
  if (!controls) return;
  const photos = Array.from(strip.querySelectorAll<HTMLElement>('.work'));
  const prev = controls.querySelector<HTMLButtonElement>('[data-strip-prev]')!;
  const next = controls.querySelector<HTMLButtonElement>('[data-strip-next]')!;
  const count = controls.querySelector<HTMLElement>('[data-strip-count]')!;

  // At the end of the row the last snap can be shorter than a full photo.
  const move = (dir: number) => {
    if ((dir < 0 ? prev : next).getAttribute('aria-disabled') === 'true') return;
    const positions = photos.map((photo) => photo.offsetLeft - photos[0].offsetLeft);
    if (dir < 0) positions.reverse();
    const left = positions.find((x) => (x - strip.scrollLeft) * dir > 1);
    if (left !== undefined) strip.scrollTo({ left, behavior: motion.matches ? 'instant' : 'smooth' });
  };
  prev.addEventListener('click', () => move(-1));
  next.addEventListener('click', () => move(1));

  // Only announce complete photos after a swipe settles, excluding the edge previews.
  const updateCount = () => {
    const bounds = strip.getBoundingClientRect();
    const visible = photos.filter((photo) => {
      const rect = photo.getBoundingClientRect();
      return rect.left >= bounds.left - 1 && rect.right <= bounds.right + 1;
    });
    if (!visible.length) return;
    const first = photos.indexOf(visible[0]) + 1;
    const range = visible.length === 1 ? String(first) : `${first}–${first + visible.length - 1}`;
    if (count.textContent !== range) count.textContent = range;
  };
  let timer = 0;
  const update = () => {
    const max = strip.scrollWidth - strip.clientWidth;
    controls.hidden = max <= 1;
    if (controls.hidden) return;
    const left = Math.min(max, Math.max(0, strip.scrollLeft));
    prev.setAttribute('aria-disabled', String(left <= 1));
    next.setAttribute('aria-disabled', String(left >= max - 1));
    clearTimeout(timer);
    timer = window.setTimeout(updateCount, 100);
  };
  strip.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  update();
  updateCount();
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
