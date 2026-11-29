/* Report config: SEO / AEO / GEO plan.
 * Source (read-only): docs/plans/seo-plan.md
 *
 * RULE: every slug, query, number, name and claim in the visuals below is copied from the source
 * markdown (section noted beside each dataset). Current P.R. KPI values are "unavailable, not zero"
 * in the source, so baselines stay U (hatched) and are never estimated.
 */
import { C, esc, figure, text, svgBadge, defs, svgRoot } from '../_template/viz.mjs';

/* ------------------------------------------------------------------ data ---- */

// § 3 Keyword → URL map. st: p1 = P1 page · p2 = P2 conditional page · gate = reserved area URL
// (published only if the area gate passes) · anchor = menu subsection, not an indexable URL.
// note = the condition the source attaches to that row (shortened, wording kept).
const HOME = { en: '/', q: 'barber Humble TX', es: '/es/', m: 'Q · B · L' };
const BRANCHES = [
  { title: 'MENU & SERVICES', sub: 'menu owns prices · details own decisions', nodes: [
    { en: '/services/', q: 'haircut prices Humble', es: '/es/servicios/', st: 'p1', m: 'Q · B', hub: true },
    { en: '/services/haircuts/', q: "men's haircut Humble", es: '/es/servicios/cortes/', st: 'p1', m: 'Q · B', note: 'if distinct scope' },
    { en: '/services/fades/', q: 'skin fade Humble', es: '/es/servicios/degradados/', st: 'p1', m: 'Q · B', note: 'after style check' },
    { en: '/services/haircut-beard/', q: 'haircut and beard Humble', es: '/es/servicios/corte-y-barba/', st: 'p1', m: 'Q · B' },
    { en: '/services/kids-haircuts/', q: 'kids haircut Humble', es: '/es/servicios/cortes-para-ninos/', st: 'p1', m: 'Q · B' },
    { en: '/services/beard-grooming/', q: 'beard shaping Humble', es: '/es/servicios/barba/', st: 'p2', m: 'Q · B', note: 'conditional' },
    { en: '/services/line-up/', q: 'line up Humble', es: '/es/servicios/delineado/', st: 'p2', m: 'Q · B', note: 'conditional' },
    { en: '/services/#eyebrows', q: 'eyebrow grooming Humble', es: '/es/servicios/#cejas', st: 'anchor', m: 'B', note: 'section, not URL' },
  ] },
  { title: 'PROOF & TRUST', sub: 'Johnny, real work, attributed reviews', nodes: [
    { en: '/about/', q: 'Johnny Cuevas barber', es: '/es/nosotros/', st: 'p1', m: 'Q · T' },
    { en: '/gallery/', q: 'P.R. Barber Studio haircut photos', es: '/es/galeria/', st: 'p1', m: 'T · B', note: 'consented photos' },
    { en: '/reviews/', q: 'P.R. Barber Studio reviews', es: '/es/opiniones/', st: 'p1', m: 'T · B', note: 'attributable only' },
  ] },
  { title: 'ANSWER & BOOK', sub: 'visit owns address & directions', nodes: [
    { en: '/visit/', q: 'P.R. Barber Studio address', es: '/es/visitanos/', st: 'p1', m: 'L · B' },
    { en: '/faq/', q: 'P.R. Barber Studio FAQ', es: '/es/preguntas-frecuentes/', st: 'p1', m: 'Q · B' },
    { en: '/book/', q: 'book P.R. Barber Studio', es: '/es/reservar/', st: 'p1', m: 'B' },
  ] },
  { title: 'NEARBY AREAS · GATED', sub: 'publish none unless the gate passes', nodes: [
    { en: '/areas/atascocita/', q: 'barber near Atascocita', es: '/es/zonas/atascocita/', st: 'gate', m: 'Q · B · L' },
    { en: '/areas/spring/', q: 'barber near Spring TX 77373', es: '/es/zonas/spring/', st: 'gate', m: 'Q · B · L' },
    { en: '/areas/kingwood/', q: 'barber near Kingwood', es: '/es/zonas/kingwood/', st: 'gate', m: 'Q · B · L' },
    { en: '/areas/north-houston-iah/', q: 'barber near IAH', es: '/es/zonas/norte-houston-iah/', st: 'gate', m: 'Q · B · L' },
  ] },
];
const ALL_NODES = [HOME, ...BRANCHES.flatMap((b) => b.nodes)];

// § 1 "Launch order"
const LAUNCH = ['Facts and instrumentation', 'Bilingual home / menu / visit / booking', 'Distinctive service / kids / Johnny evidence', 'Authority and selective area expansion'];

