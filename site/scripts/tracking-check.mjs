// Tracking check against the built site (run after `npm run build`; works on a preview or production dist).
// dist/ is served under fake hostnames through request interception. Every request to Google Tag Manager,
// Clarity or Meta is answered here with an empty script, so nothing reaches a real account. The analytics
// config is injected into the HTML to exercise each mode with the real bundle:
//   as built (no config in preview) → no tag requests; CTA events reach dataLayer once per activation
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

async function run(label, { host = PROD, cfg, pagePath = '/services/fades/' }) {
  const page = await browser.newPage();
  await page.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true });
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
  await page.evaluateOnNewDocument(() => addEventListener('click', (e) => e.preventDefault(), true));
  await page.goto(`https://${host}${pagePath}`, { waitUntil: 'load' });
  const beforeWake = tags.length;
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
  await page.close();
  return { label, tags, beforeWake, errors, ...state };
}

const plain = (dl) => dl.filter((e) => e && e.event && !e.args && e.event !== 'gtm.js');
const gtagEvents = (dl) => dl.filter((e) => e?.args?.[0] === 'event');

// 1. As built
{
  const raw = fs.readFileSync(path.join(dist, 'index.html'), 'utf8').match(/id="analytics-config">([^<]*)</)?.[1];
  const builtCfg = raw ? JSON.parse(raw) : null;
  // A production build with tags configured: check it on its own hostname.
  const r = await run('as built', builtCfg ? { host: builtCfg.hosts.find((h) => h.startsWith('www.')) || builtCfg.hosts[0] } : {});
  if (!builtCfg) expect(r.tags.length === 0, `${r.label}: tag requests without config: ${r.tags.join(', ')}`);
  else {
    const want = [builtCfg.gtm && `gtm.js?id=${builtCfg.gtm}`, !builtCfg.gtm && builtCfg.ga4 && `gtag/js?id=${builtCfg.ga4}`, builtCfg.clarity && `clarity.ms/tag/${builtCfg.clarity}`].filter(Boolean);
    expect(r.tags.length === want.length && want.every((w) => r.tags.filter((t) => t.includes(w)).length === 1), `${r.label}: expected ${want.join(', ')}, got ${JSON.stringify(r.tags)}`);
  }
  if (!builtCfg) {
    const ev = plain(r.dl);
    expect(ev.filter((e) => e.event === 'squire_booking_click').length === 2, `${r.label}: expected 2 booking events (sticky click + keyboard Enter), got ${JSON.stringify(ev)}`);
    expect(ev.filter((e) => e.event === 'directions_click').length === 1, `${r.label}: expected 1 directions event`);
    for (const e of ev) for (const k of Object.keys(e)) expect(PARAM_KEYS.includes(k), `${r.label}: unexpected key ${k}`);
    const sticky = ev.find((e) => e.cta_location === 'sticky' && e.event === 'squire_booking_click');
    expect(sticky?.page_path === '/services/fades/' && sticky?.destination_host === 'getsquire.com' && sticky?.language === 'en', `${r.label}: sticky booking params ${JSON.stringify(sticky)}`);
  }
  expect(!r.errors.length, `${r.label}: console/page errors ${r.errors.join(' | ')}`);
  console.log(`- ${r.label}: ${builtCfg ? `config ${raw}` : 'no config'} · tag requests ${r.tags.length} · events ${plain(r.dl).map((e) => e.event).join(', ')}`);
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
  expect(r.tags.length === 0, `${r.label}: tag requests ${JSON.stringify(r.tags)}`);
  expect(!r.errors.length, `${r.label}: errors ${r.errors.join(' | ')}`);
  console.log(`- ${r.label}: ${r.tags.length} tag requests`);
}

await browser.close();
if (failures.length) { console.error(`\n${failures.length} tracking problem(s):\n- ${failures.join('\n- ')}`); process.exit(1); }
console.log('Tracking checks passed.');
