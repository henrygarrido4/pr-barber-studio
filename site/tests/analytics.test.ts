// Unit tests for src/scripts/analytics.ts (node --test, Node 22.18+ strips the types). Run: npm test
// The browser-level check against the built site is scripts/tracking-check.mjs.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { CONSENT_KEY } from '../src/scripts/consent.ts';
import { tagPlan, eventParams, initAnalytics, holdsNavigation, NAV_WAIT_MS, PARAM_KEYS, type AnalyticsConfig } from '../src/scripts/analytics.ts';

const hosts = ['shop.test', 'www.shop.test'];
const GTM = 'GTM-TEST000';
const GA4 = 'G-TEST000000';
const CLARITY = 'testproj01';

test('tagPlan: nothing without config or off the production hostname', () => {
  assert.deepEqual(tagPlan(null, 'www.shop.test'), { mode: 'none', scripts: [] });
  assert.deepEqual(tagPlan({ gtm: GTM, clarity: CLARITY, hosts }, 'localhost'), { mode: 'none', scripts: [] });
  assert.deepEqual(tagPlan({ gtm: GTM, hosts }, 'preview--shop.netlify.app'), { mode: 'none', scripts: [] });
});

test('tagPlan: GTM or gtag.js, never both; Clarity alongside', () => {
  const gtm = tagPlan({ gtm: GTM, clarity: CLARITY, hosts }, 'shop.test');
  assert.equal(gtm.mode, 'gtm');
  assert.deepEqual(gtm.scripts, [`https://www.googletagmanager.com/gtm.js?id=${GTM}`, `https://www.clarity.ms/tag/${CLARITY}`]);
  const ga4 = tagPlan({ ga4: GA4, hosts }, 'www.shop.test');
  assert.equal(ga4.mode, 'gtag');
  assert.deepEqual(ga4.scripts, [`https://www.googletagmanager.com/gtag/js?id=${GA4}`]);
  // site.ts refuses this config at build time; the loader still never loads both.
  const both = tagPlan({ gtm: GTM, ga4: GA4, hosts }, 'shop.test');
  assert.equal(both.scripts.filter((s) => s.includes('googletagmanager')).length, 1);
  assert.deepEqual(tagPlan({ clarity: CLARITY, hosts }, 'shop.test'), { mode: 'none', scripts: [`https://www.clarity.ms/tag/${CLARITY}`] });
});

test('eventParams: booking click carries only the contract parameters', () => {
  const ev = eventParams('squire_booking_click',
    { ctaLocation: 'hero', serviceId: 'kids_cutz', href: 'https://getsquire.com/discover/barbershop/x?ref=1' },
    { path: '/es/servicios/?utm_source=google#x', lang: 'es' });
  assert.deepEqual(ev, {
    name: 'squire_booking_click',
    params: { page_path: '/es/servicios/', language: 'es', cta_location: 'hero', service_id: 'kids_cutz', destination_host: 'getsquire.com' },
  });
  for (const k of Object.keys(ev!.params)) assert.ok((PARAM_KEYS as readonly string[]).includes(k), k);
});

test('eventParams: unknown names are dropped and odd values never pass through', () => {
  assert.equal(eventParams('generate_lead', {}, { path: '/' }), null);
  assert.equal(eventParams('', {}, { path: '/' }), null);
  const ev = eventParams('squire_booking_click', { ctaLocation: 'Johnny 832-555-0100', serviceId: 'Bad Value!' }, { path: '/', lang: 'fr' });
  assert.equal(ev!.params.cta_location, 'unknown');
  assert.equal(ev!.params.service_id, 'general');
  assert.equal(ev!.params.language, 'en');
  assert.equal(ev!.params.destination_host, undefined);
  const call = eventParams('click_to_call', { ctaLocation: 'sticky', serviceId: 'hair_cut', href: 'tel:+15550100' }, { path: '/visit/' });
  assert.deepEqual(call!.params, { page_path: '/visit/', language: 'en', cta_location: 'sticky' });
});

