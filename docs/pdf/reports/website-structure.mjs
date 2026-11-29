/* Report config: Website structure plan.
 * Source (read-only): docs/plans/website-structure.md
 *
 * RULE: every slug, label, price and claim in the visuals below is copied from the source markdown
 * (section noted beside each dataset). Wireframes are block-level structure only, NOT the brand:
 * they use the neutral report palette, and copper marks the "Book on SQUIRE" action.
 *
 * badgeTokens is off: in this doc "U" is a persona (Atascocita / Kingwood Upgrader), not "unverified".
 */
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { C, figure, text, defs, svgRoot } from '../_template/viz.mjs';

const SRC = fileURLToPath(new URL('../../plans/website-structure.md', import.meta.url));
const MD = readFileSync(SRC, 'utf8');

/* ------------------------------------------------------------------ data ---- */

// § 1.1 Sitemap tree. st: L = launch (phase 1) · P1b = phase 1 once its content gate is met ·
// C = conditional (not published or in the sitemap until the gate passes) · section = menu anchor.
const ROOT = { en: '/', es: '/es/', st: 'L' };
const SERVICES = { en: '/services/', es: '/es/servicios/', st: 'L', kids: [
  { en: '#eyebrows', es: '#cejas', st: 'section', note: 'menu section' },
  { en: '/services/haircuts/', es: '/es/servicios/cortes/', st: 'P1b' },
  { en: '/services/fades/', es: '/es/servicios/degradados/', st: 'P1b' },
  { en: '/services/haircut-beard/', es: '/es/servicios/corte-y-barba/', st: 'P1b' },
  { en: '/services/kids-haircuts/', es: '/es/servicios/cortes-para-ninos/', st: 'P1b', note: 'launch if dad + son steps confirmed' },
  { en: '/services/beard-grooming/', es: '/es/servicios/barba/', st: 'C' },
  { en: '/services/line-up/', es: '/es/servicios/delineado/', st: 'C' },
] };
const TOP = [
  { en: '/book/', es: '/es/reservar/', st: 'L' },
  { en: '/visit/', es: '/es/visitanos/', st: 'L' },
  { en: '/about/', es: '/es/nosotros/', st: 'P1b' },
  { en: '/gallery/', es: '/es/galeria/', st: 'P1b' },
  { en: '/reviews/', es: '/es/opiniones/', st: 'P1b' },
  { en: '/faq/', es: '/es/preguntas-frecuentes/', st: 'P1b' },
];
const AREAS = { en: '/areas/', note: 'C, none at launch · no index page', kids: [
  { en: '/areas/atascocita/', es: '/es/zonas/atascocita/', st: 'C' },
  { en: '/areas/spring/', es: '/es/zonas/spring/', st: 'C' },
  { en: '/areas/kingwood/', es: '/es/zonas/kingwood/', st: 'C' },
  { en: '/areas/north-houston-iah/', es: '/es/zonas/norte-houston-iah/', st: 'C' },
] };
const PAGES = [ROOT, SERVICES, ...SERVICES.kids, ...TOP, ...AREAS.kids].filter((p) => p.st !== 'section');
// § 1.1 bullet 3: URLs deliberately not created
const NOT_CREATED = ['/locations/humble/', '/team/', '/blog/', '/pricing/'];
// § 1.2 Menu sheet (☰), in order
const MENU = ['Services', 'Kids & Family', 'Gallery', 'About Johnny', 'Visit', 'Book on SQUIRE', 'Call', 'Directions'];

// § 2 Page-by-page wireframe outlines. k = block kind (drawing only); p = persona column where the
// source gives one (R Regular · D Family Dad · B Boricua / Caribbean Loyalist · U Upgrader).
const WF = {
  home: { title: 'Home', slug: '/ · /es/', sec: '§ 2.1', blocks: [
    { l: '1 Hero', k: 'hero', p: 'R, B' }, { l: '2 Real work strip', k: 'strip', p: 'R, B, U' },
    { l: '3 Prices at a glance', k: 'cards', p: 'R, U' }, { l: '4 Kids & Family', k: 'textbtn', p: 'D' },
    { l: '5 Meet Johnny', k: 'portrait', p: 'B, R' }, { l: '6 Evening booking band', k: 'band', p: 'R, U' },
    { l: '7 Plan your visit', k: 'map', p: 'All' }, { l: '8 Reviews', k: 'quotes', p: 'R, U' },
    { l: '9 FAQ (short)', k: 'faq', p: 'All' }, { l: '10 Footer', k: 'footer' },
  ] },
  services: { title: 'Services menu', slug: '/services/ · /es/servicios/', sec: '§ 2.2', blocks: [
    { l: '1 Header + H1', k: 'h1', p: 'R, U' }, { l: '2 Adult menu table', k: 'table', p: 'R, U' },
    { l: '3 Line Up vs Shape Up', k: 'compare', p: 'U, R' }, { l: '4 Kids', k: 'row', p: 'D' },
    { l: '5 Quick services', k: 'list', p: 'R' }, { l: '6 Booking policies', k: 'text', p: 'All' },
    { l: '7 Not offered (one line)', k: 'line' }, { l: '8 Book band + footer', k: 'bandfoot' },
  ] },
  detail: { title: 'Service detail', slug: 'haircuts · fades · haircut-beard', sec: '§ 2.3', blocks: [
    { l: 'Breadcrumb', k: 'line' }, { l: 'H1 [Service] in Humble + chip + Book', k: 'h1chip' },
    { l: 'Is this for you?', k: 'text' }, { l: 'What’s included & price', k: 'row' },
    { l: 'Real examples (3–6 photos)', k: 'strip' }, { l: 'Compare options', k: 'compare' },
    { l: 'Before you come', k: 'text' }, { l: 'Questions (2–4)', k: 'faq' },
    { l: 'Book with Johnny card', k: 'portrait' }, { l: 'Footer', k: 'footer' },
  ] },
  kids: { title: 'Kids', slug: '/services/kids-haircuts/', sec: '§ 2.4', blocks: [
    { l: '1 H1 + Ages 5–15 · 30 min · $33', k: 'h1chip', p: 'D' }, { l: '2 Book for you and your son', k: 'steps', p: 'D' },
    { l: '3 What to expect', k: 'textphoto', p: 'D' }, { l: '4 Back-to-school / Saturdays', k: 'band', p: 'D' },
    { l: '5 Questions → footer', k: 'faqfoot' },
  ] },
  book: { title: 'Book', slug: '/book/ · /es/reservar/', sec: '§ 2.5', bar: 'call-dir', blocks: [
    { l: '1 H1 + Book on SQUIRE', k: 'h1', p: 'All' }, { l: '2 Pick your service', k: 'list' },
    { l: '3 Book with your barber', k: 'barbers', p: 'R' }, { l: '4 Booking for two?', k: 'textbtn', p: 'D' },
    { l: '5 How SQUIRE works (2 steps)', k: 'phone' }, { l: '6 Trouble booking?', k: 'actions', p: 'All' },
    { l: '7 Policies', k: 'text' },
  ] },
  visit: { title: 'Visit', slug: '/visit/ · /es/visitanos/', sec: '§ 2.6', blocks: [
    { l: 'H1 Visit … in Humble', k: 'h1' }, { l: 'Address + Directions + Call', k: 'actions' },
    { l: 'Static map image (linked)', k: 'map' }, { l: 'Hours table, today highlighted', k: 'table' },
    { l: 'Exterior & entrance + parking', k: 'textphoto' }, { l: 'Coming from nearby', k: 'list', p: 'U' },
    { l: 'Book band', k: 'band' },
  ] },
  about: { title: 'About', slug: '/about/ · /es/nosotros/', sec: '§ 2.7', blocks: [
    { l: 'H1 Meet Johnny Cuevas', k: 'line' }, { l: 'Portrait + Book with Johnny', k: 'portrait', p: 'B, R' },
    { l: 'Approved story', k: 'text' }, { l: 'How Johnny works (3)', k: 'list' },
    { l: 'Johnny’s work grid', k: 'grid' }, { l: 'The shop', k: 'textphoto' },
    { l: 'Other barbers (if confirmed)', k: 'barbers' }, { l: 'Book band', k: 'band' },
  ] },
};