// § 9 30 / 60 / 90-day targets + § 9 backlog IDs (A–J) + head-term targets paragraph.
// IDs in brackets are Avery's match of each delivery target to its backlog row.
const PERIODS = ['Days 1–30', 'Days 31–60', 'Days 61–90'];
const LANES = [
  { label: 'Deliver', sub: 'backlog IDs', cells: [
    ['A · All live claims owner-approved', 'D · Bilingual home/menu/visit/book complete', 'C · All primary CTAs tested; GA4/GSC/Clarity where authorized', 'G · GBP facts corrected', 'B · Canonical sitemap submitted; URL inspection recorded'],
    ['E · Fade/combo/kids/about evidence; original gallery', 'H · Core citation discrepancies submitted for correction', 'G · ≥90% review responses within 3 business days'],
    ['B · Correct high-impact crawl/UX issues', 'I · At most 1–2 areas, only if gates pass', 'J · One original maintenance guide if demand justifies', 'K · Repeat local/AI samples'],
  ] },
  { label: 'Learn', sub: 'working goals', cells: [
    ['Establish first 28-day Q/B/L/AI baseline', 'No invented growth number', 'Zero wrong-merchant links, duplicate booking events or accidental noindex'],
    ['+10% nonbrand GSC clicks vs first 28 days', 'No decline in organic booking-click rate', 'Seek first accurate AI citations (no minimum)'],
    ['+20% nonbrand clicks', '+15% organic booking-intention sessions', '+5 pp controlled pack top-3 share (provisional)'],
  ] },
  { label: 'barber Humble TX', sub: 'head-term targets', accent: true, cells: [
    ['Home indexed and ranking for the exact term in GSC'],
    ['Top-20 organic'],
    ['Top-10 organic', 'Stretch: page 1 ahead of ≥1 of the four board-listed organic sites', 'Visible in the map pack from the shop’s own location'],
  ], beyond: ['6 months +', 'Beat pack leaders from farther origins (proximity + reviews)'] },
];
// § 6 AI checks + § 7 GBP / review velocity + § 6 llms.txt decision — recurring cadence
const ONGOING = [
  ['Monthly', 'AI checks: 4 prompts × 3 runs on ChatGPT Search, Perplexity, Google AI'],
  ['Weekly', 'GBP accuracy review; neutral Google review requests (8–12/month working pace, no incentives)'],
  ['Optional P2', 'llms.txt experiment only after foundations'],
];

// § 1 "Research completeness and priority baseline" (board-supplied ranks) + § 8 "How we beat
// competitor X" (strength + the P.R. pages named in "Specific response"). Order = § 1 competitive order.
const COMPETITORS = [
  { name: 'Dream Chasers', pack: 4, org: 1, target: true, note: 'Team portfolio, named providers; brand-only title, no meta description', pages: ['/', '/es/', '/services/', '/book/'] },
  { name: "Jeremy's", org: 2, note: 'Dedicated service / FAQ / blog content already exists', pages: ['/services/fades/', '/es/servicios/degradados/'] },
  { name: 'HTX / Houston Barber School', pack: 1, note: 'Real Humble campus; consumer menu / booking not verified', pages: ['/visit/', '/', 'GBP'] },
  { name: 'Styles by Ericka', pack: 2, note: 'Named barber, work examples; missing home H1', pages: ['/', '/about/', '/services/', '/book/'] },
  { name: "The Gentleman's Quarters", pack: 3, note: 'Appointment FAQs; numeric prices unreadable', pages: ['/services/', '/visit/'] },
  { name: 'Elohim', org: 3, note: 'Owned-site content audit incomplete (returned shell)', u: true, pages: ['/', '/services/', '/visit/'] },
  { name: 'The Whisper Chair', org: 4, note: 'Distinct experience, team, FAQs, Square booking', pages: ['/', '/services/', '/book/'] },
];

// § 9 "Access needed for implementation/reporting" (§ 10) — all pending owner access
const ACCESS = ['GA4', 'Search Console', 'Google Business Profile', 'Clarity', 'SQUIRE reporting', 'Domain / hosting + legacy URLs'];
// § 9 Baseline and KPI definitions + 30/60/90 targets + § 5 Core Web Vitals goals.
// src = where the number comes from; gated = needs owner access before a baseline exists.
const KPIS = [
  { name: 'Primary organic booking intention', def: 'Organic sessions with ≥1 squire_booking_click', src: 'GA4', cad: 'Weekly QA · monthly', target: '+15% sessions by day 90; rate ≥ baseline', code: 'B' },
  { name: 'Nonbrand search discovery', def: 'GSC clicks / impressions by mapped cluster, EN & ES apart', src: 'GSC', cad: 'Equal 28-day windows', target: '+10% clicks day 60 · +20% day 90', code: 'Q' },
  { name: 'CTR and search position', def: 'Query / page / device CTR and GSC average position', src: 'GSC', cad: 'Monthly', target: 'Head term: indexed d30 · top-20 d60 · top-10 d90', code: 'Q' },
  { name: 'Local visibility', def: 'Pack top-3 share at fixed origins 77338 · 77396 · 77373 · 77073 · 77346 · 77339', src: 'On-location check', cad: 'Monthly', target: '+5 pp pack top-3 share (provisional)', code: 'L' },
  { name: 'GBP and Google reviews', def: 'Profile actions; new Google review count; reply timeliness', src: 'GBP', cad: 'Monthly', target: '≥90% replies in 3 business days; count goal set at day 90', code: 'L' },
  { name: 'AI evidence', def: 'Sampled mentions / citations and correct facts, exact cited URLs', src: 'Manual protocol', cad: 'Monthly', target: 'Seek first accurate citations; no minimum promised', code: 'Q' },
  { name: 'UX and performance', def: 'Clarity friction, handoff errors, p75 LCP / INP / CLS', src: 'Clarity · CrUX', cad: 'Weekly, then monthly', target: 'LCP ≤2.5 s · INP ≤200 ms · CLS ≤0.1', code: 'B' },
];
const GATED_SRC = ['GA4', 'GSC', 'GBP', 'Clarity · CrUX', 'On-location check'];

