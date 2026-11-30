/* Client-facing fill-in form builder (the "form" variant of build.mjs).
 *
 * Used when a reports/<name>.mjs config has `kind: 'form'`. Unlike the internal report look
 * (_template/report.*), forms use the P.R. Barber Studio brand ("Espresso & Cream",
 * docs/design/design-system.md): Outfit + Jost, cream/espresso, CTA red only as a small accent.
 *
 * Pipeline
 *   questionnaire markdown (read-only) ──parse──▶ model (sections → questions → blocks)
 *   ──render──▶ _template/form.html (+ form.css) ──headless Chrome──▶ _template/form.js paginates
 *   the blocks into fixed US-Letter pages (so no question is split from its answer space) and
 *   reports every answer box / checkbox rectangle ──page.pdf──▶ pdf-lib adds real AcroForm text
 *   fields + checkboxes at those rectangles ──▶ docs/pdf/<output>.pdf
 *
 * Markdown conventions it understands (see docs/content/owner-questionnaire.md):
 *   ## N. Section title           → section (paragraphs under it = section intro)
 *   ### ID · Title · MUST|SHOULD|NICE → question
 *   - **Answer type:** …  - **What we have now:** …
 *   - Options: ☐ a ☐ b · Label: ☐ Yes ☐ No     (☐ groups split by " · "; "______" = write-in)
 *   | tables |  (empty cell → text field, ☐ cell → checkbox, "OK, or correct it" column → ✓ + correct-to)
 * Everything from `stopAt` (default "## Appendix") on is ignored.
 */
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { createRequire } from 'node:module';
import { marked } from 'marked';
import { PDFDocument, StandardFonts, rgb } from 'pdf-lib';

const require = createRequire(import.meta.url);
const { createCanvas, loadImage } = require('@napi-rs/canvas');

const PX_TO_PT = 0.75;           // Chrome prints 96 css px per inch; PDF uses 72 pt per inch
const PAGE_H_PT = 792;           // US Letter 612 × 792 pt

const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const inline = (s = '') => marked.parseInline(String(s), { gfm: true });
const slug = (s) => String(s).toLowerCase().replace(/<[^>]+>/g, '').replace(/[^a-z0-9]+/g, ' ').trim().split(' ').slice(0, 6).join(' ');

/* ------------------------------------------------------------------ parse ---- */

