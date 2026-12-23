// Checks every page at 360×640 (and 320 px width): the hero Book button is fully above the fold,
// and there is no horizontal scroll. Run after a build: node scripts/fold-check.mjs
// Overflow is measured against clientWidth. On a phone, content that is too wide also widens innerWidth,
// so scrollWidth - innerWidth can read 0 on a page that scrolls sideways.
import puppeteer from 'puppeteer-core';
import { serve } from './serve.mjs';
const pages = ['/', '/services/', '/services/haircuts/', '/services/fades/', '/services/haircut-beard/', '/services/kids-haircuts/', '/book/', '/visit/', '/about/', '/gallery/', '/reviews/', '/faq/', '/privacy/', '/es/privacidad/',
  '/es/', '/es/servicios/', '/es/servicios/cortes/', '/es/servicios/degradados/', '/es/servicios/corte-y-barba/', '/es/servicios/cortes-para-ninos/', '/es/reservar/', '/es/visitanos/', '/es/nosotros/', '/es/galeria/', '/es/opiniones/', '/es/preguntas-frecuentes/'];
const PORT = Number(process.env.PORT || 4797);
const server = await serve(PORT);
const b = await puppeteer.launch({ executablePath: process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: true });
const measure = async (pg, width) => {
  await pg.setViewport({ width, height: 640, isMobile: true, hasTouch: true });
  return pg.evaluate(() => {
    const d = document.documentElement;
    return { client: d.clientWidth, overflow: d.scrollWidth - d.clientWidth, bottom: Math.round(document.getElementById('hero-book').getBoundingClientRect().bottom) };
  });
};
const check = async (p) => {
  const pg = await b.newPage();
  await pg.setViewport({ width: 360, height: 640, isMobile: true, hasTouch: true });
  await pg.goto(`http://localhost:${PORT}${p}`, { waitUntil: 'networkidle0' });
  const r360 = await measure(pg, 360);
  const r320 = await measure(pg, 320);
  await pg.close();
  const ok = r360.bottom <= 640 && r360.overflow <= 0 && r320.overflow <= 0 && r360.client === 360 && r320.client === 320;
  return { ok, line: `${ok ? 'ok ' : 'BAD'} ${p.padEnd(36)} Book bottom ${r360.bottom}px · overflow@${r360.client} ${r360.overflow} · overflow@${r320.client} ${r320.overflow}` };
};
let bad = 0;
// Four pages at a time
for (let i = 0; i < pages.length; i += 4) {
  for (const r of await Promise.all(pages.slice(i, i + 4).map(check))) { if (!r.ok) bad++; console.log(r.line); }
}
await b.close(); server.close();
process.exit(bad ? 1 : 0);
