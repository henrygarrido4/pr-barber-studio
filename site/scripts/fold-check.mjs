// Checks every page at 360×640 (and 320 px width): the hero Book button is fully above the fold,
// and there is no horizontal scroll. Run after a build: node scripts/fold-check.mjs
import puppeteer from 'puppeteer-core';
import { serve } from './serve.mjs';
const pages = ['/', '/services/', '/services/haircuts/', '/services/fades/', '/services/haircut-beard/', '/services/kids-haircuts/', '/book/', '/visit/', '/about/', '/gallery/', '/reviews/', '/faq/',
  '/es/', '/es/servicios/', '/es/servicios/cortes/', '/es/servicios/degradados/', '/es/servicios/corte-y-barba/', '/es/servicios/cortes-para-ninos/', '/es/reservar/', '/es/visitanos/', '/es/nosotros/', '/es/galeria/', '/es/opiniones/', '/es/preguntas-frecuentes/'];
const server = await serve(4797);
const b = await puppeteer.launch({ executablePath: process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: true });
let bad = 0;
for (const p of pages) {
  const pg = await b.newPage();
  await pg.setViewport({ width: 360, height: 640, isMobile: true, hasTouch: true });
  await pg.goto('http://localhost:4797' + p, { waitUntil: 'networkidle0' });
  const r = await pg.evaluate(() => { const e = document.getElementById('hero-book'); const rc = e.getBoundingClientRect(); return { bottom: Math.round(rc.bottom), overflow: document.documentElement.scrollWidth - innerWidth }; });
  await pg.setViewport({ width: 320, height: 640, isMobile: true, hasTouch: true });
  const o320 = await pg.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  const ok = r.bottom <= 640 && r.overflow <= 0 && o320 <= 0;
  if (!ok) bad++;
  console.log(`${ok ? 'ok ' : 'BAD'} ${p.padEnd(36)} Book bottom ${r.bottom}px · overflow@360 ${r.overflow} · overflow@320 ${o320}`);
  await pg.close();
}
await b.close(); server.close();
process.exit(bad ? 1 : 0);
