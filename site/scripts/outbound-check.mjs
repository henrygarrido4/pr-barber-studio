// Outbound-click check: does a fast Book click get its event *processed* before the page leaves for SQUIRE?
// Real navigation is allowed. dist/ is served under a fake production host; the analytics config is injected;
// the tag script (gtm.js / gtag.js) is a stand-in served with a delay, blocked or left hanging. The stand-in
// processes dataLayer like the real thing would: for each event it sends a beacon to a fake collector and then
// calls eventCallback / event_callback. "Processed" means that beacon reached the network before the SQUIRE
// navigation request. Nothing reaches Google or SQUIRE. Run after `npm run build` (preview or production dist).
// Exit 1 on any failure. Uses the system Chrome (CHROME_PATH to override).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import puppeteer from 'puppeteer-core';

const dist = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../dist');
const HOST = 'www.shop-check.test';
const HOSTS = ['shop-check.test', HOST];
const WAIT = Number(fs.readFileSync(path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../src/scripts/analytics.ts'), 'utf8').match(/NAV_WAIT_MS = (\d+)/)[1]);
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.avif': 'image/avif', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.woff2': 'font/woff2' };
const COLLECT = 'https://collect.shop-check.test/';

const GTM_STUB = `(function(){var dl=window.dataLayer=window.dataLayer||[];
function h(o){if(!o||typeof o!=='object'||'length' in o)return;
if(o.event&&o.event.indexOf('gtm.')!==0)navigator.sendBeacon('${COLLECT}g?en='+encodeURIComponent(o.event)+'&loc='+encodeURIComponent(o.cta_location||''));
if(typeof o.eventCallback==='function'){var cb=o.eventCallback;setTimeout(function(){cb('GTM-CHECK00')},0)}}
dl.forEach(h);var p=dl.push;dl.push=function(){for(var i=0;i<arguments.length;i++)h(arguments[i]);return p.apply(dl,arguments)}})();`;
const GTAG_STUB = `(function(){var dl=window.dataLayer=window.dataLayer||[];
function h(a){if(!a||!('length' in a)||a[0]!=='event')return;var pr=a[2]||{};
navigator.sendBeacon('${COLLECT}g?en='+encodeURIComponent(a[1])+'&loc='+encodeURIComponent(pr.cta_location||''));
if(typeof pr.event_callback==='function')setTimeout(pr.event_callback,0)}
dl.forEach(h);var p=dl.push;dl.push=function(){for(var i=0;i<arguments.length;i++)h(arguments[i]);return p.apply(dl,arguments)}})();`;

const failures = [];
const expect = (ok, msg) => { if (!ok) failures.push(msg); };
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const browser = await puppeteer.launch({ executablePath: process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: true, args: [
  // Every hostname is fake and answered by interception; anything not intercepted (a new tab) fails DNS
  // instead of reaching the real site.
  '--host-resolver-rules=MAP * ~NOTFOUND',
  ...(process.env.CI ? ['--no-sandbox'] : []),
] });

/** Request handler for one page (and any tab it opens). `tag`: ms delay, 'abort' or 'hang'. */
let seq = 0; // request order across all pages: 'before departure' compares this, not clock time
function intercept(page, log, { cfg, tag = 0 }) {
  return page.setRequestInterception(true).then(() => page.on('request', (req) => {
    const u = req.url();
    const at = Date.now();
    const n = ++seq;
    const respond = (o) => req.respond(o).catch(() => {});
    if (u.startsWith(COLLECT)) { log.beacons.push({ at, n, en: new URL(u).searchParams.get('en') }); return respond({ status: 204, body: '' }); }
    if (/^https:\/\/www\.googletagmanager\.com\//.test(u)) {
      log.tags.push({ at, u });
      if (tag === 'abort') return req.abort('blockedbyclient').catch(() => {});
      if (tag === 'hang') return; // never answered: the page must leave on its own
      return setTimeout(() => respond({ status: 200, contentType: 'text/javascript', body: u.includes('/gtm.js') ? GTM_STUB : GTAG_STUB }), tag);
    }
    if (u.startsWith('https://getsquire.com/')) {
      if (req.isNavigationRequest()) log.navs.push({ at, n, u });
      return respond({ status: 200, contentType: 'text/html', body: '<!doctype html><title>SQUIRE stand-in</title>' });
    }
    const url = new URL(u);
    if (url.hostname !== HOST) return respond({ status: 204, body: '' });
    let f = path.join(dist, decodeURIComponent(url.pathname));
    if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html');
    if (!f.startsWith(dist) || !fs.existsSync(f)) return respond({ status: 404, body: 'not found' });
    let body = fs.readFileSync(f);
    if (f.endsWith('.html')) {
      body = body.toString('utf8').replace(/<script type="application\/json" id="analytics-config">[^<]*<\/script>/, '');
      if (cfg) body = body.replace('</head>', `<script type="application/json" id="analytics-config">${JSON.stringify(cfg)}</script></head>`);
    }
    respond({ status: 200, contentType: types[path.extname(f)] || 'application/octet-stream', body });
  }));
}

/**
 * Opens the fades page, optionally waits, then activates the hero Book link with `how`
 * ('click' | 'enter' | 'mod' | 'middle') and watches for up to 3 s.
 */
async function run(label, { cfg, tag, settle = 0, how = 'click', optIn = true }) {
  const log = { tags: [], beacons: [], navs: [] };
  const page = await browser.newPage();
  await page.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true });
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await intercept(page, log, { cfg, tag });
  await page.evaluateOnNewDocument((host, allowed) => {
    if (location.hostname === host) localStorage.setItem('pr-consent-v1', JSON.stringify({ analytics: allowed, marketing: false }));
  }, HOST, optIn);
  const newTabs = [];
  // Background tabs from Cmd/Ctrl- or middle-click have no opener, so match them by URL. They are never
  // intercepted (they start loading first); the resolver rule below keeps them off the network.
  const onTarget = (t) => { if (t.type() === 'page' && t.url().startsWith('https://getsquire.com/')) newTabs.push(t.url()); };
  browser.on('targetcreated', onTarget);
  await page.goto(`https://${HOST}/services/fades/`, { waitUntil: 'load' });
  if (settle) await wait(settle);
  const sel = '#hero-book';
  const t0 = Date.now();
  if (how === 'click') await page.tap(sel);
  else if (how === 'enter') { await page.focus(sel); await page.keyboard.press('Enter'); }
  else if (how === 'middle') await page.click(sel, { button: 'middle' });
  else if (how === 'mod') { const k = process.platform === 'darwin' ? 'Meta' : 'Control'; await page.keyboard.down(k); await page.click(sel); await page.keyboard.up(k); }
  const deadline = Date.now() + 3000;
  while (Date.now() < deadline && !log.navs.length && !(how === 'mod' || how === 'middle')) await wait(25);
  if (how === 'mod' || how === 'middle') await wait(1500);
  const stayed = page.url().startsWith(`https://${HOST}/`);
  const dl = stayed ? await page.evaluate(() => (window.dataLayer || []).filter((e) => e && e.event === 'squire_booking_click').length).catch(() => null) : null;
  browser.off('targetcreated', onTarget);
  for (const p of await browser.pages()) if (p !== page) await p.close().catch(() => {});
  await page.close();
  const nav = log.navs[0];
  const booking = log.beacons.filter((b) => b.en === 'squire_booking_click');
  return { label, ms: nav ? nav.at - t0 : null, navAt: nav?.at, navN: nav?.n, booking, log, newTabs, stayed, dl, errors };
}

