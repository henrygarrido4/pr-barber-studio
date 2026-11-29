// Section screenshots of specific slots (scrolls the whole page first so lazy images load).
// Usage: npm run build && node scripts/section-shots.mjs <outDir>   (sections listed below; widths via WIDTHS)
import fs from 'node:fs';
import path from 'node:path';
import puppeteer from 'puppeteer-core';
import { serve } from './serve.mjs';

const out = path.resolve(process.argv[2] || '.screenshots/sections');
fs.mkdirSync(out, { recursive: true });
const CHROME = process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const widths = (process.env.WIDTHS || '390,1440').split(',').map(Number);
const shots = [
  ['home-kids', '/', '#kids'], ['home-kids-es', '/es/', '#kids'],
  ['kids-hero', '/services/kids-haircuts/', '.inner-hero'], ['kids-hero-es', '/es/servicios/cortes-para-ninos/', '.inner-hero'],
  ['kids-split', '/services/kids-haircuts/', 'section[aria-labelledby="exp-h"]'], ['kids-split-es', '/es/servicios/cortes-para-ninos/', 'section[aria-labelledby="exp-h"]'],
  ['services-beard', '/services/', 'section[aria-labelledby="beard-h"]'], ['services-beard-es', '/es/servicios/', 'section[aria-labelledby="beard-h"]'],
  ['about-shop', '/about/', 'section[aria-labelledby="shop-h"]'], ['about-shop-es', '/es/nosotros/', 'section[aria-labelledby="shop-h"]'],
  ['visit-inside', '/visit/', 'section[aria-labelledby="ent-h"]'], ['visit-inside-es', '/es/visitanos/', 'section[aria-labelledby="ent-h"]'],
];
const port = 4798;
const server = await serve(port);
const browser = await puppeteer.launch({ executablePath: CHROME, headless: true, args: ['--no-sandbox', '--hide-scrollbars'] });
let bad = 0;
try {
  for (const [name, url, sel] of shots) for (const w of widths) {
    const page = await browser.newPage();
    await page.setViewport({ width: w, height: w < 1024 ? 844 : 900, deviceScaleFactor: 1, isMobile: w < 1024, hasTouch: w < 1024 });
    await page.goto(`http://localhost:${port}${url}`, { waitUntil: 'networkidle0' });
    await page.evaluate(async () => {
      document.querySelectorAll('img[loading="lazy"]').forEach((i) => i.setAttribute('loading', 'eager'));
      for (let y = 0; y < document.body.scrollHeight; y += 500) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 80)); }
      await Promise.race([new Promise((r) => setTimeout(r, 5000)),
        Promise.all([...document.images].map((i) => i.complete ? 0 : new Promise((r) => { i.onload = i.onerror = r; })))]);
      const st = document.createElement('style'); st.textContent = '[data-sticky]{display:none!important}'; document.head.append(st);
    });
    const info = await page.evaluate((s) => {
      const el = document.querySelector(s);
      el?.scrollIntoView();
      const imgs = el ? [...el.querySelectorAll('img')].filter((i) => i.offsetParent).map((i) => ({ src: i.currentSrc.split('/').pop(), ok: i.complete && i.naturalWidth > 0, alt: i.alt })) : [];
      return { found: !!el, overflow: document.documentElement.scrollWidth - innerWidth, imgs, soon: el ? el.querySelectorAll('.photo-soon').length : 0 };
    }, sel);
    await new Promise((r) => setTimeout(r, 300));
    const el = await page.$(sel);
    if (el) await el.screenshot({ path: path.join(out, `${name}-${w}.png`) });
    const flag = !info.found || info.overflow > 0 || info.imgs.some((i) => !i.ok);
    if (flag) bad++;
    console.log(`${flag ? 'FAIL' : 'ok  '} ${name}-${w} overflow=${info.overflow} soon=${info.soon} ${info.imgs.map((i) => `${i.src.split('.')[0]}${i.ok ? '' : '(broken)'} "${i.alt}"`).join(' | ')}`);
    await page.close();
  }
} finally { await browser.close(); server.close(); }
process.exit(bad ? 1 : 0);
