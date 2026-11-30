#!/usr/bin/env node
/* QA for fillable forms: lists the AcroForm fields, fills a few, saves a test copy and renders the
 * filled page with its form appearances (proves typing/ticking shows up where the boxes are).
 *   node docs/pdf/tools/form-check.mjs docs/pdf/owner-questionnaire.pdf [page]
 * Output: docs/pdf/.build/form-check/<name>-filled.pdf and -pNN.png (git-ignored).
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { PDFDocument, PDFTextField, PDFCheckBox, StandardFonts } from 'pdf-lib';
import { getDocument, AnnotationMode } from 'pdfjs-dist/legacy/build/pdf.mjs';
import { createCanvas } from '@napi-rs/canvas';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const [file, pageArg] = process.argv.slice(2);
if (!file) { console.error('usage: form-check.mjs <file.pdf> [page]'); process.exit(1); }
const out = path.join(HERE, '../.build/form-check');
fs.mkdirSync(out, { recursive: true });
const name = path.basename(file, '.pdf');

const pdf = await PDFDocument.load(fs.readFileSync(file));
const form = pdf.getForm();
const fields = form.getFields();
const pageIdx = new Map(pdf.getPages().map((p, i) => [p.ref.toString(), i]));
const perPage = {};
let text = 0, check = 0, multi = 0;
const names = new Set();
for (const f of fields) {
  if (names.has(f.getName())) console.error('duplicate field', f.getName());
  names.add(f.getName());
  if (f instanceof PDFTextField) { text++; if (f.isMultiline()) multi++; } else if (f instanceof PDFCheckBox) check++;
  for (const w of f.acroField.getWidgets()) { const p = pageIdx.get(w.P()?.toString()) ?? -1; perPage[p + 1] = (perPage[p + 1] || 0) + 1; }
}
console.log(`${fields.length} fields: ${text} text (${multi} multi-line), ${check} checkboxes; ${pdf.getPageCount()} pages`);
console.log('fields per page:', JSON.stringify(perPage));

// fill: every field on the chosen page (default 4) gets sample text / a tick
const target = Number(pageArg || 4) - 1;
const font = await pdf.embedFont(StandardFonts.Helvetica);
let filled = 0;
const filledNames = new Set();
for (const f of fields) {
  const w = f.acroField.getWidgets()[0];
  if (pageIdx.get(w.P()?.toString()) !== target) continue;
  if (f instanceof PDFTextField) f.setText(f.isMultiline() ? 'Typed test answer, line one.\nAnd a second line.' : 'Typed test'); else f.check();
  filled++; filledNames.add(f.getName());
}
form.updateFieldAppearances(font);
const filledPath = path.join(out, `${name}-filled.pdf`);
fs.writeFileSync(filledPath, await pdf.save());

const doc = await getDocument({ data: new Uint8Array(fs.readFileSync(filledPath)), verbosity: 0 }).promise;
const pg = await doc.getPage(target + 1);
const vp = pg.getViewport({ scale: 1.4 });
const c = createCanvas(vp.width, vp.height);
await pg.render({ canvasContext: c.getContext('2d'), viewport: vp, canvas: c, annotationMode: AnnotationMode.ENABLE_STORAGE }).promise;
const png = path.join(out, `${name}-p${String(target + 1).padStart(2, '0')}.png`);
fs.writeFileSync(png, c.toBuffer('image/png'));
// read back the values pdfjs sees
const annots = await pg.getAnnotations();
const vals = annots.filter((a) => filledNames.has(a.fieldName) && a.fieldValue && a.fieldValue !== 'Off');
console.log(`filled ${filled} fields on page ${target + 1}; pdf.js reads back ${vals.length} non-empty values → ${path.relative(process.cwd(), png)}`);
