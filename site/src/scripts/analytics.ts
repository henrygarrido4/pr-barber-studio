// Analytics: tag loading and the CTA event contract (SEO plan §9 "Instrumentation contract").
//
// Events come from `data-event` links: one event per activation (click, keyboard Enter, middle-click).
// A booking event means the visitor left for SQUIRE, not that an appointment exists: SQUIRE is a plain link
// with no embed or confirmation callback, so no completed-booking event is possible from this site.
// Only fixed, non-personal parameters are sent; the page path never includes the query string.
//
// On the production host, visitors choose analytics and marketing separately before any tag or listener
// starts. Local development can inspect CTA events without ever loading tags. No past clicks are replayed.
//
// Fast exits: a plain click (or Enter) on a tracked link that replaces this page with another site would unload
// the page before a not-yet-loaded tag could send anything. With GTM or GA4 configured, such a click waits for
// the tag to confirm the event (GTM eventCallback / gtag event_callback), at most NAV_WAIT_MS, and goes at once
// if the tag script fails to load. Modified clicks, middle-clicks, target/download links and tel: are untouched.

import { askConsent, type Choice } from './consent.ts';

/** Must be added in GTM/GA4 too before a new name is reported. */
export const EVENTS = ['squire_booking_click', 'click_to_call', 'directions_click'] as const;
export type EventName = (typeof EVENTS)[number];

export const CTA_LOCATIONS = ['header', 'hero', 'service', 'footer', 'booking_page', 'sticky', 'map'] as const;
/** Every parameter key any event may carry. GTM keeps keys between pushes, so absent ones are reset. */
export const PARAM_KEYS = ['page_path', 'language', 'cta_location', 'service_id', 'destination_host'] as const;
type Params = Partial<Record<(typeof PARAM_KEYS)[number], string>>;

export interface AnalyticsConfig {
  gtm?: string;
  ga4?: string;
  clarity?: string;
  /** Hostnames where tags may load (the production domain, with and without www). */
  hosts: string[];
}

export interface TagPlan {
  mode: 'gtm' | 'gtag' | 'none';
  scripts: string[];
}

/** Which scripts load for this config on this hostname. GTM wins if both are somehow present. */
export function tagPlan(cfg: AnalyticsConfig | null, hostname: string): TagPlan {
  if (!cfg || !cfg.hosts.includes(hostname)) return { mode: 'none', scripts: [] };
  const scripts: string[] = [];
  let mode: TagPlan['mode'] = 'none';
  if (cfg.gtm) { mode = 'gtm'; scripts.push(`https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(cfg.gtm)}`); }
  else if (cfg.ga4) { mode = 'gtag'; scripts.push(`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(cfg.ga4)}`); }
  if (cfg.clarity) scripts.push(`https://www.clarity.ms/tag/${encodeURIComponent(cfg.clarity)}`);
  return { mode, scripts };
}

const SERVICE_ID = /^[a-z][a-z0-9_]{0,40}$/;

/**
 * The event's parameters, or null when the link's markup is not a known event.
 * Values outside the allowed sets are replaced, so a markup typo can never send free text.
 */