/** Minimal window/document doubles: records listeners, appended scripts, timers and navigations. */
function fakePage(cfg: AnalyticsConfig | null, hostname = cfg ? 'shop.test' : 'localhost', saved: unknown = { analytics: true, marketing: false }, gpc = false) {
  const winL: Record<string, Function[]> = {};
  const docL: Record<string, Function[]> = {};
  const appended: { src: string; onerror?: () => void }[] = [];
  const timers: { fn: Function; ms: number; cleared?: boolean }[] = [];
  const assigned: string[] = [];
  const win: any = {
    navigator: { globalPrivacyControl: gpc },
    localStorage: { getItem: (key: string) => key === CONSENT_KEY ? JSON.stringify(saved) : null },
    location: { hostname, pathname: '/services/fades/', origin: `https://${hostname}`, assign: (u: string) => assigned.push(u) },
    addEventListener: (t: string, f: Function) => (winL[t] ??= []).push(f),
    removeEventListener: (t: string, f: Function) => { winL[t] = (winL[t] || []).filter((g) => g !== f); },
    setTimeout: (fn: Function, ms: number) => timers.push({ fn, ms }) - 1,
    clearTimeout: (i: number) => { if (timers[i]) timers[i].cleared = true; },
  };
  const doc: any = {
    readyState: 'loading',
    body: { dataset: { lang: 'en' } },
    head: { appendChild: (s: { src: string }) => appended.push(s) },
    createElement: () => ({}),
    getElementById: (id: string) => (id === 'analytics-config' && cfg ? { textContent: JSON.stringify(cfg) } : null),
    addEventListener: (t: string, f: Function) => (docL[t] ??= []).push(f),
  };
  const link = (data: Record<string, string>, href = 'https://getsquire.com/discover/barbershop/x', attrs: Record<string, string> = {}) => {
    const a = { dataset: data, href, closest: () => a, getAttribute: (n: string) => attrs[n] ?? null, hasAttribute: (n: string) => n in attrs };
    return a;
  };
  /** Fires a click/auxclick; returns whether the default (navigation) was prevented. */
  const fire = (type: string, target: unknown, button = 0, mods: Partial<Record<'metaKey' | 'ctrlKey' | 'shiftKey' | 'altKey', boolean>> = {}) => {
    const e: any = { type, target, button, metaKey: false, ctrlKey: false, shiftKey: false, altKey: false, ...mods, defaultPrevented: false, preventDefault() { e.defaultPrevented = true; } };
    (docL[type] || []).forEach((f) => f(e));
    return e.defaultPrevented;
  };
  const wake = (type: string) => (winL[type] || []).slice().forEach((f) => f());
  const runTimers = (ms: number) => timers.filter((t) => !t.cleared && t.ms === ms).forEach((t) => { t.cleared = true; t.fn(); });
  return { win, doc, appended, link, fire, wake, docL, assigned, runTimers, timers };
}

const bookAttrs = { event: 'squire_booking_click', ctaLocation: 'sticky', serviceId: 'hair_cut' };
const events = (dl: unknown[]) => dl.filter((e: any) => e && !('length' in e) && e.event && e.event !== 'gtm.js');

test('initAnalytics: local diagnostics create one listener per page and one event per activation', () => {
  const p = fakePage(null);
  initAnalytics(p.win, p.doc);
  initAnalytics(p.win, p.doc);
  assert.equal(p.docL.click.length, 1);
  p.fire('click', p.link(bookAttrs));
  p.fire('auxclick', p.link(bookAttrs), 2); // right-click: no navigation, no event
  p.fire('click', { closest: () => null }); // a click outside any tracked link
  assert.equal(events(p.win.dataLayer).length, 1);
  p.fire('auxclick', p.link(bookAttrs), 1); // middle-click opens SQUIRE in a new tab
  assert.equal(events(p.win.dataLayer).length, 2);
  assert.equal(p.appended.length, 0, 'no config → no tag requests');
});

test('no tags or queued events without a valid opt-in, on an unconfigured host or under GPC with marketing alone', () => {
  const cfg = { gtm: GTM, hosts };
  for (const p of [
    fakePage(null, 'shop.test'), fakePage(cfg, 'shop.test', null),
    fakePage(cfg, 'shop.test', { analytics: 'true', marketing: false }),
    fakePage(cfg, 'shop.test', { analytics: false, marketing: false }),
    fakePage(cfg, 'shop.test', { analytics: false, marketing: true }, true),
    fakePage(cfg, 'deploy-preview-7.netlify.app'),
  ]) {
    initAnalytics(p.win, p.doc);
    p.wake('pointerdown');
    p.wake('load');
    p.runTimers(1500);
    assert.equal(p.fire('click', p.link(bookAttrs)), false);
    assert.equal(p.win.dataLayer, undefined);
    assert.equal(p.appended.length, 0);
  }
});