// § 3 Conversion design: booking flow
const ENTRY = ['Maps or Google search (phone, often ~10 PM)', 'Instagram / Facebook in-app browser'];
const ANSWERS = ['the price', 'what’s included', 'who cuts', 'where the shop is'];
const LANDINGS = [
  ['/ · /es/', 'Book on SQUIRE → shop'], ['Service page', 'deep-links that service'], ['/about/', 'Johnny’s SQUIRE profile'],
  ['/book/', 'Pick your service · your barber'],
];
const CTA_LOCATIONS = ['header', 'hero', 'service', 'footer', 'booking_page', 'sticky ⚑'];
const SQUIRE_STEPS = ['choose service and time', 'confirm with your phone number'];
const DAD_SON = [
  ['Book your cut first', 'Book Dad’s cut (Hair Cut)'],
  ['Book Kids Cutz for the slot right after yours, same barber', 'Book Kids Cutz'],
  ['Running into trouble? Call us and we’ll line them up', 'Call'],
];
const DAD_SON_ENTRIES = ['Home Kids section', 'Menu kids row', '/book/ “Booking for two?”', 'FAQ'];

// § 6 asset checklist: ★ items block launch (counted from the markdown itself)
const STAR_ITEMS = MD.split('\n').filter((l) => /^- \[ \] ★/.test(l)).map((l) => l.replace(/^- \[ \] ★\s*/, ''));

// § 2 "Copy / photos needed" + § 6 checklist: what each P1b / C page waits on
const P1B_GATES = [
  ['/services/kids-haircuts/', 'Owner confirms dad + son steps (SQUIRE test); guardian-consent kid photos'],
  ['/services/haircuts/', '3 process photos: towel → cut → razor detail → finish'],
  ['/services/fades/', 'Our own photos labelled by barber; Johnny reviews the answers'],
  ['/services/haircut-beard/', 'Line Up vs Shape Up before/after pairs'],
  ['/about/', 'Johnny bio (★) and portrait; heritage wording approved'],
  ['/gallery/', 'Consented photos; no AI or stock images, ever'],
  ['/reviews/', 'Permission for each quote; verified Google review link / QR'],
  ['/faq/', 'Owner-approved answers (walk-in policy pending)'],
];
const C_GATES = [
  ['/services/beard-grooming/ · /services/line-up/', 'SEO plan gates'],
  ['/areas/ (4 areas)', 'Area gate; until then nearby copy lives in /visit/'],
];
const LATER = [
  'Blog stays P2 (SEO plan backlog J)',
  'Mobile hi-fi designs: Home, Services, Kids, Book, Visit (EN + ES)',
  'Component specs and states (default, hover, focus, active, disabled)',
  'Design review of built pages before launch',
];

/* -------------------------------------------------------------- helpers ---- */

