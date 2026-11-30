// Screenshots of docs/design/mockup-home-v2.html: 390 fold/full, 1440 full, lightbox open, + overflow/tap-target audit.
import path from 'node:path'; import { createRequire } from 'node:module'; import { fileURLToPath, pathToFileURL } from 'node:url';
const repo = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');
let req; for (const p of ['docs/pdf/package.json', 'site/package.json']) { try { req = createRequire(path.join(repo, p)); req.resolve('puppeteer-core'); break; } catch { req = null; } }
const puppeteer = req('puppeteer-core');
const out = path.join(repo, 'docs/design/screenshots/ui-refresh/mockup');
const url = pathToFileURL(path.join(repo, 'docs/design/mockup-home-v2.html')).href;
const b = await puppeteer.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: true, args: ['--allow-file-access-from-files'] });
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
for (const w of [390, 1440]) {
  const p = await b.newPage(); const m = w < 1024;
  await p.setViewport({ width: w, height: m ? 844 : 900, isMobile: m, hasTouch: m });
  await p.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]); // reveals off for stable captures
  await p.goto(url, { waitUntil: 'networkidle0' }); await wait(400);
  await p.screenshot({ path: path.join(out, `home-v2-${w}-fold.jpg`), type: 'jpeg', quality: 82 });
  await p.evaluate(async () => { document.querySelectorAll('img[loading=lazy]').forEach((i) => i.loading = 'eager'); for (let y = 0; y < document.body.scrollHeight; y += 400) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 120)); } scrollTo(0, 0); });
  await wait(600);
  const a = await p.evaluate(() => ({ overflowX: document.documentElement.scrollWidth - innerWidth,
    small: [...document.querySelectorAll('a,button,summary')].filter((e) => { const r = e.getBoundingClientRect(); const s = getComputedStyle(e); return r.width && r.height && s.visibility !== 'hidden' && !e.closest('dialog,.sheet,.ans') && (r.height < 44 || r.width < 44); }).map((e) => `${(e.innerText || e.getAttribute('aria-label') || '').trim().slice(0, 30)} ${Math.round(e.getBoundingClientRect().width)}x${Math.round(e.getBoundingClientRect().height)}`) }));
  console.log(w, JSON.stringify(a));
  await p.evaluate(() => document.querySelector('[data-sticky]').classList.remove('show'));
  await p.screenshot({ path: path.join(out, `home-v2-${w}.jpg`), fullPage: true, type: 'jpeg', quality: 82 });
  await p.evaluate(() => scrollTo(0, 1600)); await wait(400);
  await p.screenshot({ path: path.join(out, `home-v2-${w}-scrolled.jpg`), type: 'jpeg', quality: 82 });
  await p.evaluate(() => { scrollTo(0, 0); document.querySelectorAll('[data-lb]')[1].click(); }); await wait(700);
  await p.screenshot({ path: path.join(out, `home-v2-${w}-lightbox.jpg`), type: 'jpeg', quality: 82 });
  if (m) { await p.keyboard.press('Escape'); await wait(200); await p.click('[data-open]'); await wait(500); await p.screenshot({ path: path.join(out, `home-v2-${w}-menu.jpg`), type: 'jpeg', quality: 82 }); }
  await p.close();
}
await b.close();