test('GTM gets consent flags before initialization. GPC overrides saved marketing consent', () => {
  for (const gpc of [true, false]) {
    const p = fakePage({ gtm: GTM, hosts }, 'shop.test', { analytics: true, marketing: true }, gpc);
    initAnalytics(p.win, p.doc);
    assert.deepEqual(p.win.dataLayer[0], { pr_analytics: 'granted', pr_marketing: gpc ? 'denied' : 'granted' });
    assert.equal(p.win.dataLayer[1].event, 'gtm.js');
  }
});

test('marketing alone sends only SQUIRE clicks through GTM and never loads analytics-only tools', () => {
  const p = fakePage({ gtm: GTM, clarity: CLARITY, hosts }, 'shop.test', { analytics: false, marketing: true });
  initAnalytics(p.win, p.doc);
  assert.deepEqual(p.win.dataLayer[0], { pr_analytics: 'denied', pr_marketing: 'granted' });
  assert.equal(p.fire('click', p.link({ event: 'directions_click' }, 'https://www.google.com/maps/')), false);
  p.fire('click', p.link({ event: 'click_to_call' }, 'tel:+15550100'));
  p.fire('click', p.link(bookAttrs));
  assert.equal(events(p.win.dataLayer).length, 1);
  assert.equal(p.win.dataLayer[2].event, 'squire_booking_click');
  assert.equal(p.appended.length, 1);
  assert.ok(p.appended[0].src.includes('/gtm.js'));
});

test('initAnalytics (GTM): loads gtm.js + Clarity once, resets absent keys, tells Clarity about bookings', () => {
  const p = fakePage({ gtm: GTM, clarity: CLARITY, hosts });
  initAnalytics(p.win, p.doc);
  assert.equal(p.appended.length, 0, 'deferred until interaction or after load');
  p.wake('pointerdown');
  p.wake('scroll');
  assert.deepEqual(p.appended.map((x) => x.src), [`https://www.googletagmanager.com/gtm.js?id=${GTM}`, `https://www.clarity.ms/tag/${CLARITY}`]);
  assert.equal(p.win.gtag, undefined, 'no gtag() in GTM mode');
  p.fire('click', p.link({ event: 'click_to_call', ctaLocation: 'footer' }, 'tel:+15550100')); // not held: tel: keeps the page
  const [dir] = events(p.win.dataLayer) as any[];
  assert.deepEqual(Object.keys(dir).sort(), ['event', ...PARAM_KEYS, 'eventCallback', 'eventTimeout'].sort());
  assert.equal(dir.eventCallback, undefined, 'a push without a wait resets eventCallback');
  assert.equal(dir.service_id, undefined);
  p.fire('click', p.link(bookAttrs));
  assert.deepEqual([...p.win.clarity.q[0]], ['event', 'squire_booking_click']);
  assert.equal(p.win.clarity.q.length, 1, 'only booking clicks go to Clarity');
});

test('initAnalytics (GA4 direct): events go through gtag, not as plain dataLayer objects', () => {
  const p = fakePage({ ga4: GA4, hosts });
  initAnalytics(p.win, p.doc);
  p.wake('keydown');
  assert.deepEqual(p.appended.map((x) => x.src), [`https://www.googletagmanager.com/gtag/js?id=${GA4}`]);
  p.fire('click', p.link(bookAttrs));
  const cmds = p.win.dataLayer.filter((e: any) => e && typeof e === 'object' && 'length' in e).map((a: any) => [...a]);
  assert.deepEqual(cmds.map((c: any[]) => c[0]), ['js', 'config', 'event']);
  assert.equal(cmds[1][1], GA4);
  assert.equal(cmds[2][1], 'squire_booking_click');
  assert.equal(events(p.win.dataLayer).length, 0);
});

test('initAnalytics: config on a non-production host loads nothing', () => {
  const p = fakePage({ gtm: GTM, clarity: CLARITY, hosts }, 'deploy-preview-3--shop.netlify.app');
  initAnalytics(p.win, p.doc);
  p.wake('pointerdown');
  assert.equal(p.appended.length, 0);
  assert.equal(p.win.clarity, undefined);
});

