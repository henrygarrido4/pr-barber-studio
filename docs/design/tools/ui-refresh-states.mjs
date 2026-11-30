// Captures interactive states for the UI refresh audit: mobile menu open, focus ring, sticky bar, FAQ open.
// Usage (after `cd site && npm run build`): node docs/design/tools/ui-refresh-states.mjs [outDir]
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath, pathToFileURL } from 'node:url';
const repo = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');
let req; for (const p of ['docs/pdf/package.json', 'site/package.json']) { try { req = createRequire(path.join(repo, p)); req.resolve('puppeteer-core'); break; } catch { req = null; } }
const puppeteer = req('puppeteer-core');
const { serve } = await import(pathToFileURL(path.join(repo, 'site/scripts/serve.mjs')).href);
const out = path.resolve(process.argv[2] || path.join(repo, 'docs/design/screenshots/ui-refresh/before'));
const server = await serve(4797);
const b = await puppeteer.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: true });
const mob = async (url) => { const p = await b.newPage(); await p.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]); await p.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true }); await p.goto('http://localhost:4797' + url, { waitUntil: 'networkidle0' }); return p; };
let p = await mob('/'); await p.click('[data-menu-open]'); await new Promise((r) => setTimeout(r, 500)); await p.screenshot({ path: path.join(out, 'state-menu-open-390.jpg'), type: 'jpeg', quality: 82 }); await p.close();
p = await mob('/services/haircuts/'); await p.evaluate(() => scrollTo(0, 1500)); await new Promise((r) => setTimeout(r, 600)); await p.screenshot({ path: path.join(out, 'state-sticky-bar-390.jpg'), type: 'jpeg', quality: 82 }); await p.close();
p = await mob('/faq/'); await p.evaluate(() => { const d = document.querySelector('.faq details'); d.open = true; d.scrollIntoView(); scrollBy(0, -120); }); await new Promise((r) => setTimeout(r, 300)); await p.screenshot({ path: path.join(out, 'state-faq-open-390.jpg'), type: 'jpeg', quality: 82 }); await p.close();
p = await mob('/gallery/'); await p.evaluate(() => document.querySelector('a[data-lightbox]')?.click()); await new Promise((r) => setTimeout(r, 600)); await p.screenshot({ path: path.join(out, 'state-lightbox-390.jpg'), type: 'jpeg', quality: 82 }); await p.close();
p = await b.newPage(); await p.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]); await p.setViewport({ width: 1440, height: 900 }); await p.goto('http://localhost:4797/', { waitUntil: 'networkidle0' });
for (let i = 0; i < 4; i++) await p.keyboard.press('Tab');
await p.screenshot({ path: path.join(out, 'state-focus-1440.jpg'), type: 'jpeg', quality: 82 }); await p.close();
await b.close(); server.close();
