// Behavior smoke test: mobile menu (open, focus, Esc, focus return), sticky bar reveal,
// GA4 dataLayer events for Book / Call / Directions clicks (navigation is blocked during the test).
import puppeteer from 'puppeteer-core';
import { serve } from './serve.mjs';
const server = await serve(4796);
const b = await puppeteer.launch({ executablePath: process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: true });
const pg = await b.newPage();
await pg.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true });
await pg.goto('http://localhost:4796/es/servicios/degradados/', { waitUntil: 'networkidle0' });
const out = {};
out.stickyBefore = await pg.$eval('[data-sticky]', (e) => e.classList.contains('show'));
await pg.evaluate(() => scrollTo(0, 1500)); await new Promise((r) => setTimeout(r, 400));
out.stickyAfterScroll = await pg.$eval('[data-sticky]', (e) => e.classList.contains('show'));
await pg.evaluate(() => scrollTo(0, 0));
await pg.click('[data-menu-open]'); await new Promise((r) => setTimeout(r, 350));
out.menuExpanded = await pg.$eval('[data-menu-open]', (e) => e.getAttribute('aria-expanded'));
out.focusInSheet = await pg.evaluate(() => !!document.activeElement?.closest('#menu-sheet'));
await pg.keyboard.press('Escape'); await new Promise((r) => setTimeout(r, 350));
out.menuAfterEsc = await pg.$eval('[data-menu-open]', (e) => e.getAttribute('aria-expanded'));
out.focusReturned = await pg.evaluate(() => document.activeElement?.hasAttribute('data-menu-open'));
// Analytics: block navigation, click each CTA type
await pg.evaluate(() => document.addEventListener('click', (e) => e.preventDefault()));
for (const sel of ['[data-sticky] .btn-book', '[data-sticky] [data-event="click_to_call"]', '[data-sticky] [data-event="directions_click"]', '#hero-book']) {
  await pg.$eval(sel, (e) => e.click());
}
out.dataLayer = await pg.evaluate(() => window.dataLayer);
out.langSwitch = await pg.$eval('a.lang', (e) => e.getAttribute('href'));
console.log(JSON.stringify(out, null, 1));
await b.close(); server.close();