/* -------------------------------------------------------------- helpers ---- */

/** Greedy word wrap for SVG text (approx. Inter advance ≈ 0.53em). */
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
const chip = (x, y, label, o = {}) => {
  const w = o.w || 8 + label.length * (o.size || 8) * 0.6;
  return [`<rect x="${x}" y="${y - 9}" width="${w}" height="13" rx="2" fill="${o.fill || C.paper}" stroke="${o.stroke || C.ink}" stroke-width="0.8"${o.dash ? ' stroke-dasharray="2 1.5"' : ''}/>` +
    text(x + w / 2, y, label, { size: o.size || 8, weight: 600, family: 'mono', fill: o.tf || C.ink, anchor: 'middle' }), w];
};

/* --------------------------------------------------------------- visuals ---- */

function glance() {
  const reserved = BRANCHES[3].nodes.length;
  return `<div class="glance">
  <div class="tile accent"><b>${ALL_NODES.length}</b><span>search intents mapped to one EN URL and one ES equivalent each (section 3)</span></div>
  <div class="tile"><b>${reserved}</b><span>area URLs reserved, but none published unless the area gate passes</span></div>
  <div class="tile"><b>${COMPETITORS.length}</b><span>board-ranked competitors for “barber Humble TX”; Dream Chasers is target #1</span></div>
  <div class="tile"><b class="no-badges">U</b><span>current P.R. KPI values are unavailable, not zero, until the owner grants GA4 / GSC / GBP / SQUIRE access</span></div>
</div>`;
}

function rulesCallout() {
  const rules = [
    ['GBP primary category is <b>Barber shop</b>', 'Not “Barber school” or a salon category; secondary only for services actually sold substantially. § 7'],
    ['Schema is <code>HairSalon</code> with <code>@id: https://DOMAIN/#business</code>', 'One real shop; no unvalidated <code>BarberShop</code>, no entity per catchment. § 5'],
    ['No fake city pages', 'Area URLs only if the gate passes; no templated city-name swaps, invented addresses, coordinates or travel-time promises. § 3'],
    ['No “only hot towels” claim', 'Hot towels are a published adult-cut inclusion, not an exclusive local benefit. § 1, § 8'],
    ['No “Hablamos español” or next-day promises until the owner confirms', 'No Spanish-speaking service, guaranteed next-day slots, credentials or packages until verified. Spanish pages do not prove Spanish-speaking staff. § 1, § 10'],
  ];
  return `<div class="callout callout--decision rules-callout">
  <div class="callout__label">Rules · apply to every page, profile and ad</div>
  <ol>${rules.map(([r, d]) => `<li><b>${r}.</b> ${d}</li>`).join('')}</ol>
</div>`;
}