test('holdsNavigation: only a plain same-tab click to another site', () => {
  const click = { type: 'click', button: 0, metaKey: false, ctrlKey: false, shiftKey: false, altKey: false, defaultPrevented: false };
  const squire = { href: 'https://getsquire.com/discover/barbershop/x' };
  const origin = 'https://www.shop.test';
  assert.equal(holdsNavigation(click, squire, origin), true);
  for (const mod of ['metaKey', 'ctrlKey', 'shiftKey', 'altKey'] as const) assert.equal(holdsNavigation({ ...click, [mod]: true }, squire, origin), false, mod);
  assert.equal(holdsNavigation({ ...click, type: 'auxclick', button: 1 }, squire, origin), false);
  assert.equal(holdsNavigation({ ...click, defaultPrevented: true }, squire, origin), false);
  assert.equal(holdsNavigation(click, { ...squire, target: '_blank' }, origin), false);
  assert.equal(holdsNavigation(click, { ...squire, target: '_self' }, origin), true);
  assert.equal(holdsNavigation(click, { ...squire, download: true }, origin), false);
  assert.equal(holdsNavigation(click, { href: 'tel:+15550100' }, origin), false);
  assert.equal(holdsNavigation(click, { href: 'https://www.shop.test/visit/' }, origin), false);
});

test('held click (GTM): waits for eventCallback, then leaves once', () => {
  const p = fakePage({ gtm: GTM, hosts });
  initAnalytics(p.win, p.doc);
  const prevented = p.fire('click', p.link(bookAttrs));
  assert.equal(prevented, true);
  assert.equal(p.appended.length, 1, 'the click starts the tag at once');
  assert.deepEqual(p.assigned, [], 'not before the tag has processed the event');
  const [ev] = events(p.win.dataLayer) as any[];
  assert.equal(ev.eventTimeout, NAV_WAIT_MS);
  assert.equal(p.fire('click', p.link(bookAttrs)), true, 'a repeat click is absorbed');
  assert.equal(events(p.win.dataLayer).length, 1, 'and sends no second event');
  ev.eventCallback('GTM-TEST000'); // the container calls back
  ev.eventCallback('GTM-TEST000');
  p.runTimers(NAV_WAIT_MS);
  assert.deepEqual(p.assigned, ['https://getsquire.com/discover/barbershop/x']);
});

test('held click (GA4): event_callback leaves; a failed tag script leaves at once; a hung one after the cap', () => {
  const p = fakePage({ ga4: GA4, hosts });
  initAnalytics(p.win, p.doc);
  p.fire('click', p.link(bookAttrs));
  const cmd = p.win.dataLayer.map((a: any) => [...(a.length !== undefined ? a : [])]).find((c: any[]) => c[0] === 'event');
  assert.equal(cmd[2].event_timeout, NAV_WAIT_MS);
  cmd[2].event_callback();
  assert.equal(p.assigned.length, 1);

  const f = fakePage({ gtm: GTM, hosts });
  initAnalytics(f.win, f.doc);
  f.fire('click', f.link(bookAttrs));
  f.appended[0].onerror!(); // blocked by an extension or the network
  assert.equal(f.assigned.length, 1);
  assert.equal(f.fire('click', f.link(bookAttrs)), false, 'after a failure, clicks are not held at all');

  const h = fakePage({ gtm: GTM, hosts });
  initAnalytics(h.win, h.doc);
  h.fire('click', h.link(bookAttrs));
  assert.equal(h.assigned.length, 0);
  h.runTimers(NAV_WAIT_MS);
  assert.equal(h.assigned.length, 1, 'bounded fallback');
});

test('never held: no tags, Clarity only, modified clicks, middle-click, tel:', () => {
  for (const cfg of [null, { clarity: CLARITY, hosts }]) {
    const p = fakePage(cfg);
    initAnalytics(p.win, p.doc);
    assert.equal(p.fire('click', p.link(bookAttrs)), false);
  }
  const p = fakePage({ gtm: GTM, hosts });
  initAnalytics(p.win, p.doc);
  assert.equal(p.fire('click', p.link(bookAttrs), 0, { metaKey: true }), false);
  assert.equal(p.fire('click', p.link(bookAttrs), 0, { ctrlKey: true }), false);
  assert.equal(p.fire('auxclick', p.link(bookAttrs), 1), false);
  assert.equal(p.fire('click', p.link({ event: 'click_to_call', ctaLocation: 'sticky' }, 'tel:+15550100')), false);
  assert.equal(events(p.win.dataLayer).length, 4, 'each still sends its one event');
  assert.equal(p.assigned.length, 0);
});
