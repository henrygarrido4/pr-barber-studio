// Desktop header must stay on one line (height ≤ 80 px) in EN and ES at 1024, 1280, 1440.
import puppeteer from 'puppeteer-core';
import { serve } from './serve.mjs';
const server = await serve(4795);
const b = await puppeteer.launch({ executablePath: process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: true });
let bad = 0;
for (const w of [1024, 1280, 1440]) for (const p of ['/services/', '/es/servicios/']) {
  const pg = await b.newPage(); await pg.setViewport({ width: w, height: 800 });
  await pg.goto('http://localhost:4795' + p, { waitUntil: 'networkidle0' });
  const r = await pg.evaluate(() => { const c = document.querySelector('.site-header .container'); const cs = getComputedStyle(c); const right = c.getBoundingClientRect().right - parseFloat(cs.paddingRight); const kids = [...c.children].filter((e) => e.offsetParent); const tops = kids.map((e) => Math.round(e.getBoundingClientRect().height)); return { maxChild: Math.max(...tops), overflow: Math.round(kids.reduce((n, e) => n + e.getBoundingClientRect().width, 0) + parseFloat(cs.columnGap) * (kids.length - 1) - (c.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight))) }; });
  const ok = r.maxChild <= 56 && r.overflow <= 0; if (!ok) bad++;
  console.log(`${ok ? 'ok ' : 'BAD'} ${w} ${p} tallest item ${r.maxChild}px overflow ${r.overflow}`);
  await pg.close();
}
await b.close(); server.close(); process.exit(bad ? 1 : 0);