function sitemapViz() {
  const W = 680, colW = 160, gap = (W - colW * 4) / 3, nodeH = 50, step = 55;
  let s = defs();
  // root node
  const rw = 250, rx = (W - rw) / 2;
  s += `<rect x="${rx}" y="0" width="${rw}" height="56" rx="4" fill="${C.ink}"/>`;
  s += text(rx + 12, 19, HOME.en, { size: 13, weight: 700, family: 'mono', fill: C.cream });
  s += text(rx + 34, 19, `→ ${HOME.q}`, { size: 11, weight: 700, fill: C.cream });
  s += text(rx + 12, 35, `${HOME.es} → barbería en Humble`, { size: 8.6, family: 'mono', fill: '#d8cfc0' });
  s += text(rx + 12, 49, `Home owns broad Humble intent · P1 · ${HOME.m}`, { size: 8, fill: '#d8cfc0' });
  // bus
  const busY = 74, colTop = 92;
  s += `<line x1="${W / 2}" y1="56" x2="${W / 2}" y2="${busY}" stroke="${C.ink}" stroke-width="1.4"/>`;
  s += `<line x1="${colW / 2}" y1="${busY}" x2="${W - colW / 2}" y2="${busY}" stroke="${C.ink}" stroke-width="1.4"/>`;
  let maxY = 0;
  BRANCHES.forEach((b, ci) => {
    const x = ci * (colW + gap), gated = ci === 3;
    s += `<line x1="${x + colW / 2}" y1="${busY}" x2="${x + colW / 2}" y2="${colTop - 2}" stroke="${gated ? C.accent : C.ink}" stroke-width="1.4"${gated ? ' stroke-dasharray="3 2"' : ''}/>`;
    s += text(x, colTop + 8, b.title, { size: 8.2, weight: 700, ls: 1, fill: gated ? C.accent : C.ink });
    s += text(x, colTop + 19, b.sub, { size: 7.6, fill: gated ? C.accent : C.muted });
    let y = colTop + 28;
    b.nodes.forEach((n, ni) => {
      const child = ci === 0 && !n.hub, nx = child ? x + 10 : x, nw = child ? colW - 10 : colW;
      if (child) s += `<path d="M ${x + 4} ${y - (ni === 1 ? 5 : step - nodeH + 0)} L ${x + 4} ${y + nodeH / 2} L ${nx} ${y + nodeH / 2}" fill="none" stroke="${C.rule}" stroke-width="1.1"/>`;
      const st = {
        p1: `fill="${n.hub ? C.cream : C.paper}" stroke="${C.ink}" stroke-width="${n.hub ? 1.4 : 1}"`,
        p2: `fill="${C.paper}" stroke="${C.ink2}" stroke-width="1" stroke-dasharray="4 2.5"`,
        gate: `fill="url(#hatch)" stroke="${C.accent}" stroke-width="1" stroke-dasharray="3 2"`,
        anchor: `fill="${C.paper}" stroke="${C.muted}" stroke-width="0.9" stroke-dasharray="1 2"`,
      }[n.st];
      s += `<rect x="${nx}" y="${y}" width="${nw}" height="${nodeH}" rx="3" ${st}/>`;
      const pr = n.st === 'p2' || n.st === 'gate' ? 'P2' : 'P1';
      const [c] = chip(nx + nw - 23, y + 13, pr, { w: 19, size: 7.4, fill: pr === 'P1' ? C.ink : C.paper, tf: pr === 'P1' ? C.cream : C.ink, stroke: pr === 'P1' ? C.ink : C.ink2 });
      s += c;
      s += text(nx + 6, y + 13, n.en, { size: 8.2, weight: 700, family: 'mono', fill: n.st === 'gate' ? C.accent : C.ink });
      s += text(nx + 6, y + 25, n.q, { size: 8, fill: C.ink });
      s += text(nx + 6, y + 35.5, n.es, { size: 7.2, family: 'mono', fill: C.muted });
      s += text(nx + 6, y + 45.5, n.m, { size: 7.2, weight: 700, family: 'mono', fill: C.ink2 });
      if (n.note) s += text(nx + nw - 6, y + 45.5, n.note, { size: 7.2, weight: 600, fill: C.accent, anchor: 'end', italic: true });
      y += step;
    });
    maxY = Math.max(maxY, y);
  });
  // gate note under the area column, ownership note under trust/answer columns
  const ax = 3 * (colW + gap), ay = colTop + 28 + 4 * step + 4;
  s += lines(ax, ay + 8, wrap('Gate: real customer coverage, owner-reviewed routes, original photos or genuine evidence, a distinct visitor need. Otherwise nearby-area info stays on /visit/.', colW, 7.6), 10, { size: 7.6, fill: C.accent });
  const ox = colW + gap, oy = colTop + 28 + 3 * step + 6;
  s += `<rect x="${ox}" y="${oy}" width="${colW * 2 + gap}" height="78" rx="3" fill="${C.cream}"/>`;
  s += text(ox + 10, oy + 16, 'ONE PRIMARY QUERY PER URL', { size: 7.8, weight: 700, ls: 1, fill: C.ink });
  s += lines(ox + 10, oy + 30, wrap('EN/ES are language equivalents, not extra pages competing for the same intent. Standalone service gate: no distinct questions, scope or examples → keep it as a menu section and omit the page.', colW * 2 + gap - 20, 8), 11, { size: 8, fill: C.ink2 });
  // legend
  const ly = maxY + 14;
  let lx = 0;
  const leg = (styleAttr, label, w = 22) => {
    const out = `<rect x="${lx}" y="${ly - 9}" width="${w}" height="12" rx="2" ${styleAttr}/>` + text(lx + w + 5, ly, label, { size: 8, fill: C.ink2 });
    lx += w + 10 + label.length * 4.4;
    return out;
  };
  s += leg(`fill="${C.paper}" stroke="${C.ink}"`, 'P1 page');
  s += leg(`fill="${C.paper}" stroke="${C.ink2}" stroke-dasharray="4 2.5"`, 'P2 conditional page');
  s += leg(`fill="url(#hatch)" stroke="${C.accent}" stroke-dasharray="3 2"`, 'Reserved area URL (gated)');
  s += leg(`fill="${C.paper}" stroke="${C.muted}" stroke-dasharray="1 2"`, 'Menu section only');
  s += text(0, ly + 17, 'Measures: Q = GSC nonbrand clicks/impressions · B = booking-click rate · T = trust-page assisted booking intentions · L = local visibility + GBP actions', { size: 7.8, family: 'mono', fill: C.muted });
  return figure({
    kicker: 'Figure 1 · Keyword → URL map',
    title: 'One page per intent, with the slugs the site must use',
    sub: 'Home owns “barber Humble TX”. The menu owns prices, each service page owns a decision, and the four nearby-area URLs stay reserved until the gate passes. Every English URL has one Spanish equivalent.',
    svg: svgRoot(W, ly + 24, 'Sitemap of the keyword to URL map: home, menu and service pages, proof pages, visit/FAQ/booking and four gated area pages, each with its primary query and Spanish slug', s),
    caption: 'Source: § 3 Keyword → URL map and publishing gates (EN URL, primary query, ES URL, priority and measure codes per row), plus its area and standalone-service gates. Each node shows the EN primary query only; the ES query sits in the table below. All URLs are proposed relative paths, and the canonical domain is pending. A “create” assumes no legacy page exists; if one does, keep its URL where reasonable.',
    className: 'sitemap',
  });
}

