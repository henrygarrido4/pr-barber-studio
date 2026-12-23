// Tracking check against the built site (run after `npm run build`; works on a preview or production dist).
// dist/ is served under fake hostnames through request interception. Every request to Google Tag Manager,
// Clarity or Meta is answered here with an empty script, so nothing reaches a real account. The analytics
// config is injected into the HTML to exercise each mode with the real bundle:
//   no decision or decline → no tag requests or data layer; revisit footer choices to change or withdraw
//   GTM + Clarity on the production host → gtm.js and the Clarity tag once each, no gtag.js
//   GA4 direct → gtag.js only, events through gtag()
//   GTM config on a deploy-preview host → nothing loads
// Exit 1 on any failure. Uses the system Chrome (CHROME_PATH to override).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import puppeteer from 'puppeteer-core';

const dist = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../dist');
const PROD = 'www.shop-check.test';
const HOSTS = ['shop-check.test', PROD];
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.avif': 'image/avif', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.woff2': 'font/woff2' };
const TAG = /^https:\/\/(www\.googletagmanager\.com|www\.clarity\.ms|connect\.facebook\.net)\//;
const PARAM_KEYS = ['event', 'page_path', 'language', 'cta_location', 'service_id', 'destination_host'];

const failures = [];
const expect = (ok, msg) => { if (!ok) failures.push(msg); };
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

const browser = await puppeteer.launch({ executablePath: process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: true, args: process.env.CI ? ['--no-sandbox'] : [] }); // CI runners lack Chrome's sandbox; pages are our own build

async function run(label, { host = PROD, cfg, pagePath = '/services/fades/', action = 'returning', width = 390, height = 844 }) {
  const context = await browser.createBrowserContext();
  const page = await context.newPage();
  await page.setViewport({ width, height, isMobile: width < 1024, hasTouch: true });
  const tags = [];
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  await page.setRequestInterception(true);
  page.on('request', (req) => {
    const url = new URL(req.url());
    if (TAG.test(req.url())) { tags.push(req.url()); return req.respond({ status: 200, contentType: 'text/javascript', body: '/* stub */' }); }
    if (url.hostname !== host) return req.respond({ status: 204, body: '' }); // maps embed, SQUIRE, anything else
    let f = path.join(dist, decodeURIComponent(url.pathname));
    if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html');
    if (!f.startsWith(dist) || !fs.existsSync(f)) return req.respond({ status: 404, body: 'not found' });
    let body = fs.readFileSync(f);
    if (cfg && f.endsWith('.html')) {
      body = body.toString('utf8').replace(/<script type="application\/json" id="analytics-config">[^<]*<\/script>/, '')
        .replace('</head>', `<script type="application/json" id="analytics-config">${JSON.stringify(cfg)}</script></head>`);
    }
    req.respond({ status: 200, contentType: types[path.extname(f)] || 'application/octet-stream', body });
  });
  // Keep the page: no navigation to SQUIRE, tel: or Maps while the CTAs are activated.
  await page.evaluateOnNewDocument((target, test) => {
    if (location.hostname !== target) return;
    if (test === 'returning') localStorage.setItem('pr-consent-v1', JSON.stringify({ analytics: true, marketing: false }));
    if (test === 'gpc') Object.defineProperty(navigator, 'globalPrivacyControl', { value: true });
    addEventListener('click', (e) => { if (e.target.closest('a')) e.preventDefault(); }, true);
  }, host, action);
  await page.goto(`https://${host}${pagePath}`, { waitUntil: 'load' });
  const beforeWake = tags.length;
  const shown = () => page.$eval('#cookie-banner', (el) => !el.hidden);
  const banner = await shown();
  if (['decline', 'accept', 'custom', 'gpc'].includes(action)) {
    expect(banner, `${label}: new visitor should be offered a choice`);
    const clear = await page.$eval('#hero-book', (el) => {
      const r = el.getBoundingClientRect();
      const b = document.querySelector('#cookie-banner').getBoundingClientRect();
      return r.bottom <= b.top || r.right <= b.left || r.left >= b.right;
    });
    expect(clear, `${label}: banner overlaps hero booking link`);
    await page.$eval('#hero-book', (e) => e.click());
    expect(!tags.length && await page.evaluate(() => !window.dataLayer), `${label}: click queued or tag requested before choice`);
    if (action === 'decline' || action === 'accept') await page.click('[data-' + action + ']');
    else {
      await page.click('[data-customize]');
      expect(await page.$$eval('#cookie-dialog input', (inputs) => inputs.length === 2 && inputs.every((el) => !el.checked)), `${label}: preselected trackers`);
      expect((await page.$eval('input[name=marketing]', (el) => el.disabled)) === (action === 'gpc'), `${label}: GPC not honored`);
      await page.click('input[name=analytics]');
      await page.click('[data-save]');
    }
    expect(!(await shown()), `${label}: choice did not close prompt`);
    if (action === 'decline') await page.reload({ waitUntil: 'load' });
    expect(!(await shown()), `${label}: browser did not remember choice`);
  }
  await page.mouse.move(10, 10);
  await page.evaluate(() => scrollTo(0, 1500));
  await wait(500);
  await page.$eval('[data-sticky] .btn-book', (e) => e.click());
  await page.$eval('[data-sticky] [data-event="directions_click"]', (e) => e.click());
  await page.focus('#hero-book');
  await page.keyboard.press('Enter');
  await wait(1800); // past the 1.5 s fallback: a page with no tags must still have none
  const state = await page.evaluate(() => ({
    // undefined (GTM's key reset) would vanish in serialization, so mark it.
    dl: (window.dataLayer || []).map((e) => (e && typeof e === 'object' && 'length' in e ? { args: Array.from(e).map((x) => (x instanceof Date ? 'date' : x)) }
      : Object.fromEntries(Object.entries(e).map(([k, v]) => [k, v === undefined ? '(unset)' : v])))),
    gtag: typeof window.gtag,
    clarityQ: (window.clarity?.q || []).map((a) => Array.from(a)),
  }));
  if (action === 'accept') {
    expect(state.dl[0].pr_analytics === 'granted' && state.dl[0].pr_marketing === 'granted', `${label}: both grants missing`);
    expect(state.dl[1].event === 'gtm.js' && tags.length === 1, `${label}: incorrect startup order`);
    expect(plain(state.dl).length === 3, `${label}: wrong event count after consent`);
    await page.evaluate(() => { document.cookie = '_ga=test; path=/'; document.cookie = '_fbp=test; path=/'; });
    await page.$eval('[data-cookie-settings]', (el) => el.click());
    for (const name of ['analytics', 'marketing']) await page.click(`input[name=${name}]`);
    await Promise.all([page.waitForNavigation({ waitUntil: 'load' }), page.click('[data-save]')]);
    await page.$eval('#hero-book', (el) => el.click());
    expect(await page.evaluate(() => !window.dataLayer && !document.cookie.includes('=test')), `${label}: withdrawal did not clear consent or cookies`);
    expect(tags.length === 1, `${label}: reloaded tags after withdrawal`);
  }
  await context.close();
  return { label, tags, beforeWake, errors, banner, ...state };
}