function wrap(str, maxW, size, k = 0.53) {
  const max = Math.max(6, Math.floor(maxW / (size * k)));
  const out = [];
  let line = '';
  for (const w of String(str).split(/\s+/)) {
    if ((line + ' ' + w).trim().length > max && line) { out.push(line); line = w; } else line = (line + ' ' + w).trim();
  }
  if (line) out.push(line);
  return out;
}
const lines = (x, y, arr, lh, o) => arr.map((l, i) => text(x, y + i * lh, l, o)).join('');
const rect = (x, y, w, h, a = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" ${a}/>`;
const line = (x1, y1, x2, y2, a = '') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" ${a}/>`;
const chip = (x, y, label, o = {}) => {
  const size = o.size || 7.6, w = o.w || 8 + label.length * size * 0.62;
  return [rect(x, y - 9, w, 13, `rx="2" fill="${o.fill || C.paper}" stroke="${o.stroke || C.ink}" stroke-width="0.8"${o.dash ? ' stroke-dasharray="3 2"' : ''}`) +
    text(x + w / 2, y, label, { size, weight: 700, family: 'mono', fill: o.tf || C.ink, anchor: 'middle' }), w];
};
// status styles (L solid ink, P1b outline, C dashed cream, section dotted)
const ST = {
  L: { box: `fill="${C.ink}" stroke="${C.ink}" stroke-width="1"`, t: C.cream, t2: '#d8cfc0', chip: { fill: C.cream, tf: C.ink, stroke: C.cream } },
  P1b: { box: `fill="${C.paper}" stroke="${C.ink}" stroke-width="1"`, t: C.ink, t2: C.muted, chip: { fill: C.ink, tf: C.cream, stroke: C.ink } },
  C: { box: `fill="${C.cream}" stroke="${C.accent}" stroke-width="1" stroke-dasharray="4 2.5"`, t: C.accent, t2: C.muted, chip: { fill: C.paper, tf: C.accent, stroke: C.accent, dash: true } },
  section: { box: `fill="${C.paper}" stroke="${C.muted}" stroke-width="0.9" stroke-dasharray="1 2"`, t: C.ink2, t2: C.muted },
};
function pageNode(x, y, w, n, h = 30) {
  const s = ST[n.st];
  let o = rect(x, y, w, h, `rx="3" ${s.box}`);
  o += text(x + 6, y + 12, n.en, { size: 8.4, weight: 700, family: 'mono', fill: s.t });
  o += text(x + 6, y + 24, `↔ ${n.es}`, { size: 7.4, family: 'mono', fill: s.t2 });
  if (s.chip) o += chip(x + w - 26, y + 12.5, n.st, { w: 22, size: 7, ...s.chip })[0];
  else if (n.note) o += text(x + w - 6, y + 12, n.note, { size: 7.2, italic: true, fill: C.muted, anchor: 'end' });
  return o;
}

/* --------------------------------------------------------------- visuals ---- */

function glance() {
  const n = (st) => PAGES.filter((p) => p.st === st).length;
  return `<div class="glance">
  <div class="tile accent"><b>${n('L')} + ${n('L')}</b><span>launch pages, EN + ES: home, services, book and visit (§ 1.1)</span></div>
  <div class="tile"><b>${n('P1b')}</b><span>EN pages that join phase 1 once their content gate is met, each with an ES mirror</span></div>
  <div class="tile"><b>${n('C')}</b><span>conditional EN pages, kept out of the sitemap until the SEO plan gate passes</span></div>
  <div class="tile"><b>${STAR_ITEMS.length}</b><span>★ owner items that block launch (§ 6 checklist)</span></div>
</div>`;
}

function sitemapViz() {
  const W = 680, colA = 250, colB = 196, colC = 196, gap = (W - colA - colB - colC) / 2;
  const xA = 0, xB = colA + gap, xC = xB + colB + gap, nh = 30, step = 36;
  let s = defs();
  // root
  const rw = 210, rx = (W - rw) / 2;
  s += pageNode(rx, 0, rw, ROOT, 34);
  s += text(rx + rw - 32, 26, 'owns “barber Humble TX”', { size: 7, fill: '#d8cfc0', anchor: 'end' });
  const busY = 50, top = 66;
  s += line(W / 2, 34, W / 2, busY, `stroke="${C.ink}" stroke-width="1.4"`);
  s += line(xA + 20, busY, xC + 20, busY, `stroke="${C.ink}" stroke-width="1.4"`);
  const head = (x, t, sub, accent) => text(x, top + 2, t, { size: 8, weight: 700, ls: 1, fill: accent ? C.accent : C.ink }) + text(x, top + 13, sub, { size: 7.4, fill: accent ? C.accent : C.muted });
  [xA, xB].forEach((x) => { s += line(x + 20, busY, x + 20, top - 8, `stroke="${C.ink}" stroke-width="1.4"`); });
  s += line(xC + 20, busY, xC + 20, top - 8, `stroke="${C.accent}" stroke-width="1.4" stroke-dasharray="3 2"`);
  s += head(xA, 'MENU & SERVICES', 'menu owns prices; each detail page owns a decision');
  s += head(xB, 'BOOK · VISIT · PROOF · ANSWERS', 'one level below home');
  s += head(xC, 'NEARBY AREAS', AREAS.note, true);
  // column A: services hub + children
  let y = top + 22;
  s += pageNode(xA, y, colA, SERVICES);
  const trunkTop = y + nh;
  SERVICES.kids.forEach((n, i) => {
    const ny = y + step * (i + 1), cx = xA + 14;
    s += `<path d="M ${xA + 7} ${i ? ny - step + nh / 2 : trunkTop} L ${xA + 7} ${ny + nh / 2} L ${cx} ${ny + nh / 2}" fill="none" stroke="${C.rule}" stroke-width="1.1"/>`;
    s += pageNode(cx, ny, colA - 14, n);
  });
  const kidsNote = SERVICES.kids[4];
  const kidsY = y + step * 5;
  s += text(xA + 14 + 6 + kidsNote.en.length * 8.4 * 0.56 + 2, kidsY + 12, '*', { size: 9, weight: 700, fill: C.accent });
  const endA = y + step * (SERVICES.kids.length + 1) + 12;
  s += text(xA, endA - 4, `* Kids: ${kidsNote.note} (§ 1.1)`, { size: 7.2, italic: true, weight: 600, fill: C.accent });
  // column B
  TOP.forEach((n, i) => {
    const ny = y + step * i;
    s += pageNode(xB, ny, colB, n);
    if (n.note) s += text(xB + colB - 32, ny + 24, n.note, { size: 6.8, italic: true, weight: 600, fill: C.accent, anchor: 'end' });
  });
  // column C
  s += rect(xC, y, colC, nh, `rx="3" fill="${C.paper}" stroke="${C.accent}" stroke-width="0.9" stroke-dasharray="1 2"`);
  s += text(xC + 6, y + 12, AREAS.en, { size: 8.4, weight: 700, family: 'mono', fill: C.accent });
  s += text(xC + 6, y + 24, 'folder only, no index page', { size: 7.4, italic: true, fill: C.muted });
  AREAS.kids.forEach((n, i) => {
    const ny = y + step * (i + 1), cx = xC + 14;
    s += `<path d="M ${xC + 7} ${i ? ny - step + nh / 2 : y + nh} L ${xC + 7} ${ny + nh / 2} L ${cx} ${ny + nh / 2}" fill="none" stroke="${C.accent}" stroke-width="1" stroke-dasharray="3 2"/>`;
    s += pageNode(cx, ny, colC - 14, n);
  });
  const cy = y + step * 5 + 4;
  s += lines(xC, cy + 8, wrap('Until an area passes its gate, nearby-area copy lives in a /visit/ section: “Coming from Atascocita, Kingwood, Spring or IAH?”', colC, 7.4), 9.5, { size: 7.4, fill: C.accent });
  // not created + menu order, under column B / C
  const ny0 = y + step * TOP.length + 8;
  s += text(xB, ny0 + 6, 'NOT CREATED (would compete with /, /about/, /services/)', { size: 7.2, weight: 700, ls: 0.6, fill: C.ink2 });
  let nx = xB;
  NOT_CREATED.forEach((u) => {
    const [c, w] = chip(nx, ny0 + 22, u, { size: 7, fill: C.paper, stroke: C.rule, tf: C.muted });
    s += c + line(nx + 3, ny0 + 19.5, nx + w - 3, ny0 + 19.5, `stroke="${C.muted}" stroke-width="0.8"`);
    nx += w + 4;
    if (nx > xB + colB + colC) nx = xB;
  });
  // legend + menu row
  const ly = Math.max(endA, cy + 40) + 14;
  let lx = 0;
  const leg = (st, label) => {
    const o = rect(lx, ly - 9, 22, 12, `rx="2" ${ST[st].box}`) + text(lx + 27, ly, label, { size: 7.8, fill: C.ink2 });
    lx += 27 + label.length * 4.3 + 14;
    return o;
  };
  s += leg('L', 'L · launch (phase 1)');
  s += leg('P1b', 'P1b · phase 1 once its content gate is met');
  s += leg('C', 'C · conditional, not in the sitemap');
  s += leg('section', 'menu section, not a URL');
  const my = ly + 22;
  s += text(0, my, 'MOBILE MENU SHEET (☰), IN ORDER', { size: 7.4, weight: 700, ls: 0.8, fill: C.muted });
  let mx = 168;
  MENU.forEach((m, i) => {
    const book = m === 'Book on SQUIRE';
    const [c, w] = chip(mx, my + 1, m, { size: 7, fill: book ? C.accent : C.paper, tf: book ? C.paper : C.ink, stroke: book ? C.accent : C.ink2 });
    s += c; mx += w + 4;
    if (i === MENU.length - 1) { /* end */ }
  });
  return figure({
    kicker: 'Figure 1 · Sitemap tree',
    title: 'Every page, its Spanish twin and when it goes live',
    sub: 'Slugs are the SEO plan §3 slugs, unchanged. Four pages launch in both languages, eight more join phase 1 when their content is ready, and six stay out of the sitemap until a gate passes.',
    svg: svgRoot(W, my + 10, 'Sitemap tree: home, services with seven children, book, visit, about, gallery, reviews, FAQ and four conditional area pages, each with its Spanish slug and launch status', s),
    caption: 'Source: § 1.1 Sitemap tree (legend L / P1b / C, every EN ↔ ES slug) and its bullets (Kids launch condition, no /areas/ index, URLs not created); § 1.2 menu sheet order. “Kids & Family” in the menu links the existing kids URL, so no new URL is created (⚑ Flag 3). All URLs are relative; the domain is pending.',
  });
}

/* ---- wireframes: block-level phone thumbnails (not the brand) ---- */
const BLOCK_H = { hero: 54, strip: 30, cards: 36, textbtn: 22, portrait: 30, band: 22, map: 30, quotes: 28, faq: 26, footer: 18,
  h1: 24, table: 34, compare: 30, row: 18, list: 26, text: 20, line: 12, bandfoot: 30, h1chip: 28, steps: 30, textphoto: 28,
  faqfoot: 34, barbers: 26, phone: 34, actions: 20, grid: 34 };
function drawBlock(k, x, y, w, h) {
  const g = `fill="${C.cream2}"`, gl = `fill="${C.rule}"`, btn = (bx, by, bw, bh = 7) => rect(bx, by, bw, bh, `rx="1.5" fill="${C.accent}"`);
  const photo = (px, py, pw, ph) => rect(px, py, pw, ph, `${g}`) + line(px, py, px + pw, py + ph, `stroke="${C.paper}" stroke-width="0.6"`) + line(px + pw, py, px, py + ph, `stroke="${C.paper}" stroke-width="0.6"`);
  const tl = (tx, ty, tw, n = 2) => Array.from({ length: n }, (_, i) => rect(tx, ty + i * 4, i === n - 1 ? tw * 0.6 : tw, 1.8, gl)).join('');
  switch (k) {
    case 'hero': return photo(x, y, w, h - 20) + rect(x + 4, y + h - 17, w * 0.75, 3.5, `fill="${C.ink}"`) + btn(x + 4, y + h - 10, w * 0.45) + rect(x + 8 + w * 0.45, y + h - 10, w * 0.3, 7, `rx="1.5" fill="none" stroke="${C.ink2}" stroke-width="0.6"`);
    case 'strip': return [0, 1, 2, 3].map((i) => photo(x + i * ((w + 3) / 4), y, (w + 3) / 4 - 3, h - 2)).join('');
    case 'cards': return [0, 1, 2].map((i) => { const cw = (w - 6) / 3, cx = x + i * (cw + 3); return rect(cx, y, cw, h - 1, `fill="${C.paper}" stroke="${C.rule}" stroke-width="0.7"`) + tl(cx + 3, y + 4, cw - 6, 3) + rect(cx + 3, y + 17, cw * 0.5, 3, `fill="${C.accentSoft}"`) + btn(cx + 3, y + h - 10, cw - 6, 6); }).join('');
    case 'textbtn': return tl(x, y + 2, w, 2) + btn(x, y + h - 9, w * 0.5);
    case 'portrait': return `<circle cx="${x + 12}" cy="${y + h / 2}" r="${h / 2 - 2}" ${g}/>` + tl(x + 28, y + 4, w - 28, 3) + btn(x + 28, y + h - 9, w * 0.45);
    case 'band': return rect(x - 4, y, w + 8, h, `fill="${C.cream}"`) + tl(x, y + 4, w * 0.8, 1) + btn(x, y + h - 10, w * 0.5);
    case 'map': return rect(x, y, w, h - 2, `fill="${C.cream}" stroke="${C.rule}" stroke-width="0.6"`) + line(x, y + h * 0.6, x + w, y + h * 0.3, `stroke="${C.paper}" stroke-width="2"`) + `<circle cx="${x + w / 2}" cy="${y + h / 2 - 2}" r="3" fill="${C.ink}"/>`;
    case 'quotes': return [0, 1].map((i) => rect(x + i * (w / 2 + 1), y, w / 2 - 2, h - 2, `fill="${C.paper}" stroke="${C.rule}" stroke-width="0.7"`) + tl(x + i * (w / 2 + 1) + 3, y + 4, w / 2 - 8, 3) + rect(x + i * (w / 2 + 1) + 3, y + h - 8, 12, 3, `fill="${C.ink2}"`)).join('');
    case 'faq': case 'faqfoot': { const n = k === 'faq' ? 4 : 3; let o = ''; for (let i = 0; i < n; i++) o += rect(x, y + i * 6, w, 4.5, `fill="${C.paper}" stroke="${C.rule}" stroke-width="0.6"`) + text(x + w - 4, y + i * 6 + 4, '+', { size: 5, fill: C.muted, anchor: 'end' }); return k === 'faqfoot' ? o + rect(x - 4, y + h - 16, w + 8, 16, `fill="${C.ink}"`) : o; }
    case 'footer': return rect(x - 4, y, w + 8, h, `fill="${C.ink}"`) + btn(x, y + 5, w * 0.35, 6) + rect(x + w * 0.4, y + 6, w * 0.5, 1.6, `fill="${C.muted}"`) + rect(x + w * 0.4, y + 10, w * 0.35, 1.6, `fill="${C.muted}"`);
    case 'h1': return rect(x, y + 2, w * 0.85, 4, `fill="${C.ink}"`) + tl(x, y + 9, w * 0.7, 1) + btn(x, y + h - 9, w * 0.5);
    case 'h1chip': return rect(x, y + 2, w * 0.85, 4, `fill="${C.ink}"`) + rect(x, y + 10, w * 0.5, 5, `rx="2" fill="${C.accentSoft}"`) + btn(x, y + h - 9, w * 0.5);
    case 'table': { let o = rect(x, y, w, 5, `fill="${C.ink2}"`); for (let i = 1; i < 5; i++) o += rect(x, y + i * 6.5, w, 5, `fill="${i % 2 ? C.paper : C.cream}" stroke="${C.rule}" stroke-width="0.4"`); return o; }
    case 'compare': return photo(x, y, w / 2 - 2, h - 10) + photo(x + w / 2 + 2, y, w / 2 - 2, h - 10) + tl(x, y + h - 7, w / 2 - 4, 1) + tl(x + w / 2 + 2, y + h - 7, w / 2 - 4, 1);
    case 'row': return rect(x, y, w, h - 3, `fill="${C.paper}" stroke="${C.rule}" stroke-width="0.7"`) + tl(x + 3, y + 4, w * 0.55, 2) + btn(x + w - 30, y + 4, 26, 7);
    case 'list': { let o = ''; for (let i = 0; i < 4; i++) o += `<circle cx="${x + 2}" cy="${y + 3 + i * 6}" r="1.4" fill="${C.ink2}"/>` + rect(x + 6, y + 2 + i * 6, w * 0.6, 1.8, gl) + (k === 'list' && i < 4 ? '' : ''); return o; }
    case 'text': return tl(x, y + 2, w, 4);
    case 'line': return rect(x, y + 3, w * 0.6, 2.4, `fill="${C.ink2}"`);
    case 'bandfoot': return rect(x - 4, y, w + 8, 12, `fill="${C.cream}"`) + btn(x, y + 3, w * 0.5, 6) + rect(x - 4, y + 13, w + 8, h - 13, `fill="${C.ink}"`);
    case 'steps': return [0, 1, 2].map((i) => `<circle cx="${x + 4}" cy="${y + 4 + i * 9}" r="3.4" fill="${C.ink}"/>` + text(x + 4, y + 6 + i * 9, String(i + 1), { size: 5, weight: 700, fill: C.paper, anchor: 'middle' }) + rect(x + 11, y + 3 + i * 9, w * 0.38, 1.8, gl) + (i < 2 ? btn(x + w * 0.58, y + 1 + i * 9, w * 0.4, 6) : rect(x + w * 0.58, y + 1 + i * 9, w * 0.4, 6, `rx="1.5" fill="none" stroke="${C.ink2}" stroke-width="0.6"`))).join('');
    case 'textphoto': return tl(x, y + 2, w * 0.55, 4) + photo(x + w * 0.62, y, w * 0.38, h - 3);
    case 'barbers': return [0, 1].map((i) => { const bx = x + i * (w / 2 + 1); return rect(bx, y, w / 2 - 2, h - 2, `fill="${C.paper}" stroke="${C.rule}" stroke-width="0.7"`) + `<circle cx="${bx + 7}" cy="${y + 8}" r="4.5" ${g}/>` + rect(bx + 14, y + 6, w / 2 - 20, 1.8, gl) + btn(bx + 3, y + h - 10, w / 2 - 8, 6); }).join('');
    case 'phone': return rect(x + w / 2 - 12, y, 24, h - 2, `rx="3" fill="${C.paper}" stroke="${C.ink2}" stroke-width="0.7"`) + rect(x + w / 2 - 9, y + 4, 18, 10, g) + tl(x, y + 4, w / 2 - 18, 2) + text(x, y + h - 6, '→ leaves our site', { size: 5.4, italic: true, fill: C.accent });
    case 'actions': return rect(x, y + 1, w * 0.3, 7, `rx="1.5" fill="none" stroke="${C.ink2}" stroke-width="0.6"`) + rect(x + w * 0.33, y + 1, w * 0.3, 7, `rx="1.5" fill="none" stroke="${C.ink2}" stroke-width="0.6"`) + tl(x, y + 12, w * 0.7, 1);
    case 'grid': { let o = ''; for (let r = 0; r < 2; r++) for (let c = 0; c < 3; c++) o += photo(x + c * (w / 3), y + r * 16, w / 3 - 2, 14); return o; }
    default: return '';
  }
}
function phone(x, y, pw, wf, minH) {
  const pad = 7, lab = 9;
  let inner = '', yy = y + 26;
  wf.blocks.forEach((b) => {
    const h = BLOCK_H[b.k];
    inner += text(x + pad, yy + 6.5, b.l, { size: 6.4, weight: 700, fill: C.ink });
    if (b.p) inner += text(x + pw - pad, yy + 6.5, b.p, { size: 5.8, weight: 600, family: 'mono', fill: C.muted, anchor: 'end' });
    inner += drawBlock(b.k, x + pad, yy + lab, pw - pad * 2, h);
    yy += lab + h + 5;
  });
  // sticky bar (§ 3.2): Call · Directions · Book on SQUIRE; /book/ shows Call · Directions only
  const bh = 14, ph = Math.max(minH || 0, yy - y + bh + 8);
  const by = y + ph - bh - 4, bw = pw - 8;
  let bar = rect(x + 4, by, bw, bh, `rx="2" fill="${C.paper}" stroke="${C.ink}" stroke-width="0.7"`);
  if (wf.bar === 'call-dir') {
    bar += text(x + 4 + bw * 0.25, by + 9.5, 'Call', { size: 6, weight: 700, anchor: 'middle' }) + text(x + 4 + bw * 0.75, by + 9.5, 'Directions', { size: 6, weight: 700, anchor: 'middle' });
  } else {
    bar += text(x + 4 + bw * 0.11, by + 9.5, 'Call', { size: 5.8, weight: 700, anchor: 'middle' }) + text(x + 4 + bw * 0.33, by + 9.5, 'Directions', { size: 5.8, weight: 700, anchor: 'middle' });
    bar += rect(x + 4 + bw * 0.44 + 1, by + 2, bw * 0.56 - 3, bh - 4, `rx="1.5" fill="${C.accent}"`) + text(x + 4 + bw * 0.72, by + 9.5, 'BOOK ON SQUIRE', { size: 5.6, weight: 800, fill: C.paper, anchor: 'middle' });
  }
  let o = rect(x, y, pw, ph, `rx="10" fill="${C.paper}" stroke="${C.ink}" stroke-width="1.3"`);
  o += text(x + pad, y + 12, wf.title, { size: 8.6, weight: 700, fill: C.ink }) + text(x + pw - pad, y + 12, wf.sec, { size: 6.6, family: 'mono', fill: C.accent, anchor: 'end' });
  o += text(x + pad, y + 20, wf.slug, { size: 6, family: 'mono', fill: C.muted });
  o += line(x, y + 23, x + pw, y + 23, `stroke="${C.rule}" stroke-width="0.6"`);
  return [o + inner + bar, ph];
}
const PHONE_LEGEND = () => {
  let s = '';
  s += rect(0, 0, 18, 7, `rx="1.5" fill="${C.accent}"`) + text(24, 6.5, 'Book on SQUIRE (or per-service / per-barber Book)', { size: 7.4, fill: C.ink2 });
  s += rect(250, 0, 18, 7, `fill="${C.cream2}"`) + line(250, 0, 268, 7, `stroke="${C.paper}"`) + line(268, 0, 250, 7, `stroke="${C.paper}"`) + text(274, 6.5, 'real photo slot (never stock)', { size: 7.4, fill: C.ink2 });
  s += text(410, 6.5, 'R D B U = personas the block serves', { size: 7.4, family: 'mono', fill: C.muted });
  return s;
};
function wireframesViz(keys, n, title, sub, caption) {
  const W = 680, gap = 16, pw = (W - gap * (keys.length - 1)) / keys.length;
  const heights = keys.map((k) => phone(0, 0, pw, WF[k])[1]);
  const H = Math.max(...heights);
  let s = defs() + `<g transform="translate(0 0)">${PHONE_LEGEND()}</g>`;
  keys.forEach((k, i) => { s += phone(i * (pw + gap), 18, pw, WF[k], H)[0]; });
  return figure({
    kicker: `Figure ${n} · Wireframe thumbnails`,
    title, sub,
    svg: svgRoot(W, H + 22, `Block-level phone wireframes: ${keys.map((k) => WF[k].title).join(', ')}`, s),
    caption,
  });
}

function flowViz() {
  const W = 680;
  let s = defs();
  s += `<defs><marker id="arr" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 L8 4 L0 8 z" fill="${C.ink}"/></marker>` +
    `<marker id="arrc" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 L8 4 L0 8 z" fill="${C.accent}"/></marker></defs>`;
  const cols = [{ x: 0, w: 128, t: 'ARRIVES' }, { x: 152, w: 190, t: 'ON OUR SITE' }, { x: 366, w: 130, t: 'ONE TAP' }, { x: 520, w: 160, t: 'LEAVES FOR SQUIRE' }];
  cols.forEach((c, i) => {
    s += text(c.x, 10, c.t, { size: 8, weight: 700, ls: 1.2, fill: i === 3 ? C.accent : C.ink });
  });
  s += line(0, 16, W, 16, `stroke="${C.ink}" stroke-width="1.4"`);
  // entry
  ENTRY.forEach((e, i) => {
    const y = 28 + i * 52;
    s += rect(0, y, 128, 42, `rx="4" fill="${i ? C.paper : C.cream}" stroke="${C.ink2}" stroke-width="0.9"${i ? ' stroke-dasharray="3 2"' : ''}`);
    s += lines(8, y + 16, wrap(e, 112, 8.2), 10.5, { size: 8.2, weight: i ? 400 : 700 });
  });
  s += lines(0, 146, wrap('⚑ Isa to test whether SQUIRE breaks inside in-app browsers', 128, 7.2), 9, { size: 7.2, italic: true, fill: C.accent });
  // on-site
  const ox = 152;
  s += rect(ox, 28, 190, 160, `rx="4" fill="${C.paper}" stroke="${C.ink}" stroke-width="1"`);
  s += text(ox + 8, 42, 'Answers before the tap:', { size: 8, weight: 700, fill: C.ink2 });
  ANSWERS.forEach((a, i) => { s += text(ox + 8 + (i % 2) * 92, 56 + Math.floor(i / 2) * 12, `✓ ${a}`, { size: 8, fill: C.ink }); });
  LANDINGS.forEach(([p, d], i) => {
    const y = 88 + i * 24;
    s += rect(ox + 8, y, 174, 20, `rx="3" fill="${C.cream}"`);
    s += text(ox + 14, y + 13, p, { size: 7.8, weight: 700, family: 'mono' }) + text(ox + 176, y + 13, d, { size: 7.2, fill: C.ink2, anchor: 'end' });
  });
  for (let i = 0; i < 2; i++) s += line(130, 49 + i * 52, ox - 2, 70 + i * 30, `stroke="${C.ink}" stroke-width="1.1" marker-end="url(#arr)"`);
  // CTA
  const cx = 366;
  s += rect(cx, 40, 130, 32, `rx="4" fill="${C.accent}"`);
  s += text(cx + 65, 55, 'BOOK ON SQUIRE', { size: 9.4, weight: 800, fill: C.paper, anchor: 'middle' });
  s += text(cx + 65, 66, 'ES: Reserva en SQUIRE', { size: 7.2, fill: C.paper, anchor: 'middle' });
  s += line(ox + 192, 100, cx - 2, 58, `stroke="${C.ink}" stroke-width="1.3" marker-end="url(#arr)"`);
  s += text(cx, 88, 'Above the fold on every page; again', { size: 7.4, fill: C.ink2 });
  s += text(cx, 98, 'after prices, in the Book band and footer;', { size: 7.4, fill: C.ink2 });
  s += text(cx, 108, 'sticky bar once the hero button scrolls off.', { size: 7.4, fill: C.ink2 });
  s += text(cx, 124, 'squire_booking_click · cta_location:', { size: 7, weight: 700, family: 'mono', fill: C.ink });
  let lx = cx, ly = 138;
  CTA_LOCATIONS.forEach((c) => {
    const flag = c.includes('⚑');
    const [ch, w] = chip(lx, ly, c, { size: 6.6, fill: flag ? C.accentSoft : C.paper, stroke: flag ? C.accent : C.ink2, tf: flag ? C.accent : C.ink, dash: flag });
    if (lx + w > cx + 134) { lx = cx; ly += 16; s += chip(lx, ly, c, { size: 6.6, fill: flag ? C.accentSoft : C.paper, stroke: flag ? C.accent : C.ink2, tf: flag ? C.accent : C.ink, dash: flag })[0]; lx += w + 3; } else { s += ch; lx += w + 3; }
  });
  // SQUIRE
  const sx = 520;
  s += rect(sx, 28, 160, 120, `rx="4" fill="${C.cream}" stroke="${C.accent}" stroke-width="1" stroke-dasharray="4 2.5"`);
  s += text(sx + 8, 42, 'SQUIRE (same tab)', { size: 8.4, weight: 700, fill: C.accent });
  SQUIRE_STEPS.forEach((t, i) => {
    const y = 54 + i * 32;
    s += `<circle cx="${sx + 18}" cy="${y + 10}" r="8" fill="${C.ink}"/>` + text(sx + 18, y + 13.5, String(i + 1), { size: 9, weight: 700, fill: C.paper, anchor: 'middle' });
    s += lines(sx + 32, y + 8, wrap(t, 120, 8.4), 10, { size: 8.4, weight: 600 });
  });
  s += lines(sx + 8, 128, wrap('No SQUIRE iframe or widget; label always says SQUIRE', 144, 7.2), 9, { size: 7.2, italic: true, fill: C.ink2 });
  s += line(cx + 132, 56, sx - 2, 56, `stroke="${C.accent}" stroke-width="1.5" marker-end="url(#arrc)"`);
  // side actions
  const ay = 200;
  s += line(0, ay - 6, W, ay - 6, `stroke="${C.rule}" stroke-width="0.8"`);
  s += text(0, ay + 6, 'SEPARATE ACTIONS (kept apart from booking clicks)', { size: 7.6, weight: 700, ls: 0.8, fill: C.muted });
  const side = [['Call', 'tel: link · click_to_call', 'plain text number on desktop'], ['Directions', 'Google Maps, verified pin · directions_click', 'static map image, no iframe']];
  side.forEach(([a, b, c], i) => {
    const x = i * 344, y = ay + 14;
    s += rect(x, y, 336, 26, `rx="3" fill="${C.paper}" stroke="${C.ink2}" stroke-width="0.8"`);
    s += text(x + 8, y + 16, a, { size: 9, weight: 700 }) + text(x + 70, y + 11, b, { size: 7.6, family: 'mono' }) + text(x + 70, y + 21, c, { size: 7.4, fill: C.muted });
  });
  // dad + son path
  const dy = ay + 58;
  s += rect(0, dy, W, 110, `rx="4" fill="${C.cream}"`);
  s += text(10, dy + 15, 'DAD + SON PATH · /services/kids-haircuts/#dad-and-son', { size: 8, weight: 700, ls: 0.8, fill: C.ink });
  s += text(W - 10, dy + 15, 'a scheduling use case, not a bundle or discount', { size: 7.4, italic: true, fill: C.accent, anchor: 'end' });
  s += text(10, dy + 31, 'Entry points:', { size: 7.4, weight: 700, fill: C.ink2 });
  let ex = 70;
  DAD_SON_ENTRIES.forEach((e) => { const [c, w] = chip(ex, dy + 31, e, { size: 6.6, fill: C.paper, stroke: C.ink2 }); s += c; ex += w + 4; });
  const stw = (W - 20 - 2 * 18) / 3;
  DAD_SON.forEach(([t, b], i) => {
    const x = 10 + i * (stw + 18), y = dy + 42;
    s += rect(x, y, stw, 46, `rx="3" fill="${C.paper}" stroke="${C.ink2}" stroke-width="0.8"`);
    s += `<circle cx="${x + 11}" cy="${y + 11}" r="7" fill="${C.ink}"/>` + text(x + 11, y + 14, String(i + 1), { size: 8, weight: 700, fill: C.paper, anchor: 'middle' });
    s += lines(x + 23, y + 11, wrap(t, stw - 28, 7.6), 9.2, { size: 7.6, fill: C.ink });
    const isCall = b === 'Call';
    const bw = 8 + b.length * 4.6;
    s += rect(x + 23, y + 31, bw, 11, `rx="2" fill="${isCall ? C.paper : C.accent}" stroke="${isCall ? C.ink2 : C.accent}" stroke-width="0.8"`) + text(x + 23 + bw / 2, y + 39.2, b, { size: 7, weight: 700, fill: isCall ? C.ink : C.paper, anchor: 'middle' });
    if (i < 2) s += line(x + stw + 2, y + 23, x + stw + 16, y + 23, `stroke="${C.ink}" stroke-width="1.1" marker-end="url(#arr)"`);
  });
  s += text(10, dy + 102, 'If SQUIRE supports multi-guest booking, steps 1–2 become one “Book for 2” link. Total shown as information: “Dad’s cut + Kids Cutz = $76”.', { size: 7.4, fill: C.ink2 });
  return figure({
    kicker: 'Figure 5 · User journey and booking flow',
    title: 'From a 10 PM search to SQUIRE in one tap',
    sub: 'Every page answers price, inclusions, barber and location, then hands off to SQUIRE with a tagged Book link. Call and Directions stay separate actions so they are measured apart from booking clicks.',
    svg: svgRoot(W, dy + 112, 'Booking flow: visitor arrives from Maps, Google or an in-app browser, lands on a page that answers price, inclusions, barber and location, taps Book on SQUIRE, then chooses a service and time and confirms on SQUIRE; side actions Call and Directions; dad and son three-step path', s),
    caption: 'Source: design goal line (top of doc); § 3.1 “Book on SQUIRE” everywhere (placement, labels, cta_location values, ⚑ sticky); § 3.2 sticky bar; § 3.4 dad + son path (steps, entry points, $76 total as information); § 3.5 click-to-call and directions; § 2.5 “How SQUIRE works (2 steps)”; § 7 in-app browser test and no SQUIRE iframe. Step wording is final only after the owner tests SQUIRE.',
  });
}

function scopeViz() {
  const W = 680, colW = (W - 3 * 12) / 4, top = 30;
  let s = defs();
  const heads = [['LAUNCH · L', 'Phase 1, both languages', 'L'], ['PHASE 1 · P1b', 'When its content gate is met', 'P1b'], ['CONDITIONAL · C', 'Not in the sitemap until gated in', 'C'], ['NEXT / LATER', 'Design and content after review', null]];
  heads.forEach(([t, sub, st], i) => {
    const x = i * (colW + 12);
    s += rect(x, 0, colW, 24, `rx="3" ${st ? ST[st].box : `fill="${C.paper}" stroke="${C.ink2}" stroke-width="1" stroke-dasharray="1 2"`}`);
    s += text(x + 8, 11, t, { size: 8.2, weight: 700, ls: 0.8, fill: st ? ST[st].t : C.ink2 });
    s += text(x + 8, 20.5, sub, { size: 7, fill: st === 'L' ? '#d8cfc0' : C.muted });
  });
  // L column
  let y = top;
  const L = PAGES.filter((p) => p.st === 'L');
  L.forEach((p) => { s += pageNode(0, y, colW, p, 30); y += 35; });
  const why = ['Visit is launch-critical: “where is it?” is a top mobile question and it owns directions (⚑ Flag 4).', 'Kids ships with launch if the owner confirms the dad + son steps.'];
  y += 2;
  why.forEach((t) => { const ln = wrap(t, colW - 4, 7.4); s += lines(0, y + 8, ln, 9.4, { size: 7.4, fill: C.ink2 }); y += ln.length * 9.4 + 5; });
  let maxY = y;
  // P1b column
  const x1 = colW + 12;
  y = top;
  P1B_GATES.forEach(([u, g]) => {
    const ln = wrap(g, colW - 12, 7.2), h = 16 + ln.length * 9;
    s += rect(x1, y, colW, h, `rx="3" ${ST.P1b.box}`);
    s += text(x1 + 6, y + 11, u, { size: 7.6, weight: 700, family: 'mono' });
    s += lines(x1 + 6, y + 21, ln, 9, { size: 7.2, fill: C.ink2 });
    y += h + 4;
  });
  maxY = Math.max(maxY, y);
  // C column
  const x2 = 2 * (colW + 12);
  y = top;
  C_GATES.forEach(([u, g]) => {
    const ul = wrap(u, colW - 12, 7.6, 0.6), ln = wrap(g, colW - 12, 7.2), h = 8 + ul.length * 10 + ln.length * 9 + 4;
    s += rect(x2, y, colW, h, `rx="3" ${ST.C.box}`);
    s += lines(x2 + 6, y + 11, ul, 10, { size: 7.6, weight: 700, family: 'mono', fill: C.accent });
    s += lines(x2 + 6, y + 11 + ul.length * 10, ln, 9, { size: 7.2, fill: C.ink2 });
    y += h + 4;
  });
  y += 4;
  s += text(x2, y + 6, 'Never created:', { size: 7.4, weight: 700, fill: C.ink2 });
  y += 12;
  NOT_CREATED.forEach((u) => { s += text(x2, y + 6, u, { size: 7.4, family: 'mono', fill: C.muted }) + line(x2, y + 3.5, x2 + u.length * 4.45, y + 3.5, `stroke="${C.muted}" stroke-width="0.7"`); y += 10; });
  maxY = Math.max(maxY, y);
  // later column
  const x3 = 3 * (colW + 12);
  y = top;
  LATER.forEach((t) => {
    const ln = wrap(t, colW - 14, 7.6);
    s += `<circle cx="${x3 + 4}" cy="${y + 5}" r="2" fill="${C.ink2}"/>` + lines(x3 + 11, y + 8, ln, 9.6, { size: 7.6, fill: C.ink });
    y += ln.length * 9.6 + 6;
  });
  maxY = Math.max(maxY, y);
  // launch blockers strip (★ items, counted from § 6)
  let by = maxY + 10;
  s += line(0, by, W, by, `stroke="${C.ink}" stroke-width="1"`);
  by += 14;
  s += text(0, by, `★ ${STAR_ITEMS.length} OWNER ITEMS BLOCK LAUNCH (§ 6)`, { size: 8, weight: 700, ls: 0.8, fill: C.accent });
  const short = STAR_ITEMS.map((t) => t.split(/[;:(]| plus | and how/)[0].replace(/\*\*/g, '').trim());
  const half = Math.ceil(short.length / 2);
  short.forEach((t, i) => {
    const x = i < half ? 0 : W / 2, yy = by + 14 + (i % half) * 11.5;
    s += text(x, yy, `★ ${t}`, { size: 7.6, fill: C.ink });
  });
  const H = by + 14 + half * 11.5;
  return figure({
    kicker: 'Figure 2 · Phase 1 vs later scope',
    title: 'What launches, what waits for content, and what stays gated',
    sub: 'Launch is four bilingual pages. The other phase-1 pages are ready to build but go live only when the owner’s real photos, bio, permissions and answers arrive.',
    svg: svgRoot(W, H, 'Scope board: four launch pages, eight phase-1 pages with the content each waits on, conditional service and area pages, next design steps, and the list of owner items that block launch', s),
    caption: 'Source: § 1.1 legend and bullets; § 2 “Copy / photos needed” and page outlines (P1b gates, wording shortened); § 5.2 blog stays P2; § 6 owner checklist (★ items, counted from the markdown and shortened to their first clause); § 7 “Design handoff next”; § 8 Flag 4. No dates are given in the source, so none are shown.',
  });
}

/* ---------------------------------------------------------------- config ---- */

export default {
  source: 'docs/plans/website-structure.md',
  output: 'website-structure',
  title: 'Website Structure Plan',
  kicker: 'Plan · Website UX',
  subtitle: 'Sitemap, page wireframes, booking flow, brand direction and build notes for P.R. Barber Studio’s bilingual, mobile-first site.',
  date: 'November 29, 2026',
  preparedByHtml: 'Avery, Brand &amp; Web Design (plan and report layout)<br>Morgan, CEO (review)<br>Isa, Engineering (build owner)',
  sourceLineHtml: '<code>docs/plans/website-structure.md</code><br>Prepared Nov 28, 2026',
  coverNoteHtml: 'Status legend: <b>L</b> launch (phase 1) · <b>P1b</b> phase 1 once its content gate is met · <b>C</b> conditional. Persona key: <b>R</b> Regular · <b>D</b> Family Dad · <b>B</b> Boricua / Caribbean Loyalist · <b>U</b> Atascocita / Kingwood Upgrader (personas are ICP hypotheses). Wireframes are block-level structure, <b>not the final brand</b>; this report uses a neutral template. Every URL is a proposed relative path from the SEO plan, and the domain is pending. Nothing here is approved public copy.',
  runningHead: 'P.R. Barber Studio · Website Structure Plan',
  runningHeadRight: 'Plan Nov 28, 2026 · Internal',
  runningFoot: 'Source: docs/plans/website-structure.md · Figures use only data in the source',
  tocDepth: 3,
  numberSections: false, // source headings are already numbered "1." … "8."
  badgeTokens: false, // "U" is a persona letter here, not "unverified"
  pageBreakBefore: [
    '2. Page-by-page wireframe outlines',
    '3. Conversion design',
    '4. Brand direction',
    '5. How our pages beat the ranked competitors',
    '6. Owner content and asset checklist',
    '7. Technical notes for Isa',
  ],
  callouts: [],
  autoCallouts: [
    { match: '^Design goal in one line', kind: 'decision', label: 'Design goal' },
    { match: '^Launch minimum', kind: 'note', label: 'Launch minimum' },
    { match: '^Guardrail', kind: 'limits', label: 'Guardrail' },
  ],
  inserts: [
    { heading: '1. Sitemap and navigation', where: 'before-heading', html: glance() },
    { heading: '1.1 Sitemap tree', where: 'start', html: sitemapViz() },
    { heading: '2. Page-by-page wireframe outlines', where: 'start', html: wireframesViz(['home', 'services', 'detail', 'kids'], 3,
      'Home, menu, service detail and kids, block by block',
      'Section order and labels come from the § 2 outlines. Copper marks every Book action; the sticky bar (§ 3.2) sits at the bottom of each phone.',
      'Source: § 2.1 Home (10 sections), § 2.2 Services (8), § 2.3 service-detail shared order, § 2.4 Kids (5); persona letters from each table’s Persona column; § 3.2 sticky bar. Block heights are schematic, not measured layouts. Wireframes use the neutral report palette, not the brand; photo slots are for the owner’s real photos only.') },
    { heading: '2.5 Book: /book/ and /es/reservar/ (owns "book P.R. Barber Studio")', where: 'before-heading', html: wireframesViz(['book', 'visit', 'about'], 4,
      'Book, visit and about, block by block',
      'The book page is the handoff, so its sticky bar shows Call and Directions only. Visit holds the nearby-area copy until an area page passes its gate.',
      'Source: § 2.5 Book (7 sections), § 2.6 Visit, § 2.7 About; § 3.2 (bar on /book/ shows Call · Directions only). Gallery, reviews, FAQ and area pages reuse these patterns (§ 2.8–2.11) and are not drawn. Schematic only, not the brand.') },
    { heading: '3. Conversion design', where: 'start', html: flowViz() },
    { heading: '2. Page-by-page wireframe outlines', where: 'before-heading', html: scopeViz() },
  ],
  tables: {
    0: { className: 'compact', widths: ['4%', '13%', '33%', '20%', '20%', '10%'] },
    1: { className: 'compact', widths: ['4%', '15%', '33%', '20%', '18%', '10%'] },
    2: { className: 'compact', widths: ['14%', '50%', '36%'] },
    3: { className: 'compact', widths: ['18%', '12%', '30%', '40%'] },
    4: { className: 'compact', widths: ['30%', '30%', '40%'] },
    5: { className: 'compact', widths: ['30%', '30%', '40%'] },
    6: { className: 'compact', widths: ['45%', '55%'] },
    7: { className: 'compact', widths: ['30%', '70%'] },
  },
};