function roadmapViz() {
  const W = 680, labelW = 98, beyondW = 74, colW = (W - labelW - beyondW) / 3, pad = 8, fs = 8, lh = 10.5;
  let s = defs();
  // launch-order chevrons
  const cw = (W - 3 * 6) / 4;
  s += text(0, 10, 'LAUNCH ORDER', { size: 8, weight: 700, ls: 1.3, fill: C.muted });
  LAUNCH.forEach((t, i) => {
    const x = i * (cw + 6), y = 16, h = 30, tip = 9;
    s += `<path d="M ${x} ${y} L ${x + cw - tip} ${y} L ${x + cw} ${y + h / 2} L ${x + cw - tip} ${y + h} L ${x} ${y + h} ${i ? `L ${x + tip} ${y + h / 2} ` : ''}Z" fill="${i === 0 ? C.ink : C.cream}" stroke="${C.ink}" stroke-width="0.8"/>`;
    const ln = wrap(t, cw - 30, 8.2);
    s += lines(x + (i ? 16 : 9), y + (ln.length > 1 ? 12 : 18), ln, 10, { size: 8.2, weight: 700, fill: i === 0 ? C.cream : C.ink });
  });
  // period headers
  const hy = 72;
  s += text(0, hy - 5, 'CLOCK STARTS AT', { size: 7.2, weight: 700, ls: 0.8, fill: C.accent }) + text(0, hy + 4, 'APPROVED LAUNCH', { size: 7.2, weight: 700, ls: 0.8, fill: C.accent });
  PERIODS.forEach((p, i) => {
    const x = labelW + i * colW;
    s += `<rect x="${x + 2}" y="${hy - 12}" width="${colW - 4}" height="18" rx="2" fill="${C.ink}"/>`;
    s += text(x + colW / 2, hy + 1, p, { size: 9.5, weight: 700, fill: C.cream, anchor: 'middle' });
  });
  const bx = labelW + 3 * colW;
  s += `<rect x="${bx + 2}" y="${hy - 12}" width="${beyondW - 2}" height="18" rx="2" fill="${C.paper}" stroke="${C.ink}" stroke-dasharray="3 2"/>`;
  s += text(bx + beyondW / 2 + 1, hy + 1, 'Later', { size: 9.5, weight: 700, anchor: 'middle' });
  // lanes
  let y = hy + 14;
  LANES.forEach((lane, li) => {
    const wrapped = lane.cells.map((items) => items.map((t) => wrap(t, colW - pad * 2 - 6, fs)));
    const cellH = (cell) => cell.reduce((a, l) => a + l.length * lh + 4, 0);
    const h = Math.max(...wrapped.map(cellH), lane.beyond ? 40 : 0) + pad * 2;
    if (li % 2 === 0) s += `<rect x="0" y="${y}" width="${W}" height="${h}" fill="#fbf8f2"/>`;
    s += `<line x1="0" y1="${y}" x2="${W}" y2="${y}" stroke="${C.rule}" stroke-width="0.8"/>`;
    s += lines(0, y + pad + 9, wrap(lane.label, labelW - 8, 9.4), 11, { size: 9.4, weight: 700, fill: lane.accent ? C.accent : C.ink });
    s += text(0, y + pad + 9 + wrap(lane.label, labelW - 8, 9.4).length * 11, lane.sub, { size: 7.6, fill: C.muted });
    wrapped.forEach((cell, ci) => {
      let ty = y + pad + 8;
      const x = labelW + ci * colW + pad;
      cell.forEach((ln, k) => {
        const raw = lane.cells[ci][k], m = /^([A-K]) · (.*)$/.exec(raw);
        if (m) {
          s += text(x - 1, ty, m[1], { size: fs + 0.4, weight: 800, fill: C.accent, family: 'mono' });
          ln = wrap(m[2], colW - pad * 2 - 6, fs);
        } else s += `<circle cx="${x + 1.5}" cy="${ty - 3}" r="1.8" fill="${lane.accent ? C.accent : C.ink2}"/>`;
        s += lines(x + 9, ty, ln, lh, { size: fs, fill: C.ink, weight: lane.accent && ci === 2 && k === 0 ? 700 : 400 });
        ty += ln.length * lh + 4;
      });
    });
    if (lane.beyond) {
      s += lines(bx + 6, y + pad + 8, wrap(lane.beyond[0], beyondW - 10, 8), 10, { size: 8, weight: 700, fill: C.accent });
      s += lines(bx + 6, y + pad + 20, wrap(lane.beyond[1], beyondW - 10, 7.6), 9.5, { size: 7.6, fill: C.ink2 });
    }
    y += h;
  });
  s += `<line x1="0" y1="${y}" x2="${W}" y2="${y}" stroke="${C.ink}" stroke-width="1"/>`;
  // ongoing cadence band
  y += 14;
  s += text(0, y, 'RUNS THROUGHOUT', { size: 8, weight: 700, ls: 1.3, fill: C.muted });
  y += 8;
  ONGOING.forEach(([k, v], i) => {
    const yy = y + i * 20;
    s += `<rect x="0" y="${yy}" width="${W}" height="17" rx="2" fill="${C.cream}"/>`;
    s += text(8, yy + 12, k, { size: 8, weight: 700, family: 'mono', fill: C.accent });
    s += text(labelW, yy + 12, v, { size: 8.4, fill: C.ink });
  });
  const H = y + ONGOING.length * 20;
  return figure({
    kicker: 'Figure 2 · Phased roadmap',
    title: 'Facts first, then pages, then evidence and authority',
    sub: 'Days 1–30 make every claim true and measurable. Days 31–60 add the evidence pages, and days 61–90 expand only where gates pass. The growth numbers are <b>working goals, not forecasts</b>. They get rebased after the first complete 28 days.',
    svg: svgRoot(W, H, 'Roadmap: launch order, then delivery, learning and head-term targets for days 1–30, 31–60 and 61–90, plus recurring monthly and weekly tasks', s),
    caption: 'Source: § 1 launch order; § 9 30 / 60 / 90-day targets, head-term targets paragraph and backlog A–K; § 6 AI checks and llms.txt decision; § 7 review-velocity working target. Copper letters are backlog IDs that Avery matched to each delivery target; F (schema graph and speed) has no dated target in the source. Positions are targets, not guarantees. If the baseline is zero or too small, report raw counts instead of percentage lifts.',
  });
}