const plain = (dl) => dl.filter((e) => e && e.event && !e.args && e.event !== 'gtm.js');
const gtagEvents = (dl) => dl.filter((e) => e?.args?.[0] === 'event');

// 1. As built
{
  const raw = fs.readFileSync(path.join(dist, 'index.html'), 'utf8').match(/id="analytics-config">([^<]*)</)?.[1];
  const builtCfg = raw ? JSON.parse(raw) : null;
  const notFound = fs.readFileSync(path.join(dist, '404.html'), 'utf8');
  expect(!notFound.includes('id="analytics-config"'), '404 pages must never receive tracking tags');
  const r = await run('as built', { host: builtCfg?.hosts[0] || PROD, action: 'new' });
  expect(r.banner === !!builtCfg, 'as built: prompt should only show on a configured production domain');
  expect(!r.tags.length && !r.dl.length, 'as built: no requests or queued clicks before choice');
  expect(!r.errors.length, `${r.label}: console/page errors ${r.errors.join(' | ')}`);
  console.log(`- ${r.label}: ${builtCfg ? 'consent prompt' : 'no config'} · no tags or queued events before choice`);
  if (builtCfg) {
    const live = await run('as built, returning visitor', { host: builtCfg.hosts[0] });
    const expected = builtCfg.gtm ? 'gtm.js?id=' + builtCfg.gtm : 'gtag/js?id=' + builtCfg.ga4;
    expect(live.tags.length === 1 && live.tags[0].includes(expected), 'as built: expected one tag after opt-in');
  }
}

