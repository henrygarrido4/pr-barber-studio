// UI refresh audit: full-page + first-viewport screenshots of every page at 1440 and 390,
// plus a JSON audit (horizontal overflow, small tap targets, font sizes < 15px).
// Usage (after `cd site && npm run build`): node docs/design/tools/ui-refresh-shots.mjs [outDir]
// Default outDir: docs/design/screenshots/ui-refresh/before
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const repo = path.resolve(here, '../../..');
let req;
for (const pkg of ['docs/pdf/package.json', 'site/package.json']) {
  try { req = createRequire(path.join(repo, pkg)); req.resolve('puppeteer-core'); break; } catch { req = null; }
}
if (!req) throw new Error('puppeteer-core not found: run npm ci in docs/pdf or site');
const puppeteer = req('puppeteer-core');
const { serve } = await import(pathToFileURL(path.join(repo, 'site/scripts/serve.mjs')).href);

const out = path.resolve(process.argv[2] || path.join(repo, 'docs/design/screenshots/ui-refresh/before'));
fs.mkdirSync(out, { recursive: true });
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const pages = [
  ['home', '/'], ['services', '/services/'], ['haircuts', '/services/haircuts/'], ['fades', '/services/fades/'],
  ['haircut-beard', '/services/haircut-beard/'], ['kids-haircuts', '/services/kids-haircuts/'], ['gallery', '/gallery/'],
  ['reviews', '/reviews/'], ['about', '/about/'], ['visit', '/visit/'], ['book', '/book/'], ['faq', '/faq/'],
  ['404', '/404.html'], ['es-home', '/es/'],
];
const port = 4798;
const server = await serve(port);
const browser = await puppeteer.launch({ executablePath: CHROME, headless: true, protocolTimeout: 600000, args: ['--no-sandbox', '--hide-scrollbars'] });
const audit = {};
try {
  for (const [slug, p] of pages) {
    for (const w of [1440, 390]) {
      const mobile = w < 1024;
      const page = await browser.newPage();
      // v2 uses CSS scroll-driven reveals (animation-timeline: view()); full-page captures would leave off-screen
      // sections in their pre-reveal state, so shoot with reduced motion (the static end state).
      await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
      await page.setViewport({ width: w, height: mobile ? 844 : 900, deviceScaleFactor: 1, isMobile: mobile, hasTouch: mobile });
      await page.goto(`http://localhost:${port}${p}`, { waitUntil: 'networkidle0' });
      await page.screenshot({ path: path.join(out, `${slug}-${w}-fold.jpg`), type: 'jpeg', quality: 82 });
      await page.evaluate(async () => {
        document.querySelectorAll('img[loading="lazy"]').forEach((i) => i.setAttribute('loading', 'eager'));
        for (let y = 0; y < document.documentElement.scrollHeight; y += 400) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 250)); }
        await Promise.race([Promise.all([...document.images].map((i) => i.complete ? 0 : new Promise((r) => { i.onload = i.onerror = r; }))), new Promise((r) => setTimeout(r, 8000))]);
        scrollTo(0, 0); await new Promise((r) => setTimeout(r, 300));
        document.querySelector('[data-sticky]')?.classList.remove('show');
      });
      await page.waitForNetworkIdle({ idleTime: 300 }).catch(() => {});
      await new Promise((r) => setTimeout(r, 350));
      await page.screenshot({ path: path.join(out, `${slug}-${w}.jpg`), fullPage: true, type: 'jpeg', quality: 82 });
      const a = await page.evaluate(() => {
        const vis = (el) => { const s = getComputedStyle(el); const r = el.getBoundingClientRect(); return s.visibility !== 'hidden' && s.display !== 'none' && r.width > 0 && r.height > 0; };
        const small = [...document.querySelectorAll('a,button,summary,[role=button],input,select')].filter(vis).map((el) => {
          const r = el.getBoundingClientRect();
          return { t: (el.innerText || el.getAttribute('aria-label') || el.tagName).trim().replace(/\s+/g, ' ').slice(0, 40), w: Math.round(r.width), h: Math.round(r.height), cls: el.className?.toString().slice(0, 40) };
        }).filter((x) => x.h < 44 || x.w < 44);
        const tiny = new Set();
        document.querySelectorAll('body *').forEach((el) => { if (el.childNodes.length && [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim()) && vis(el)) { const fs = parseFloat(getComputedStyle(el).fontSize); if (fs < 15) tiny.add(`${fs}px ${el.tagName.toLowerCase()}.${el.className}`.slice(0, 70)); } });
        return { overflowX: document.documentElement.scrollWidth - innerWidth, height: document.documentElement.scrollHeight, h1: document.querySelector('h1')?.innerText, title: document.title, smallTargets: small, tinyText: [...tiny] };
      });
      audit[`${slug}-${w}`] = a;
      console.log(`${slug}-${w}  h=${a.height} overflowX=${a.overflowX} smallTargets=${a.smallTargets.length} tinyText=${a.tinyText.length}`);
      await page.close();
    }
  }
} finally { await browser.close(); server.close(); }
fs.writeFileSync(path.join(out, 'audit.json'), JSON.stringify(audit, null, 1));