const gtm = { gtm: 'GTM-CHECK00', hosts: HOSTS };
const ga4 = { ga4: 'G-CHECK00000', hosts: HOSTS };
const report = (r, note) => console.log(`- ${r.label}: ${note}`);

{ // 1. The tag is still downloading when the visitor taps Book: the page waits for it, then leaves.
  const r = await run('GTM arrives 400 ms after a fast tap', { cfg: gtm, tag: 400 });
  expect(r.booking.length === 1, `${r.label}: booking beacons ${r.booking.length}`);
  expect(r.navN && r.booking[0] && r.booking[0].n < r.navN, `${r.label}: the event must be processed before departure`);
  expect(r.ms !== null && r.ms >= 350 && r.ms < WAIT + 300, `${r.label}: left after ${r.ms} ms`);
  report(r, `left after ${r.ms} ms · event processed before departure: ${!!(r.booking[0] && r.booking[0].n < r.navN)}`);
}
{
  const r = await run('GA4 direct arrives 400 ms late, keyboard Enter', { cfg: ga4, tag: 400, how: 'enter' });
  expect(r.booking.length === 1 && r.navN && r.booking[0].n < r.navN, `${r.label}: booking beacons ${JSON.stringify(r.booking)} nav ${r.navN}`);
  expect(r.ms !== null && r.ms < WAIT + 300, `${r.label}: left after ${r.ms} ms`);
  report(r, `left after ${r.ms} ms · event processed before departure: ${!!(r.booking[0] && r.booking[0].n < r.navN)}`);
}
{ // 2. Tag already loaded (the 1.5 s timer ran): almost no wait.
  const r = await run('GTM already loaded', { cfg: gtm, tag: 0, settle: 2000 });
  expect(r.booking.length === 1 && r.booking[0].n < r.navN, `${r.label}: event not processed before departure`);
  expect(r.ms !== null && r.ms < WAIT / 2, `${r.label}: left after ${r.ms} ms`);
  report(r, `left after ${r.ms} ms`);
}
{ // 3. Blocked tag: leaves at once, no event.
  const r = await run('GTM blocked by the browser', { cfg: gtm, tag: 'abort' });
  expect(r.ms !== null && r.ms < WAIT / 2, `${r.label}: left after ${r.ms} ms`);
  expect(!r.booking.length, `${r.label}: unexpected beacon`);
  report(r, `left after ${r.ms} ms (no event: tag unavailable)`);
}
{ // 4. Hanging tag: bounded fallback.
  const r = await run('GTM request hangs', { cfg: gtm, tag: 'hang' });
  expect(r.ms !== null && r.ms >= WAIT - 100 && r.ms < WAIT + 400, `${r.label}: left after ${r.ms} ms (cap ${WAIT})`);
  report(r, `left after ${r.ms} ms (cap ${WAIT} ms; event lost)`);
}
{ // 5. No tags configured (preview, or production before the notice gate opens): plain link.
  const r = await run('no analytics config', { cfg: null });
  expect(r.ms !== null && r.ms < WAIT / 2, `${r.label}: left after ${r.ms} ms`);
  report(r, `left after ${r.ms} ms`);
}
{
  const r = await run('visitor declined optional tracking', { cfg: gtm, optIn: false, tag: 'hang' });
  expect(r.ms !== null && r.ms < WAIT / 2, `${r.label}: left after ${r.ms} ms`);
  expect(!r.log.tags.length && !r.booking.length, `${r.label}: unexpected requests`);
  report(r, `left after ${r.ms} ms without a tag request`);
}
for (const how of ['mod', 'middle']) { // 6. New-tab gestures: never held, the page stays, a tab opens.
  const r = await run(how === 'mod' ? 'Cmd/Ctrl-click' : 'middle-click', { cfg: gtm, tag: 0, how });
  expect(r.stayed, `${r.label}: the page navigated away`);
  expect(r.dl === 1, `${r.label}: expected 1 event, got ${r.dl}`);
  expect(r.newTabs.length === 1, `${r.label}: expected a new tab, got ${JSON.stringify(r.newTabs)}`);
  report(r, `page stayed · ${r.newTabs.length} new tab · ${r.dl} event`);
}

await browser.close();
if (failures.length) { console.error(`\n${failures.length} outbound-click problem(s):\n- ${failures.join('\n- ')}`); process.exit(1); }
console.log('Outbound-click checks passed.');