function rankingViz() {
  const W = 680, top = 40, rowH = 46, nameX = 96, pagesX = 400;
  let s = defs();
  s += text(0, 12, 'PACK', { size: 8, weight: 700, ls: 1.3 }) + text(46, 12, 'ORGANIC', { size: 8, weight: 700, ls: 1.3 });
  s += text(nameX, 12, 'COMPETITOR · OBSERVED STRENGTH', { size: 8, weight: 700, ls: 1.3 });
  s += text(pagesX, 12, 'P.R. PAGES THAT ANSWER IT', { size: 8, weight: 700, ls: 1.3 });
  s += text(0, 26, '“barber Humble TX”, board-verified Nov 2026', { size: 8, fill: C.muted }) + text(pagesX, 26, '§ 8 “Specific response”', { size: 8, fill: C.muted });
  s += `<line x1="0" y1="${top - 6}" x2="${W}" y2="${top - 6}" stroke="${C.ink}" stroke-width="1.5"/>`;
  const rank = (cx, cy, v, dc) => v
    ? `<circle cx="${cx}" cy="${cy}" r="11" fill="${dc ? C.accent : C.ink}"/>` + text(cx, cy + 4, String(v), { size: 11, weight: 700, fill: C.paper, anchor: 'middle' })
    : `<line x1="${cx - 5}" y1="${cy}" x2="${cx + 5}" y2="${cy}" stroke="${C.rule}" stroke-width="1.6"/>`;
  COMPETITORS.forEach((c, i) => {
    const y = top + i * rowH, cy = y + rowH / 2 - 2;
    if (c.target) s += `<rect x="-2" y="${y}" width="${W + 4}" height="${rowH - 4}" rx="4" fill="${C.accentSoft}" stroke="${C.accent}" stroke-width="1.3"/>`;
    else if (i % 2 === 0) s += `<rect x="0" y="${y}" width="${W}" height="${rowH - 4}" rx="3" fill="#fbf8f2"/>`;
    s += rank(16, cy, c.pack, c.target) + rank(66, cy, c.org, c.target);
    s += text(nameX, y + 16, c.name, { size: 10.5, weight: 700, fill: c.target ? C.accent : C.ink });
    if (c.target) s += text(nameX + c.name.length * 6.1 + 8, y + 16, 'TARGET #1 · only business in both lists', { size: 7.6, weight: 700, ls: 0.6, fill: C.accent });
    else if (i === 1) s += text(nameX + c.name.length * 6.1 + 8, y + 16, 'PRIORITY #2 · service-content benchmark', { size: 7.6, weight: 700, ls: 0.6, fill: C.ink2 });
    let nx = nameX;
    if (c.u) { const [b, bw] = svgBadge(nameX, y + 31, 'U'); s += b; nx += bw + 5; }
    s += text(nx, y + 31, c.note, { size: 8.4, fill: C.ink2 });
    let px = pagesX;
    c.pages.forEach((p) => {
      const gbp = p === 'GBP';
      const [ch, w] = chip(px, cy + 4, p, { size: 7.6, fill: gbp ? C.cream : C.paper, stroke: c.target ? C.accent : C.ink2 });
      s += ch; px += w + 4;
    });
  });
  const fy = top + COMPETITORS.length * rowH + 4;
  s += `<rect x="0" y="${fy}" width="${W}" height="30" rx="3" fill="url(#hatch)" stroke="${C.accent}" stroke-dasharray="3 2"/>`;
  const [b] = svgBadge(12, fy + 19, 'U');
  s += b + text(34, fy + 19, 'P.R.’s own rank, other queries and other origins: not measured. Pack #4 is never counted as top three.', { size: 9.4, weight: 600, fill: C.accent });
  return figure({
    kicker: 'Figure 3 · Board-verified competitor rankings',
    title: 'Who holds “barber Humble TX” now, and which P.R. page answers each',
    sub: 'Dream Chasers is the only business in both lists (map pack #4, organic #1), so it is target #1. Jeremy’s is second as organic #2 and the service-content benchmark. The remaining five follow.',
    svg: svgRoot(W, fy + 32, 'Seven board-ranked competitors with map pack and organic positions, observed strengths and the P.R. pages that respond, Dream Chasers highlighted as target #1', s),
    caption: 'Source: § 1 “Research completeness and priority baseline” (board-supplied positions table and competitive order) and § 8 “How we beat competitor X” (observed strength and the pages named in each specific response). Coordinates, capture time, device and personalization were not supplied. This one head-term observation does not generalize to other queries, languages or locations. “Beat” means a more useful booking decision; positions are not guaranteed.',
  });
}

