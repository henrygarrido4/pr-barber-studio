#!/usr/bin/env node
/* Build designed PDFs from the markdown research/plans.
 *
 *   node docs/pdf/build.mjs competitor-analysis      # one report (reports/<name>.mjs)
 *   node docs/pdf/build.mjs --all                    # every report config
 *   node docs/pdf/build.mjs owner-questionnaire      # a `kind: 'form'` config → brand fill-in form
 *
 * Pipeline: markdown (read-only) → marked → _template/report.html → headless Chrome
 * (puppeteer-core, system Chrome) → transform.js (TOC, callouts, badges, visuals)
 * → pass-1 PDF to measure section page numbers → TOC filled → final PDF.
 * The markdown sources are never written to.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { marked } from 'marked';
import puppeteer from 'puppeteer-core';
import { getDocument } from 'pdfjs-dist/legacy/build/pdf.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.resolve(HERE, '../..');
const BUILD_DIR = path.join(HERE, '.build');
const CHROME = process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';

const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const cssStr = (s = '') => String(s).replace(/\\/g, '\\\\').replace(/"/g, '\\"');

async function loadConfigs(args) {
  const dir = path.join(HERE, 'reports');
  const names = args.includes('--all')
    ? fs.readdirSync(dir).filter((f) => f.endsWith('.mjs') && !f.startsWith('_')).map((f) => f.replace(/\.mjs$/, ''))
    : args.filter((a) => !a.startsWith('--'));
  if (!names.length) {
    console.error('usage: node docs/pdf/build.mjs <report-name> | --all\nreports:', fs.readdirSync(dir).join(', '));
    process.exit(1);
  }
  return Promise.all(names.map(async (n) => ({ name: n, ...(await import(pathToFileURL(path.join(dir, `${n}.mjs`)))).default })));
}

function renderHtml(cfg) {
  const srcPath = path.join(REPO, cfg.source);
  const raw = fs.readFileSync(srcPath, 'utf8');
  // optional per-report text fix applied in memory only (the source file is never written)
  const md = typeof cfg.preprocess === 'function' ? cfg.preprocess(raw) : raw;
  const body = marked.parse(md, { gfm: true });
  const tpl = fs.readFileSync(path.join(HERE, '_template/report.html'), 'utf8');
  const clientCfg = {
    callouts: cfg.callouts, autoCallouts: cfg.autoCallouts, inserts: cfg.inserts, tables: cfg.tables,
    tocDepth: cfg.tocDepth, pageBreakBefore: cfg.pageBreakBefore, numberSections: cfg.numberSections,
    badgeTokens: cfg.badgeTokens, priorityTokens: cfg.priorityTokens, keepWithNext: cfg.keepWithNext,
  };
  const fill = {
    lang: cfg.lang || 'en',
    css: pathToFileURL(path.join(HERE, '_template/report.css')).href,
    title: esc(cfg.title), kicker: esc(cfg.kicker || 'Research report'), subtitle: esc(cfg.subtitle || ''),
    clientLine: esc(cfg.clientLine || 'Humble, Texas'),
    date: esc(cfg.date), preparedBy: cfg.preparedByHtml || esc(cfg.preparedBy),
    sourceLine: cfg.sourceLineHtml || `<code>${esc(cfg.source)}</code>`,
    coverNote: cfg.coverNoteHtml || '',
    tocLegend: cfg.tocLegendHtml || '',
    runningHead: cssStr(cfg.runningHead || `P.R. Barber Studio · ${cfg.title}`),
    runningHeadRight: cssStr(cfg.runningHeadRight || cfg.date),
    runningFoot: cssStr(cfg.runningFoot || `Source: ${cfg.source}`),
    body,
    configJson: JSON.stringify(clientCfg).replace(/</g, '\\u003c'),
  };
  // single pass so text inside {{body}} can't be re-substituted
  return tpl.replace(/\{\{(\w+)\}\}/g, (m, k) => (k in fill ? fill[k] : m));
}

async function sectionPages(pdfBuf, ids) {
  const doc = await getDocument({ data: new Uint8Array(pdfBuf), verbosity: 0 }).promise;
  const pages = {};
  for (const id of ids) {
    const dest = await doc.getDestination(id).catch(() => null);
    if (dest) pages[id] = (await doc.getPageIndex(dest[0])) + 1;
  }
  return { pages, numPages: doc.numPages };
}

async function build(browser, cfg) {
  // client-facing fill-in forms use the brand template + AcroForm fields (_template/form.mjs)
  if (cfg.kind === 'form') {
    const { buildForm } = await import('./_template/form.mjs');
    return buildForm(browser, cfg, { HERE, REPO, BUILD_DIR });
  }
  const t0 = Date.now();
  fs.mkdirSync(BUILD_DIR, { recursive: true });
  const htmlPath = path.join(BUILD_DIR, `${cfg.name}.html`);
  fs.writeFileSync(htmlPath, renderHtml(cfg));

  const page = await browser.newPage();
  page.on('console', (m) => m.type() === 'error' && console.warn('  [chrome]', m.text()));
  await page.goto(pathToFileURL(htmlPath).href, { waitUntil: 'networkidle0', timeout: 60000 });
  await page.addScriptTag({ path: path.join(HERE, '_template/transform.js') });
  const report = await page.evaluate(() => window.__reportTransform());
  const fontsOk = await page.evaluate(async () => {
    const want = ['400 12px "Inter"', '700 12px "Inter"', '700 12px "Playfair Display"', '500 12px "IBM Plex Mono"'];
    await Promise.all(want.map((f) => document.fonts.load(f).catch(() => null)));
    await document.fonts.ready;
    return want.map((f) => [f, document.fonts.check(f)]);
  });
  for (const [f, ok] of fontsOk) if (!ok) console.warn(`  ! font not loaded: ${f} (offline? falling back)`);
  if (report.problems.length) {
    console.error(`  ✗ config problems:\n   - ${report.problems.join('\n   - ')}`);
    if (!process.argv.includes('--force')) process.exit(2);
  }

  const pdfOpts = { preferCSSPageSize: true, printBackground: true, outline: true, tagged: true, timeout: 120000 };
  const ids = await page.$$eval('.toc-page', (els) => els.map((e) => e.dataset.target));
  // pass 1: measure where each section lands; pass 2: print with real TOC page numbers
  let measured = await sectionPages(await page.pdf(pdfOpts), ids);
  await page.evaluate((p) => window.__setTocPages(p), measured.pages);
  const finalBuf = await page.pdf(pdfOpts);
  const check = await sectionPages(finalBuf, ids);
  const drift = ids.filter((id) => check.pages[id] !== measured.pages[id]);
  if (drift.length) console.warn(`  ! TOC page drift on: ${drift.join(', ')}`);

  // write the HTML with transforms applied, for screen preview/debugging
  fs.writeFileSync(path.join(BUILD_DIR, `${cfg.name}.built.html`), await page.content());
  await page.close();

  const out = path.join(HERE, `${cfg.output || cfg.name}.pdf`);
  fs.writeFileSync(out, finalBuf);
  console.log(`✓ ${path.relative(REPO, out)} — ${check.numPages} pages, ${report.figures} figures, ` +
    `${report.tables} tables, ${report.badges} evidence badges (${((Date.now() - t0) / 1000).toFixed(1)}s)`);
}

const configs = await loadConfigs(process.argv.slice(2));
if (!fs.existsSync(CHROME)) { console.error(`Chrome not found at ${CHROME}; set CHROME_PATH`); process.exit(1); }
const browser = await puppeteer.launch({ executablePath: CHROME, headless: true, args: ['--font-render-hinting=none'] });
try {
  for (const cfg of configs) await build(browser, cfg);
} finally {
  await browser.close();
}