export function parseQuestionnaire(md, { stopAt = '## Appendix' } = {}) {
  const cut = md.indexOf(stopAt);
  const lines = (cut >= 0 ? md.slice(0, cut) : md).split('\n');
  const model = { title: '', intro: [], sections: [], closing: '' };
  let section = null, q = null, inIntro = false;
  let buf = [];

  const flushQ = () => { if (q) q.blocks = parseBlocks(buf, q); buf = []; };
  for (const raw of lines) {
    const line = raw.replace(/\s+$/, '');
    let m;
    if ((m = line.match(/^# (.+)/))) { model.title = m[1]; continue; }
    if (line.startsWith("## Why")) { inIntro = true; continue; }
    if ((m = line.match(/^## (\d+)\. (.+)/))) {
      flushQ(); q = null; inIntro = false;
      section = { num: +m[1], title: m[2], intro: [], questions: [] };
      model.sections.push(section);
      continue;
    }
    if ((m = line.match(/^### ([A-Z]-\d{2}) · (.+?) · (MUST|SHOULD|NICE)$/))) {
      flushQ();
      q = { id: m[1], title: m[2], prio: m[3], answerType: '', current: '', blocks: [] };
      section.questions.push(q);
      continue;
    }
    if (line === '---') { if (inIntro) inIntro = false; continue; }
    if (/^\*Thank you/.test(line)) { flushQ(); q = null; model.closing = line.replace(/^\*|\*$/g, ''); continue; }
    if (inIntro) { model.intro.push(line); continue; }
    if (q) buf.push(line);
    else if (section && line.trim()) section.intro.push(line);
  }
  flushQ();
  return model;
}

function parseBlocks(lines, q) {
  const blocks = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    let m;
    if (!line.trim()) { i++; continue; }
    if (line.startsWith('|')) {
      const rows = [];
      while (i < lines.length && lines[i].startsWith('|')) rows.push(lines[i++]);
      blocks.push(parseTable(rows));
      continue;
    }
    if ((m = line.match(/^- \*\*Answer type:\*\* (.+)/))) { q.answerType = m[1]; i++; continue; }
    if ((m = line.match(/^- \*\*What we have now:\*\* (.+)/))) { q.current = m[1]; i++; continue; }
    if ((m = line.match(/^- Options: (.+)/))) { blocks.push({ type: 'choices', groups: parseChoiceLine(m[1]) }); i++; continue; }
    if ((m = line.match(/^- ☐ (.+)/))) {
      const items = [];
      while (i < lines.length && (m = lines[i].match(/^- ☐ (.+)/))) { items.push(m[1]); i++; }
      blocks.push({ type: 'checklist', items });
      continue;
    }
    if ((m = line.match(/^- (.+)/)) && (/☐/.test(m[1]) || /_{3,}/.test(m[1]))) { blocks.push({ type: 'choices', groups: parseChoiceLine(m[1]) }); i++; continue; }
    if (/^\d+\. /.test(line)) {
      const items = [];
      while (i < lines.length && (m = lines[i].match(/^\d+\. (.+)/))) { items.push(m[1]); i++; }
      blocks.push({ type: 'ol', items });
      continue;
    }
    if (/^- /.test(line)) {
      const items = [];
      while (i < lines.length && (m = lines[i].match(/^- (.+)/)) && !/^\*\*(Answer type|What we have now)/.test(m[1])) { items.push(m[1]); i++; }
      blocks.push({ type: 'ul', items });
      continue;
    }
    if (/☐/.test(line)) { blocks.push({ type: 'choices', groups: parseChoiceLine(line), para: true }); i++; continue; }
    blocks.push({ type: 'p', text: line });
    i++;
  }
  return blocks;
}

function parseChoiceLine(s) {
  return s.split(' · ').map((g) => {
    const k = g.indexOf('☐');
    if (k < 0) {                                   // "Label: ______" → write-in only
      return { label: g.replace(/_{3,}/g, '').replace(/[:\s]+$/, ''), items: [], writeIn: true };
    }
    const label = g.slice(0, k).trim().replace(/:$/, '');
    const items = g.slice(k).split('☐').map((t) => t.trim()).filter(Boolean).map((t) => {
      const fill = /_{3,}/.test(t);
      return { text: t.replace(/_{3,}/g, '').replace(/[:\s]+$/, '').trim(), fill };
    });
    return { label, items };
  });
}

function parseTable(rows) {
  const cells = (r) => r.replace(/^\|/, '').replace(/\|$/, '').split('|').map((c) => c.trim());
  const head = cells(rows[0]);
  const body = rows.slice(2).map(cells);
  return { type: 'table', head, body };
}

/* ------------------------------------------------------------------ render ---- */

class Fields {
  constructor() { this.names = new Set(); }
  name(qid, label) {
    const base = `${qid} ${slug(label) || 'answer'}`.trim();
    let n = base, k = 2;
    while (this.names.has(n)) n = `${base} ${k++}`;
    this.names.add(n);
    return n;
  }
}

const CHECK = (name) => `<span class="cb" data-field="check" data-name="${esc(name)}"></span>`;
const LINE = (name, cls = '') => `<span class="ln ${cls}" data-field="text" data-name="${esc(name)}"></span>`;
const BOX = (name, lines) => `<div class="box" style="height:${lines * 24 + 8}px" data-field="text" data-multi="1" data-name="${esc(name)}"></div>`;

function renderChoices(groups, qid, F, { para } = {}) {
  return groups.map((g) => {
    if (g.writeIn) return `<div class="row row--line"><span class="row__label">${inline(g.label)}</span>${LINE(F.name(qid, g.label))}</div>`;
    const opts = g.items.map((it) => {
      const nm = F.name(qid, `${g.label} ${it.text}`);
      const fill = it.fill ? LINE(F.name(qid, `${it.text} write in`), 'ln--inline') : '';
      return `<span class="opt">${CHECK(nm)}<span class="opt__t">${inline(it.text)}</span>${fill}</span>`;
    }).join('');
    const lab = g.label ? `<span class="row__label${para ? ' row__label--para' : ''}">${inline(g.label)}</span>` : '';
    return `<div class="row row--choices${para ? ' row--para' : ''}">${lab}<span class="opts">${opts}</span></div>`;
  }).join('');
}

function renderTable(t, qid, F, opt = {}) {
  let head = [...t.head];
  let body = t.body.map((r) => [...r]);
  const okIdx = head.findIndex((h) => /^OK, or correct/i.test(h));
  if (okIdx >= 0) {                                      // "confirm ✓ / correct to ___"
    head.splice(okIdx, 1, '✓ OK', 'Or correct it to');
    body = body.map((r) => { r.splice(okIdx, 1, '☐', ''); return r; });
  }
  const widths = opt.widths || [];
  const cols = head.map((h, i) => `<col${widths[i] ? ` style="width:${widths[i]}"` : ''}>`).join('');
  const th = head.map((h) => `<th>${h === '✓ OK' ? '<span class="tick-ico"></span>OK' : inline(h)}</th>`).join('');
  const tr = body.map((r, ri) => {
    const rowName = slug(r[0]) || `row ${ri + 1}`;
    return `<tr>${r.map((c, ci) => {
      const colName = slug(head[ci]);
      if (c === '☐') return `<td class="td--cb">${CHECK(F.name(qid, `${rowName} ${colName}`))}</td>`;
      if (c === '') return `<td class="td--in">${LINE(F.name(qid, `${rowName} ${colName}`), 'ln--cell')}</td>`;
      return `<td>${inline(c)}</td>`;
    }).join('')}</tr>`;
  }).join('');
  return `<table class="ftable${opt.className ? ' ' + opt.className : ''}"><colgroup>${cols}</colgroup><thead><tr>${th}</tr></thead><tbody>${tr}</tbody></table>`;
}

/* Answer-area spec rows (config `answers[ID]`):
 *   { yn: 'Label' }                    label + ☐ Yes ☐ No
 *   { checks: ['a','b'], label? }      checkbox row (a trailing ':' on an item adds a write-in)
 *   { line: 'Label' }                  one-line write-in
 *   { text: 'Label', lines: n }        multi-line box
 *   { send: 'What to send' }           "send separately" note
 *   { see: 'html' }                    small pointer (may contain <span data-ref="id"></span>)
 */
function renderAnswerRows(rows, qid, F) {
  return rows.map((r) => {
    if (r.yn) {
      const a = F.name(qid, `${r.yn} yes`), b = F.name(qid, `${r.yn} no`);
      return `<div class="row row--yn"><span class="row__label">${inline(r.yn)}</span><span class="opts"><span class="opt">${CHECK(a)}<span class="opt__t">Yes</span></span><span class="opt">${CHECK(b)}<span class="opt__t">No</span></span></span></div>`;
    }
    if (r.checks) {
      const groups = [{ label: r.label || '', items: r.checks.map((t) => ({ text: t.replace(/:$/, ''), fill: /:$/.test(t) })) }];
      return renderChoices(groups, qid, F);
    }
    if (r.line) return `<div class="row row--line"><span class="row__label">${inline(r.line)}</span>${LINE(F.name(qid, r.line))}</div>`;
    if (r.text) return `<div class="row row--box"><span class="row__label">${inline(r.text)}</span>${BOX(F.name(qid, r.text), r.lines || 3)}</div>`;
    if (r.send) return `<div class="send"><span class="send__ico"></span><span><b>Send separately:</b> ${inline(r.send)}</span></div>`;
    if (r.see) return `<div class="see">${r.see}</div>`;
    return '';
  }).join('');
}

function defaultAnswer(q) {
  const t = q.answerType.toLowerCase();
  if (t.includes('long text')) return [{ text: 'Your answer', lines: 10 }];
  if (t.startsWith('link')) return [{ line: 'Link' }];
  if (t.includes('short text')) return [{ text: 'Your answer', lines: 3 }];
  if (t.startsWith('yes/no')) return [{ yn: 'Your answer' }];
  return [];
}

const PRIO = {
  MUST: '<span class="prio prio--must">MUST · Needed for launch</span>',
  SHOULD: '<span class="prio prio--should">SHOULD</span>',
  NICE: '<span class="prio prio--nice">NICE</span>',
};

function renderQuestion(q, cfg, F) {
  const tableOpts = (cfg.tables || {})[q.id] || {};
  // "What we have now" sits after the question text, before the first tick box / table
  const firstInput = q.blocks.findIndex((b) => ['choices', 'checklist', 'table'].includes(b.type));
  const cutAt = firstInput < 0 ? q.blocks.length : firstInput;
  const renderBlock = (b) => {
    if (b.type === 'p') return `<p>${inline(b.text)}</p>`;
    if (b.type === 'ol') return `<ol>${b.items.map((t) => `<li>${inline(t)}</li>`).join('')}</ol>`;
    if (b.type === 'ul') return `<ul class="defs">${b.items.map((t) => `<li>${inline(t)}</li>`).join('')}</ul>`;
    if (b.type === 'checklist') return `<div class="checklist">${b.items.map((t) => `<div class="opt opt--block">${CHECK(F.name(q.id, t))}<span class="opt__t">${inline(t)}</span></div>`).join('')}</div>`;
    if (b.type === 'choices') return renderChoices(b.groups, q.id, F, { para: b.para });
    if (b.type === 'table') return renderTable(b, q.id, F, tableOpts);
    return '';
  };
  const now = q.current
    ? `<div class="now"><span class="now__k">What we have now</span><span class="now__v">${inline(q.current)}</span></div>` : '';
  const content = q.blocks.slice(0, cutAt).map(renderBlock).join('') + now + q.blocks.slice(cutAt).map(renderBlock).join('');
  const spec = (cfg.answers || {})[q.id] || defaultAnswer(q);
  const hint = (cfg.hints || {})[q.id];
  return `<article class="blk q q--${q.prio.toLowerCase()}" id="q-${q.id}">
    <header class="q__head"><span class="q__id">${q.id}</span><h3 class="q__title">${inline(q.title)}</h3>${PRIO[q.prio]}</header>
    <div class="q__body">${content}${hint ? `<div class="see">${hint}</div>` : ''}</div>
    <div class="q__ans">${renderAnswerRows(spec, q.id, F)}</div>
  </article>`;
}

function renderPhotoSheet(cfg, F) {
  const ps = cfg.photoSheet;
  const tiles = (group) => group.photos.map((p) => {
    const fields = (p.fields || []).map((f) => {
      if (f.checks) return `<div class="tile__row">${f.label ? `<span class="tile__k">${esc(f.label)}</span>` : ''}${f.checks.map((c) => `<span class="opt">${CHECK(F.name(`Photo ${p.n}`, `${f.label || ''} ${c}`))}<span class="opt__t">${esc(c)}</span></span>`).join('')}</div>`;
      if (f.line) return `<div class="tile__row tile__row--line"><span class="tile__k">${esc(f.line)}</span>${LINE(F.name(`Photo ${p.n}`, f.line))}</div>`;
      return '';
    }).join('');
    return `<figure class="tile${p.ai ? ' tile--ai' : ''}">
      <div class="tile__img"><img src="${p.src}" alt=""><span class="tile__n">${p.n}</span>${p.ai ? '<span class="tile__ai">AI-edited</span>' : ''}</div>
      <figcaption><span class="tile__label">${esc(p.label)}</span>${p.note ? `<span class="tile__note">${esc(p.note)}</span>` : ''}</figcaption>
      ${fields}
    </figure>`;
  }).join('');
  const groups = ps.groups.map((g, gi) => {
    // each group = a heading block + one block per row of 4 tiles (so pagination never splits a tile)
    const rows = [];
    for (let i = 0; i < g.photos.length; i += 4) rows.push({ ...g, photos: g.photos.slice(i, i + 4) });
    return `<div class="blk photos__h${gi === 0 ? '' : ''}" data-keep-next="1"><h3>${esc(g.title)}</h3>${g.intro ? `<p>${g.intro}</p>` : ''}</div>` +
      rows.map((r) => `<div class="blk tiles">${tiles(r)}</div>`).join('');
  }).join('');
  return `<div class="blk sec sec--photos" id="photos" data-break-before="1" data-keep-next="1">
      <p class="sec__eyebrow">${esc(ps.eyebrow)}</p><h2 class="sec__title">${esc(ps.title)}</h2>
      <p class="sec__intro">${ps.intro}</p></div>${groups}`;
}

function renderBody(model, cfg, F) {
  const total = model.sections.length;
  return model.sections.map((s) => {
    const intro = s.intro.map((p) => `<p class="sec__intro">${inline(p)}</p>`).join('');
    const extra = (cfg.sectionNotes || {})[s.num] ? `<p class="sec__intro sec__intro--see">${cfg.sectionNotes[s.num]}</p>` : '';
    const head = `<div class="blk sec" id="sec-${s.num}" data-keep-next="1"${s.num > 1 && (cfg.sectionBreaks || []).includes(s.num) ? ' data-break-before="1"' : ''}>
        <p class="sec__eyebrow">Section ${s.num} of ${total}</p><h2 class="sec__title">${esc(s.title)}</h2>${intro}${extra}</div>`;
    const qs = s.questions.map((q) => renderQuestion(q, cfg, F)).join('');
    const photos = cfg.photoSheet && cfg.photoSheet.afterSection === s.num ? renderPhotoSheet(cfg, F) : '';
    return head + qs + photos;
  }).join('') + (model.closing ? `<div class="blk closing"><span class="flag-lg"></span><p>${inline(model.closing)}</p></div>` : '');
}

/* Intro markdown → {why paragraphs, how-long, how-to bullets, photos, priority table} */
function splitIntro(lines) {
  const out = { why: [], howLong: '', howTo: [], photos: '', prioRows: [] };
  let mode = 'why';
  for (const l of lines) {
    if (!l.trim()) continue;
    let m;
    if ((m = l.match(/^\*\*How long it takes:\*\* (.+)/))) { out.howLong = m[1]; continue; }
    if (/^\*\*How to answer:\*\*/.test(l)) { mode = 'howto'; continue; }
    if ((m = l.match(/^\*\*How to send photos:\*\* (.+)/))) { out.photos = m[1]; mode = ''; continue; }
    if (/^\*\*Priority tags\*\*/.test(l)) { mode = 'prio'; continue; }
    if (mode === 'prio') { if ((m = l.match(/^\| \*\*(\w+)\*\* \| (.+) \|$/))) out.prioRows.push([m[1], m[2]]); continue; }
    if (mode === 'howto' && (m = l.match(/^- (.+)/))) { out.howTo.push(m[1]); continue; }
    if (mode === 'why') out.why.push(l);
  }
  return out;
}

function renderFront(model, cfg) {
  const I = splitIntro(model.intro);
  const musts = model.sections.flatMap((s) => s.questions.filter((q) => q.prio === 'MUST').map((q) => ({ ...q, sec: s })));
  const c = cfg.cover;
  const cover = `<section class="page page--fixed page--cover">
    <div class="cover__top">
      <div class="brand"><span class="brand__word">P.R. Barber Studio</span><span class="flag"></span></div>
      <p class="cover__eyebrow">${esc(c.eyebrow)}</p>
      <h1 class="cover__title">${esc(cfg.title)}</h1>
      <p class="cover__for">${esc(c.preparedFor)}</p>
      <div class="cover__curve"></div>
    </div>
    <div class="stripe"></div>
    <div class="cover__body">
      <div class="cover__col">
        <p class="eyebrow">Why we're asking</p>
        ${I.why.map((p) => `<p>${inline(p)}</p>`).join('')}
        <p class="eyebrow">How long it takes</p>
        <p>${inline(I.howLong)}</p>
      </div>
      <div class="cover__col cover__col--card">
        <p class="eyebrow">How to send it back</p>
        <ol class="steps">${c.returnSteps.map((s) => `<li>${s}</li>`).join('')}</ol>
        <p class="cover__small"><b>Photos:</b> ${inline(I.photos)}</p>
      </div>
    </div>
    <div class="cover__foot"><span>${esc(c.footLeft)}</span><span>${esc(c.footRight)}</span></div>
  </section>`;

  const howto = `<section class="page page--fixed page--front" id="howto">
    <div class="front">
      <p class="eyebrow">Before you start</p>
      <h2 class="front__title">How to answer</h2>
      <ul class="howto">${I.howTo.map((t) => `<li>${inline(t)}</li>`).join('')}</ul>
      <div class="howto__fill">${c.fillTips}</div>
      <p class="eyebrow eyebrow--gap">What the tags mean</p>
      <table class="legend">${I.prioRows.map(([k, v]) => `<tr><td>${PRIO[k]}</td><td>${inline(v)}</td></tr>`).join('')}</table>
      <p class="eyebrow eyebrow--gap">What's inside</p>
      <ol class="toc">
        <li class="toc__row toc__row--hl"><span>Top priorities: the ${musts.length} questions that hold up launch</span><span class="toc__dots"></span><span class="toc__pg" data-ref="priorities"></span></li>
        ${model.sections.map((s) => `<li class="toc__row"><span><b>${s.num}.</b> ${esc(s.title)}</span><span class="toc__dots"></span><span class="toc__pg" data-ref="sec-${s.num}"></span></li>` +
          (cfg.photoSheet && cfg.photoSheet.afterSection === s.num ? `<li class="toc__row toc__row--sub"><span>${esc(cfg.photoSheet.title)}</span><span class="toc__dots"></span><span class="toc__pg" data-ref="photos"></span></li>` : '')).join('')}
      </ol>
    </div>
  </section>`;

  const prio = `<section class="page page--fixed page--front" id="priorities">
    <div class="front">
      <p class="eyebrow">Start here</p>
      <h2 class="front__title">Top priorities</h2>
      <p class="front__lead">${c.prioritiesLead.replace('{n}', musts.length)}</p>
      <table class="prios"><thead><tr><th>#</th><th>Question</th><th>Section</th><th>Page</th></tr></thead><tbody>
        ${musts.map((q) => `<tr><td class="prios__id">${q.id}</td><td>${inline(q.title)}</td><td class="prios__sec">${esc(q.sec.title)}</td><td class="prios__pg"><span data-ref="q-${q.id}"></span></td></tr>`).join('')}
      </tbody></table>
      <p class="front__after">${c.prioritiesAfter}</p>
    </div>
  </section>`;
  return { html: cover + howto + prio, musts };
}

/* ------------------------------------------------------------------ images ---- */

async function prepImages(cfg, REPO, BUILD_DIR) {
  if (!cfg.photoSheet) return;
  const dir = path.join(BUILD_DIR, `${cfg.name}-img`);
  fs.mkdirSync(dir, { recursive: true });
  const W = 360, H = 450;                                 // 4:5 thumbnails, ~2× the printed tile size
  for (const g of cfg.photoSheet.groups) for (const p of g.photos) {
    const src = path.join(REPO, p.file);
    if (!fs.existsSync(src)) throw new Error(`photo not found: ${p.file}`);
    const out = path.join(dir, `photo-${String(p.n).padStart(2, '0')}.jpg`);
    const img = await loadImage(fs.readFileSync(src));
    const s = Math.max(W / img.width, H / img.height);
    const sw = W / s, sh = H / s;
    const fy = p.focusY ?? 0.4;                            // vertical focus (0 top … 1 bottom)
    const sx = (img.width - sw) / 2, sy = Math.max(0, Math.min(img.height - sh, (img.height - sh) * fy));
    const c = createCanvas(W, H);
    c.getContext('2d').drawImage(img, sx, sy, sw, sh, 0, 0, W, H);
    fs.writeFileSync(out, await c.encode('jpeg', 80));
    p.src = pathToFileURL(out).href;
  }
}

/* ------------------------------------------------------------------ build ---- */

export async function buildForm(browser, cfg, { HERE, REPO, BUILD_DIR }) {
  const t0 = Date.now();
  const md = fs.readFileSync(path.join(REPO, cfg.source), 'utf8');
  const model = parseQuestionnaire(md, cfg);
  const F = new Fields();
  await prepImages(cfg, REPO, BUILD_DIR);

  const problems = [];
  const ids = model.sections.flatMap((s) => s.questions.map((q) => q.id));
  for (const k of Object.keys(cfg.answers || {})) if (!ids.includes(k)) problems.push(`answers: no question ${k}`);
  for (const k of Object.keys(cfg.hints || {})) if (!ids.includes(k)) problems.push(`hints: no question ${k}`);

  const front = renderFront(model, cfg);
  const tpl = fs.readFileSync(path.join(HERE, '_template/form.html'), 'utf8');
  const fill = {
    title: esc(cfg.title),
    css: pathToFileURL(path.join(HERE, '_template/form.css')).href,
    front: front.html,
    flow: renderBody(model, cfg, F),
    runLeft: esc(cfg.runningHead || 'P.R. Barber Studio'),
    runRight: esc(cfg.runningHeadRight || ''),
    footLeft: esc(cfg.runningFoot || ''),
  };
  const html = tpl.replace(/\{\{(\w+)\}\}/g, (m, k) => (k in fill ? fill[k] : m));
  fs.mkdirSync(BUILD_DIR, { recursive: true });
  const htmlPath = path.join(BUILD_DIR, `${cfg.name}.html`);
  fs.writeFileSync(htmlPath, html);

  const page = await browser.newPage();
  page.on('console', (m) => m.type() === 'error' && console.warn('  [chrome]', m.text()));
  await page.goto(pathToFileURL(htmlPath).href, { waitUntil: 'networkidle0', timeout: 60000 });
  const fontsOk = await page.evaluate(async () => {
    const want = ['400 12px "Jost"', '500 12px "Jost"', '700 12px "Outfit"', '800 12px "Outfit"'];
    await Promise.all(want.map((f) => document.fonts.load(f).catch(() => null)));
    await document.fonts.ready;
    return want.map((f) => [f, document.fonts.check(f)]);
  });
  for (const [f, ok] of fontsOk) if (!ok) console.warn(`  ! font not loaded: ${f} (offline? falling back)`);
  await page.addScriptTag({ path: path.join(HERE, '_template/form.js') });
  const layout = await page.evaluate(() => window.__formLayout());
  problems.push(...layout.problems);
  if (problems.length) {
    console.error(`  ✗ form problems:\n   - ${problems.join('\n   - ')}`);
    if (!process.argv.includes('--force')) process.exit(2);
  }
  const buf = await page.pdf({ preferCSSPageSize: true, printBackground: true, tagged: true, outline: false, timeout: 120000 });
  fs.writeFileSync(path.join(BUILD_DIR, `${cfg.name}.built.html`), await page.content());
  await page.close();

  /* ---- AcroForm fields at the measured rectangles ---- */
  const pdf = await PDFDocument.load(buf);
  if (pdf.getPageCount() !== layout.pages) problems.push(`page count mismatch: layout ${layout.pages}, pdf ${pdf.getPageCount()}`);
  const form = pdf.getForm();
  const font = await pdf.embedFont(StandardFonts.Helvetica);
  const ink = rgb(0x1c / 255, 0x15 / 255, 0x10 / 255);
  const counts = { text: 0, check: 0 };
  if (cfg.fillable !== false) {
    for (const f of layout.fields) {
      const pg = pdf.getPage(f.page);
      const rect = {
        x: f.x * PX_TO_PT, y: PAGE_H_PT - (f.y + f.h) * PX_TO_PT, width: f.w * PX_TO_PT, height: f.h * PX_TO_PT,
        borderWidth: 0, borderColor: undefined, backgroundColor: undefined, textColor: ink,
      };
      if (f.type === 'check') {
        const cb = form.createCheckBox(f.name);
        cb.addToPage(pg, rect);
        counts.check++;
      } else {
        const tf = form.createTextField(f.name);
        if (f.multi) tf.enableMultiline();
        tf.addToPage(pg, { ...rect, font });
        tf.setFontSize(f.multi ? 10 : (rect.height < 14 ? 8 : 10));
        counts.text++;
      }
    }
    form.updateFieldAppearances(font);
  }
  pdf.setTitle(cfg.title);
  pdf.setAuthor(cfg.author || 'P.R. Barber Studio website team');
  pdf.setSubject(cfg.subject || '');
  pdf.setCreator('docs/pdf/build.mjs (form)');
  pdf.setLanguage('en-US');
  const out = path.join(HERE, `${cfg.output || cfg.name}.pdf`);
  fs.writeFileSync(out, await pdf.save());
  if (problems.length) console.warn(`  ! ${problems.join('; ')}`);
  console.log(`✓ ${path.relative(REPO, out)} — ${layout.pages} pages, ${ids.length} questions, ` +
    `${counts.text} text fields + ${counts.check} checkboxes (${((Date.now() - t0) / 1000).toFixed(1)}s)`);
}