// Exercise both languages, partial opt-in, Global Privacy Control and withdrawal.
for (const [action, pagePath, width, height] of [
  ['decline', '/', 360, 640], ['accept', '/es/', 360, 640],
  ['custom', '/es/', 390, 844], ['gpc', '/', 1440, 900],
]) {
  const r = await run(action, { action, pagePath, width, height, cfg: { gtm: 'GTM-CHECK00', hosts: HOSTS } });
  if (action === 'decline') expect(!r.tags.length && !r.dl.length, 'decline: no tag requests or events permitted');
  if (action === 'custom' || action === 'gpc') {
    expect(r.tags.length === 1 && r.dl[0]?.pr_analytics === 'granted' && r.dl[0]?.pr_marketing === 'denied', `${action}: incorrect permissions`);
    expect(plain(r.dl).length === 3, `${action}: previous clicks leaked or post-consent events missing`);
  }
  expect(!r.errors.length, `${action}: ${r.errors.join(' | ')}`);
  console.log(`- ${action}: ${pagePath} at ${width}×${height} · ${r.tags.length} tag requests`);
}

// 2. GTM + Clarity on the production host
{
  const r = await run('GTM + Clarity', { cfg: { gtm: 'GTM-CHECK00', clarity: 'checkproj1', hosts: HOSTS } });
  expect(r.beforeWake === 0, `${r.label}: tags requested before interaction`);
  expect(r.tags.filter((t) => t.includes('/gtm.js?id=GTM-CHECK00')).length === 1, `${r.label}: gtm.js requests ${JSON.stringify(r.tags)}`);
  expect(r.tags.filter((t) => t.includes('clarity.ms/tag/checkproj1')).length === 1, `${r.label}: Clarity requests ${JSON.stringify(r.tags)}`);
  expect(!r.tags.some((t) => t.includes('/gtag/js')), `${r.label}: gtag.js loaded alongside GTM`);
  expect(r.gtag === 'undefined', `${r.label}: gtag() defined in GTM mode`);
  const ev = plain(r.dl);
  expect(ev.filter((e) => e.event === 'squire_booking_click').length === 2, `${r.label}: booking events ${ev.length}`);
  const sticky = ev.find((e) => e.cta_location === 'sticky' && e.event === 'squire_booking_click');
  expect(sticky?.page_path === '/services/fades/' && sticky?.destination_host === 'getsquire.com' && sticky?.language === 'en', `${r.label}: sticky booking params ${JSON.stringify(sticky)}`);
  expect(ev.every((e) => PARAM_KEYS.every((k) => k in e)), `${r.label}: GTM pushes must reset every parameter key`);
  expect(r.clarityQ.filter((a) => a[1] === 'squire_booking_click').length === 2, `${r.label}: Clarity events ${JSON.stringify(r.clarityQ)}`);
  expect(!r.errors.length, `${r.label}: errors ${r.errors.join(' | ')}`);
  console.log(`- ${r.label}: ${r.tags.length} tag requests · ${ev.length} dataLayer events · ${r.clarityQ.length} Clarity calls`);
}

// 3. GA4 direct
{
  const r = await run('GA4 direct', { cfg: { ga4: 'G-CHECK00000', hosts: HOSTS }, pagePath: '/es/' });
  expect(r.tags.length === 1 && r.tags[0].includes('/gtag/js?id=G-CHECK00000'), `${r.label}: tag requests ${JSON.stringify(r.tags)}`);
  const ev = gtagEvents(r.dl);
  expect(ev.filter((e) => e.args[1] === 'squire_booking_click').length === 2, `${r.label}: gtag booking events ${JSON.stringify(ev)}`);
  expect(plain(r.dl).length === 0, `${r.label}: plain dataLayer events alongside gtag`);
  expect(ev.every((e) => e.args[2].language === 'es'), `${r.label}: language param`);
  expect(r.dl.filter((e) => e?.args?.[0] === 'config').length === 1, `${r.label}: config sent more than once`);
  expect(!r.errors.length, `${r.label}: errors ${r.errors.join(' | ')}`);
  console.log(`- ${r.label}: ${r.tags.length} tag request · ${ev.length} gtag events`);
}

// 4. Config on a deploy-preview hostname
{
  const r = await run('preview host', { host: 'deploy-preview-7--shop-check.netlify.app', cfg: { gtm: 'GTM-CHECK00', clarity: 'checkproj1', hosts: HOSTS } });
  expect(!r.banner && !r.dl.length && r.tags.length === 0, `${r.label}: tag requests ${JSON.stringify(r.tags)}`);
  expect(!r.errors.length, `${r.label}: errors ${r.errors.join(' | ')}`);
  console.log(`- ${r.label}: ${r.tags.length} tag requests`);
}

await browser.close();
if (failures.length) { console.error(`\n${failures.length} tracking problem(s):\n- ${failures.join('\n- ')}`); process.exit(1); }
console.log('Tracking checks passed.');