function kpiViz() {
  const W = 680;
  let s = defs();
  // access strip
  s += text(0, 11, 'OWNER ACCESS NEEDED BEFORE ANY BASELINE EXISTS', { size: 8, weight: 700, ls: 1.2, fill: C.accent });
  let ax = 0;
  ACCESS.forEach((a) => {
    const w = a.length * 5.1 + 30;
    s += `<rect x="${ax}" y="20" width="${w}" height="20" rx="3" fill="url(#hatch)" stroke="${C.accent}" stroke-dasharray="3 2"/>`;
    const [b] = svgBadge(ax + 5, 34, 'U');
    s += b + text(ax + 23, 34, a, { size: 8.4, weight: 700, fill: C.ink });
    ax += w + 6;
  });
  // columns
  const cols = [
    { x: 0, label: 'KPI · DEFINITION' },
    { x: 262, label: 'SOURCE' },
    { x: 352, label: 'BASELINE' },
    { x: 438, label: 'WORKING TARGET · CADENCE' },
  ];
  const hy = 64;
  cols.forEach((c) => { s += text(c.x, hy, c.label, { size: 7.8, weight: 700, ls: 1.1 }); });
  s += `<line x1="0" y1="${hy + 6}" x2="${W}" y2="${hy + 6}" stroke="${C.ink}" stroke-width="1.5"/>`;
  const rowH = 46;
  KPIS.forEach((k, i) => {
    const y = hy + 10 + i * rowH;
    if (i % 2 === 0) s += `<rect x="0" y="${y}" width="${W}" height="${rowH - 3}" rx="2" fill="#fbf8f2"/>`;
    const [cb, cw] = chip(4, y + 15, k.code, { w: 16, size: 7.6, fill: C.ink, tf: C.cream });
    s += cb + text(4 + cw + 6, y + 15, k.name, { size: 9.4, weight: 700 });
    s += lines(4, y + 27, wrap(k.def, 250, 7.8), 9.5, { size: 7.8, fill: C.ink2 });
    const gated = GATED_SRC.includes(k.src);
    const [sc] = chip(262, y + 15, k.src, { size: 7.4, fill: gated ? C.accentSoft : C.paper, stroke: gated ? C.accent : C.ink2, tf: gated ? C.accent : C.ink, dash: gated });
    s += sc;
    s += text(262, y + 30, gated ? 'needs owner access' : 'no account needed', { size: 7.4, fill: gated ? C.accent : C.muted, italic: true });
    s += `<rect x="352" y="${y + 6}" width="76" height="${rowH - 15}" rx="3" fill="url(#hatch)" stroke="${C.accent}" stroke-dasharray="2.5 1.5"/>`;
    s += text(390, y + 20, 'U', { size: 11, weight: 800, fill: C.accent, anchor: 'middle' });
    s += text(390, y + 31, 'not zero', { size: 7.2, weight: 600, fill: C.accent, anchor: 'middle' });
    s += lines(438, y + 15, wrap(k.target, W - 442, 8.2), 10, { size: 8.2, weight: 600, fill: C.ink });
    s += text(438, y + 37, k.cad, { size: 7.4, fill: C.muted, family: 'mono' });
  });
  const by = hy + 10 + KPIS.length * rowH + 6;
  s += `<rect x="0" y="${by}" width="${W}" height="34" rx="3" fill="${C.cream}" stroke="${C.rule}"/>`;
  s += text(10, by + 14, 'Completed bookings and revenue need a SQUIRE export.', { size: 8.8, weight: 700 });
  s += text(10, by + 27, 'Booking clicks are intentions only; never multiply clicks by an assumed completion rate.', { size: 8.4, fill: C.ink2 });
  return figure({
    kicker: 'Figure 4 · KPI & measurement panel',
    title: 'What gets measured, from where, and what is still unknown',
    sub: 'Every current P.R. value is <b>unavailable, not zero</b>. Each baseline waits on owner access (GA4, GSC, GBP, Clarity, SQUIRE) or an on-location check, so no target can be scored yet.',
    svg: svgRoot(W, by + 36, 'KPI panel: seven KPIs with source, unverified baseline, working target and cadence, under a strip of owner-access gates', s),
    caption: 'Source: § 9 Baseline and KPI definitions (KPI, definition, cadence and the fixed sampling origins), § 9 30 / 60 / 90-day targets and head-term paragraph (working targets), § 5 Core Web Vitals goals at the 75th percentile, § 9 instrumentation contract (squire_booking_click) and § 10 access needed. Measure codes match Figure 1. Local visibility needs fixed-origin checks that the research tools cannot capture, so it stays U until an on-location check runs.',
  });
}

