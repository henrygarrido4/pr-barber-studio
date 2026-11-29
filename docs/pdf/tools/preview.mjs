#!/usr/bin/env node
/* Visual QA: render a built PDF to PNGs + a contact sheet (no Chrome needed).
 *   node docs/pdf/tools/preview.mjs docs/pdf/competitor-analysis.pdf [pageNumbers...]
 * Output: docs/pdf/.build/preview/<name>/pNN.png and sheet.png (git-ignored).
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { getDocument } from 'pdfjs-dist/legacy/build/pdf.mjs';
import { createCanvas, loadImage } from '@napi-rs/canvas';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const [file, ...want] = process.argv.slice(2);
if (!file) { console.error('usage: preview.mjs <file.pdf> [pages...]'); process.exit(1); }
const out = path.join(HERE, '../.build/preview', path.basename(file, '.pdf'));
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });
const doc = await getDocument({ data: new Uint8Array(fs.readFileSync(file)), verbosity: 0 }).promise;
const pages = want.length ? want.map(Number) : [...Array(doc.numPages)].map((_, i) => i + 1);
const pngs = [];
for (const n of pages) {
  const pg = await doc.getPage(n);
  const vp = pg.getViewport({ scale: 1.4 });
  const c = createCanvas(vp.width, vp.height);
  await pg.render({ canvasContext: c.getContext('2d'), viewport: vp, canvas: c }).promise;
  const f = path.join(out, `p${String(n).padStart(2, '0')}.png`);
  fs.writeFileSync(f, c.toBuffer('image/png'));
  pngs.push(f);
}
const cols = 4, w = 300, h = 388, sheet = createCanvas(cols * w, Math.ceil(pngs.length / cols) * h);
const g = sheet.getContext('2d');
g.fillStyle = '#888'; g.fillRect(0, 0, sheet.width, sheet.height);
for (let i = 0; i < pngs.length; i++) g.drawImage(await loadImage(pngs[i]), (i % cols) * w + 4, Math.floor(i / cols) * h + 4, w - 8, h - 8);
fs.writeFileSync(path.join(out, 'sheet.png'), sheet.toBuffer('image/png'));
const vp1 = (await doc.getPage(1)).getViewport({ scale: 1 });
console.log(`${doc.numPages} pages, ${vp1.width}×${vp1.height}pt${vp1.width === 612 && vp1.height === 792 ? ' (US Letter)' : ''} → ${path.relative(process.cwd(), out)}/`);