export function eventParams(
  name: string,
  link: { ctaLocation?: string; serviceId?: string; href?: string },
  page: { path: string; lang?: string },
): { name: EventName; params: Params } | null {
  if (!(EVENTS as readonly string[]).includes(name)) return null;
  const loc = link.ctaLocation ?? '';
  const params: Params = {
    page_path: page.path.split(/[?#]/)[0] || '/',
    language: page.lang === 'es' ? 'es' : 'en',
    cta_location: (CTA_LOCATIONS as readonly string[]).includes(loc) ? loc : 'unknown',
  };
  if (name === 'squire_booking_click') {
    params.service_id = link.serviceId && SERVICE_ID.test(link.serviceId) ? link.serviceId : 'general';
    try { if (link.href) params.destination_host = new URL(link.href).host; } catch { /* relative or invalid */ }
  }
  return { name: name as EventName, params };
}

/** Longest a held outbound click waits for the tag before leaving anyway (blocked, slow or hung tag). */
export const NAV_WAIT_MS = 1000;

interface Activation { type: string; button: number; metaKey: boolean; ctrlKey: boolean; shiftKey: boolean; altKey: boolean; defaultPrevented: boolean }

/**
 * Would this activation replace the current page with another site in the same tab? Only then is it worth
 * holding for the tag. Anything the browser treats specially (new tab/window, download, tel:) is left alone.
 */
export function holdsNavigation(e: Activation, link: { href: string; target?: string; download?: boolean }, origin: string): boolean {
  if (e.type !== 'click' || e.button !== 0 || e.defaultPrevented) return false;
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return false;
  if ((link.target && link.target !== '_self') || link.download) return false;
  let url: URL;
  try { url = new URL(link.href); } catch { return false; }
  return (url.protocol === 'https:' || url.protocol === 'http:') && url.origin !== origin;
}

type W = Window & {
  dataLayer?: unknown[];
  gtag?: (...a: unknown[]) => void;
  clarity?: { (...a: unknown[]): void; q?: unknown[] };
  __prAnalytics?: boolean;
};

export function initAnalytics(win: Window = window, doc: Document = document): void {
  const w = win as W;
  if (w.__prAnalytics) return; // one listener per page, so one event per click
  w.__prAnalytics = true;
  if (['localhost', '127.0.0.1'].includes(win.location.hostname)) {
    // Local diagnostics only. This instance can never load a third-party tag.
    startTracking(w, doc, null, { analytics: false, marketing: false });
    return;
  }
  let cfg: AnalyticsConfig | null;
  try { cfg = JSON.parse(doc.getElementById('analytics-config')?.textContent || 'null'); } catch { return; }
  if (!cfg?.hosts?.includes(win.location.hostname) || !(cfg.gtm || cfg.ga4)) return;
  askConsent(win, doc, !!cfg.gtm, (choice) => startTracking(w, doc, cfg, choice));
}

function startTracking(win: W, doc: Document, cfg: AnalyticsConfig | null, choice: Choice) {
  const w = win;
  const dl = (w.dataLayer = w.dataLayer || []);
  const plan = tagPlan(cfg && choice.analytics ? cfg : cfg && { gtm: cfg.gtm, hosts: cfg.hosts }, win.location.hostname);

  if (plan.mode === 'gtm') {
    // GTM reads both variables on Initialization and on each custom event.
    dl.push({ pr_analytics: choice.analytics ? 'granted' : 'denied', pr_marketing: choice.marketing ? 'granted' : 'denied' });
    dl.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
  }
  if (plan.mode === 'gtag') {
    // gtag.js reads Arguments objects from dataLayer, so this must push `arguments`, as Google's snippet does.
    w.gtag = function gtag() { dl.push(arguments); };
    w.gtag('js', new Date());
    w.gtag('config', cfg!.ga4);
  }
  if (plan.scripts.some((s) => s.includes('clarity.ms'))) {
    w.clarity = w.clarity || function clarity() { (w.clarity!.q = w.clarity!.q || []).push(arguments); };
  }

  /** The GTM or gtag.js script: a held click leaves at once if it fails. */
  let tagFailed = false;
  let onTagFail: (() => void) | null = null;
  let load: () => void = () => {};
  if (plan.scripts.length) {
    const wake = ['pointerdown', 'keydown', 'touchstart', 'scroll', 'mousemove'];
    let loaded = false;
    load = () => {
      if (loaded) return;
      loaded = true;
      wake.forEach((t) => win.removeEventListener(t, load));
      plan.scripts.forEach((src, i) => {
        const s = doc.createElement('script');
        s.async = true;
        s.src = src;
        if (i === 0 && plan.mode !== 'none') s.onerror = () => { tagFailed = true; onTagFail?.(); };
        doc.head.appendChild(s);
      });
    };
    wake.forEach((t) => win.addEventListener(t, load, { once: true, passive: true }));
    const later = () => win.setTimeout(load, 1500);
    if (doc.readyState === 'complete') later(); else win.addEventListener('load', later, { once: true });
  }

  /** `done` runs once the tag has processed the event (GTM/gtag only). */
  const send = (name: EventName, params: Params, done?: () => void) => {
    if (plan.mode === 'gtag' && w.gtag) w.gtag('event', name, done ? { ...params, event_callback: done, event_timeout: NAV_WAIT_MS } : params);
    else if (plan.mode === 'gtm') {
      // GTM keeps keys between pushes, so a push without a callback resets it (a stale eventCallback would rerun).
      dl.push({ event: name, ...Object.fromEntries(PARAM_KEYS.map((k) => [k, params[k]])), eventCallback: done, eventTimeout: done ? NAV_WAIT_MS : undefined });
    } else dl.push({ event: name, ...params });
    if (name === 'squire_booking_click') w.clarity?.('event', name);
  };

  let leaving = false;
  win.addEventListener('pageshow', (e) => { if ((e as PageTransitionEvent).persisted) leaving = false; }); // back from bfcache

  const onActivate = (e: MouseEvent) => {
    if (e.type === 'auxclick' && e.button !== 1) return; // middle-click opens the link; right-click does not
    const a = (e.target as Element | null)?.closest?.('a[data-event]') as HTMLAnchorElement | null;
    if (!a) return;
    const ev = eventParams(a.dataset.event || '', { ctaLocation: a.dataset.ctaLocation, serviceId: a.dataset.serviceId, href: a.href },
      { path: win.location.pathname, lang: doc.body.dataset.lang });
    if (!ev) return;
    // Meta measures booking intent only. With analytics off, calls and directions stay private.
    if (cfg && !choice.analytics && ev.name !== 'squire_booking_click') return;
    const hold = plan.mode !== 'none' && !tagFailed
      && holdsNavigation(e, { href: a.href, target: a.getAttribute('target') || '', download: a.hasAttribute('download') }, win.location.origin);
    if (!hold) { send(ev.name, ev.params); return; }
    e.preventDefault();
    if (leaving) return; // a repeat click while the first one is on its way: no second event
    leaving = true;
    const href = a.href;
    let gone = false;
    const go = () => {
      if (gone) return;
      gone = true;
      win.clearTimeout(timer);
      onTagFail = null;
      win.location.assign(href);
    };
    const timer = win.setTimeout(go, NAV_WAIT_MS);
    onTagFail = go;
    load(); // a click before the first interaction or the timer starts the tag now
    send(ev.name, ev.params, go);
  };
  doc.addEventListener('click', onActivate);
  doc.addEventListener('auxclick', onActivate);
}
