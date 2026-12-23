import { pageCacheSeconds } from '../config/origin.mjs';

// Only fetch page HTML. A real navigation still owns the view transition, history
// and all scripts on the destination, including consent and analytics.
const requested = new Map<string, number>();
const connection = (navigator as Navigator & {
  connection?: { saveData?: boolean; effectiveType?: string };
}).connection;
const linkPrefetch = document.createElement('link').relList.supports?.('prefetch');

function warm(link: HTMLAnchorElement) {
  if (document.hidden || !navigator.onLine || connection?.saveData || /2g|3g/.test(connection?.effectiveType ?? '')) return;
  if (link.origin !== location.origin || link.search || !link.pathname.endsWith('/') ||
      link.pathname === location.pathname || link.matches('[download],[target],[data-lightbox],[data-event]')) return;

  // Fragments (e.g. /gallery/#beard) share a document. Retry after the short HTML cache expires.
  const url = link.origin + link.pathname;
  const now = Date.now();
  if ((requested.get(url) ?? 0) > now) return;
  requested.set(url, now + pageCacheSeconds * 1000);
  const retry = () => requested.delete(url);
  if (linkPrefetch) {
    const hint = document.createElement('link');
    hint.rel = 'prefetch';
    hint.href = url;
    hint.fetchPriority = 'low';
    hint.onload = () => hint.remove();
    hint.onerror = () => { retry(); hint.remove(); };
    document.head.append(hint);
  } else {
    fetch(url, { priority: 'low', mode: 'same-origin' }).then(response => {
      if (!response.ok) retry();
    }).catch(retry);
  }
}

// Warm the small set of destinations while the sheet slides in, before the tap.
export function warmMenu(sheet: HTMLElement) {
  sheet.querySelectorAll<HTMLAnchorElement>('.sheet-nav a').forEach(warm);
}

// A short dwell avoids fetching every link the mouse crosses on its way to a button.
let timer = 0;
function anchor(event: Event) {
  const link = event.target instanceof Element && event.target.closest('a[href]');
  return link instanceof HTMLAnchorElement ? link : null;
}
document.addEventListener('pointerover', event => {
  if (event.pointerType !== 'mouse') return;
  const link = anchor(event);
  if (!link) return;
  clearTimeout(timer);
  timer = window.setTimeout(() => warm(link), 65);
});
document.addEventListener('pointerout', () => clearTimeout(timer));
function onIntent(event: Event) {
  const link = anchor(event);
  if (link) warm(link);
}
document.addEventListener('focusin', onIntent);
document.addEventListener('pointerdown', onIntent, { passive: true });