/* ---------------------------------------------------------------- config ---- */

export default {
  source: 'docs/plans/seo-plan.md',
  output: 'seo-plan',
  title: 'SEO / AEO / GEO Plan',
  kicker: 'Plan · Search, answers & local',
  subtitle: 'The keyword → URL map, page and schema specs, competitor responses and 90-day measurement plan for P.R. Barber Studio’s bilingual site.',
  date: 'November 29, 2026',
  preparedByHtml: 'Sam, SEO/AEO/GEO (plan)<br>Riley, Marketing (review)<br>Avery, Design (report layout)',
  sourceLineHtml: '<code>docs/plans/seo-plan.md</code><br>Prepared Nov 28, 2026 (America/Chicago)',
  coverNoteHtml: 'Evidence label: <span class="ev ev-u">U</span> unverified or unavailable. Priority chips <b>P0–P2</b> come from the plan. Rankings are the board-verified head-term check for “barber Humble TX” only. Current P.R. KPI values are <b>unavailable, not zero</b>. Every URL is a proposed relative path, and the domain is pending. This is a planning deliverable, not a ranking guarantee. Visual design is a neutral report template, not the client brand.',
  runningHead: 'P.R. Barber Studio · SEO / AEO / GEO Plan',
  runningHeadRight: 'Plan Nov 28, 2026 · Internal',
  runningFoot: 'Source: docs/plans/seo-plan.md · Figures use only data in the source',
  tocDepth: 3,
  numberSections: false, // the source headings are already numbered "1." … "10."
  pageBreakBefore: [
    '3. Keyword → URL map and publishing gates',
    '4. On-page specifications and priority briefs',
    '5. Technical SEO specification for Web Developer handoff',
    '8. How we beat competitor X',
    '9. Prioritized backlog, execution and measurement',
  ],
  // § 4 puts "Title | Brand" inside backticks in table cells; GFM still splits cells on a bare
  // pipe, so escape pipes inside code spans on table rows (in memory only, source untouched).
  preprocess: (md) => md.split('\n').map((l) => (l.startsWith('|') ? l.replace(/`[^`]*`/g, (c) => c.replace(/(?<!\\)\|/g, '\\|')) : l)).join('\n'),
  callouts: [],
  autoCallouts: [
    { match: '^Competitive order', kind: 'decision', label: 'Competitive order' },
    { match: '^Changes after reviewing', kind: 'note', label: 'Morgan review' },
    { match: '^llms\\.txt decision', kind: 'note', label: 'Decision' },
    { match: '^Why a barber school', kind: 'limits', label: 'Hypothesis until GBP data is captured' },
    { match: '^Head-term targets', kind: 'decision', label: 'Head-term targets' },
  ],
  inserts: [
    { heading: '1. Business context, evidence and decisions', where: 'before-heading', html: glance() + rulesCallout() },
    { heading: '3. Keyword → URL map and publishing gates', where: 'start', html: sitemapViz() },
    { heading: '8. How we beat competitor X', where: 'start', html: rankingViz() },
    { heading: '9. Prioritized backlog, execution and measurement', where: 'start', html: roadmapViz() },
    { heading: 'Baseline and KPI definitions', where: 'start', html: kpiViz() },
  ],
  tables: {
    0: { className: 'compact', widths: ['30%', '22%', '48%'] },
    2: { className: 'compact', widths: ['10%', '14%', '15%', '17%', '12%', '22%', '10%'] },
    3: { className: 'compact', widths: ['13%', '23%', '27%', '27%', '10%'] },
    4: { className: 'compact', widths: ['16%', '32%', '26%', '26%'] },
    5: { className: 'compact', widths: ['18%', '44%', '38%'] },
    6: { className: 'compact', widths: ['20%', '42%', '22%', '16%'] },
    7: { className: 'compact', widths: ['22%', '28%', '30%', '20%'] },
    8: { className: 'compact', widths: ['14%', '28%', '16%', '22%', '20%'] },
    9: { className: 'compact', widths: ['22%', '45%', '33%'] },
    10: { className: 'compact', widths: ['14%', '43%', '43%'] },
  },
};
