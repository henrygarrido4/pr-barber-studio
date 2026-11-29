// Full-page screenshots of built pages with headless Chrome (puppeteer-core + the system Chrome).
// Usage: npm run build && npm run screenshots [-- /path/ ...]
// Output: .screenshots/<slug>-<width>.png
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import puppeteer from 'puppeteer-core';
import { serve } from './serve.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const out = path.resolve(here, '../.screenshots');
fs.mkdirSync(out, { recursive: true });

const CHROME = process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const pages = process.argv.slice(2).length ? process.argv.slice(2) : ['/', '/services/', '/visit/', '/es/', '/es/servicios/', '/es/visitanos/'];
const widths = (process.env.WIDTHS || '390,1440').split(',').map(Number);

const port = 4799;
const server = await serve(port);
const browser = await puppeteer.launch({ executablePath: CHROME, headless: true, args: ['--no-sandbox', '--hide-scrollbars'] });
try {
  for (const p of pages) {
    for (const w of widths) {
      const page = await browser.newPage();
      await page.setViewport({ width: w, height: w < 1024 ? 844 : 900, deviceScaleFactor: 1, isMobile: w < 1024, hasTouch: w < 1024 });
      await page.goto(`http://localhost:${port}${p}`, { waitUntil: 'networkidle0' });
      // Force lazy images to load for a complete full-page capture
      await page.evaluate(async () => {
        document.querySelectorAll('img[loading="lazy"]').forEach((i) => i.setAttribute('loading', 'eager'));
        for (let y = 0; y < document.body.scrollHeight; y += 600) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 60)); }
        await Promise.all([...document.images].map((i) => i.complete ? 0 : new Promise((r) => { i.onload = i.onerror = r; })));
        scrollTo(0, 0);
        await new Promise((r) => setTimeout(r, 300));
      });
      await page.waitForNetworkIdle({ idleTime: 300 }).catch(() => {});
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      const slug = (p === '/' ? 'home' : p.replace(/^\/|\/$/g, '').replace(/\//g, '_')) + `-${w}`;
      // Full page in the initial state (sticky bar hidden until the hero Book button scrolls away)…
      await page.evaluate(() => document.querySelector('[data-sticky]')?.classList.remove('show'));
      await new Promise((r) => setTimeout(r, 350));
      await page.screenshot({ path: path.join(out, `${slug}.png`), fullPage: true });
      // …plus, on mobile, one viewport after scrolling so the sticky Call · Directions · Book bar is visible.
      if (w < 1024) {
        await page.evaluate(() => { scrollTo(0, 1400); document.querySelector('[data-sticky]')?.classList.add('show'); });
        await new Promise((r) => setTimeout(r, 400));
        await page.screenshot({ path: path.join(out, `${slug}-sticky.png`) });
        await page.evaluate(() => { scrollTo(0, 0); document.querySelector('[data-sticky]')?.classList.remove('show'); });
      }
      if (process.env.SLICE_DIR) {
        fs.mkdirSync(process.env.SLICE_DIR, { recursive: true });
        const H = await page.evaluate(() => document.documentElement.scrollHeight);
        const step = Number(process.env.SLICE_H || 1800);
        for (let y = 0, i = 0; y < H; y += step, i++) {
          await page.screenshot({ path: path.join(process.env.SLICE_DIR, `${slug}-${i}.png`), clip: { x: 0, y, width: w, height: Math.min(step, H - y) }, captureBeyondViewport: true });
        }
      }
      console.log(`${slug}.png  horizontal overflow: ${overflow}px`);
      await page.close();
    }
  }
} finally {
  await browser.close();
  server.close();
}
