/* Report config: Competitor websites and search presence.
 * Source (read-only): docs/research/competitor-analysis.md
 *
 * RULE: every number, name and claim in the visuals below is copied from the source
 * markdown (section noted beside each dataset). Unverified items stay "U".
 */
import { C, esc, figure, text, svgBadge, defs, svgRoot } from '../_template/viz.mjs';

/* ------------------------------------------------------------------ data ---- */

// § Verified local rankings (board, Nov 2026) — head term "barber Humble TX"
const MAP_PACK = ["HTX / Houston Barber School", "Styles by Ericka", "The Gentleman's Quarters", 'Dream Chasers'];
const ORGANIC = ['Dream Chasers', "Jeremy's", 'Elohim', 'The Whisper Chair'];

// § Supplemental audit (board-ranked seven) + § Per-competitor audit notes (Jeremy's).
// Y = observed in sampled source · H = partial (see note) · N = not found in this sample · U = unverified/unavailable
const FEATURES = [
  ['booking', 'Online', 'booking link'],
  ['prices', 'Published', 'prices'],
  ['jsonld', 'JSON-LD', 'in source'],
  ['faq', 'FAQ', 'content'],
  ['blog', 'Blog /', 'editorial'],
  ['spanish', 'Spanish', 'path'],
  ['meta', 'Meta', 'description'],
  ['google', 'Direct Google', 'rating'],
];
const MATRIX = [
  { name: 'Dream Chasers', rank: 'Pack 4 · Organic 1', target: true,
    v: { booking: 'Y', prices: 'H', jsonld: 'Y', faq: 'N', blog: 'N', spanish: 'N', meta: 'N', google: 'U' } },
  { name: "Jeremy's", rank: 'Organic 2',
    v: { booking: 'Y', prices: 'Y', jsonld: 'Y', faq: 'Y', blog: 'Y', spanish: 'N', meta: 'Y', google: 'U' } },
  { name: 'HTX Barber School', rank: 'Pack 1',
    v: { booking: 'N', prices: 'N', jsonld: 'N', faq: 'N', blog: 'N', spanish: 'N', meta: 'N', google: 'U' } },
  { name: 'Styles by Ericka', rank: 'Pack 2',
    v: { booking: 'Y', prices: 'N', jsonld: 'Y', faq: 'N', blog: 'N', spanish: 'N', meta: 'Y', google: 'U' } },
  { name: "The Gentleman's Quarters", rank: 'Pack 3',
    v: { booking: 'H', prices: 'U', jsonld: 'N', faq: 'Y', blog: 'N', spanish: 'N', meta: 'N', google: 'U' } },
  { name: 'Elohim', rank: 'Organic 3',
    v: { booking: 'U', prices: 'U', jsonld: 'U', faq: 'U', blog: 'U', spanish: 'U', meta: 'U', google: 'U' } },
  { name: 'The Whisper Chair', rank: 'Organic 4',
    v: { booking: 'Y', prices: 'N', jsonld: 'U', faq: 'H', blog: 'N', spanish: 'N', meta: 'U', google: 'U' } },
];

// § Competitor comparison (published USD, often cached) + § P.R. baseline (SQUIRE).
// [lo, hi, from] — hi = range end; from = true when published as "$X+".
const PRICES = [
  { name: 'P.R. Barber Studio', src: 'SQUIRE', pr: true, cut: [43], beard: [53], beard2: [63], kids: [33] },
  { name: "Jeremy's", src: 'site', cut: [45], beard: [60] },
  { name: 'Love More Cutz', src: 'site', cut: [40] },
  { name: 'The Culture', src: 'SQUIRE', cut: [30, 40], beard: [40, 50], kids: [35] },
  { name: 'Eminence Cutz', src: 'Booksy', cut: [35, null, true], beard: [45, null, true], kids: [25, null, true] },
  { name: 'CutsbyJoel', src: 'Booksy', cut: [35], beard: [45] },
  { name: 'Mancave', src: 'Fresha', cut: [30], beard: [40] },
  { name: 'Faded (Exclusive Barber)', src: 'Fresha', cut: [30], beard: [40] },
];

// § Opportunity gaps, ranked — order, priority, effort exactly as published.
const OPPS = [
  { n: 1, p: 'P1', effort: 'medium', label: 'Bilingual EN/ES home + menu', url: '/ · /es/' },
  { n: 2, p: 'P1', effort: 'small', label: '$43 / $53 / $63 inclusions', url: '/services/' },
  { n: 3, p: 'P1', effort: 'medium', label: 'Kids ages 5–15 page', url: '/services/kids-haircuts/' },
  { n: 4, p: 'P1', effort: 'small–medium', label: 'Visit page + canonical NAP', url: '/visit/' },
  { n: 5, p: 'P1', effort: 'medium', label: 'Fades: original answers', url: '/services/fades/' },
  { n: 6, p: 'P1', effort: 'medium', label: 'Puerto Rican story', url: '/about/ · /es/nosotros/' },
  { n: 7, p: 'P1', effort: 'small–medium', label: 'Direct FAQ answers', url: 'service + visit pages' },
  { n: 8, p: 'P2', effort: 'medium', label: 'Nearby-area section', url: '/visit/ first' },
  { n: 9, p: 'P2', effort: 'medium', label: 'Reliable facts for AI answers', url: 'entity/service pages' },
];

/* --------------------------------------------------------------- visuals ---- */

function rankingViz() {
  const W = 680, rowH = 50, top = 58, colW = 262, gap = W - colW * 2;
  const rx = colW + gap; // right column x
  let s = '';
  s += text(0, 16, 'MAP PACK', { size: 10, weight: 700, ls: 1.6 }) + text(0, 32, 'Board-supplied, 4 positions', { size: 9.5, fill: C.muted });
  s += text(rx, 16, 'GOOGLE ORGANIC', { size: 10, weight: 700, ls: 1.6 }) + text(rx, 32, 'Board-supplied, 4 positions', { size: 9.5, fill: C.muted });
  s += `<line x1="0" y1="42" x2="${colW}" y2="42" stroke="${C.ink}" stroke-width="1.5"/><line x1="${rx}" y1="42" x2="${W}" y2="42" stroke="${C.ink}" stroke-width="1.5"/>`;
  const card = (x, i, name) => {
    const y = top + i * rowH, dc = name === 'Dream Chasers', jer = name === "Jeremy's";
    let c = `<rect x="${x}" y="${y}" width="${colW}" height="${rowH - 8}" rx="3" fill="${dc ? C.accentSoft : C.cream}" stroke="${dc ? C.accent : 'none'}" stroke-width="1.4"/>`;
    c += `<circle cx="${x + 22}" cy="${y + 21}" r="12" fill="${dc ? C.accent : C.ink}"/>` + text(x + 22, y + 25.5, String(i + 1), { size: 12, weight: 700, fill: C.paper, anchor: 'middle' });
    c += text(x + 44, y + 19, name, { size: 12, weight: dc ? 700 : 600 });
    const note = dc ? 'Target #1 — only business in both lists' : jer ? 'Priority #2 · also in the secondary set of 12' : 'Board-ranked; GBP strength U';
    c += text(x + 44, y + 33, note, { size: 9, fill: dc ? C.accent : C.muted, weight: dc ? 600 : 400 });
    return c;
  };
  MAP_PACK.forEach((n, i) => { s += card(0, i, n); });
  ORGANIC.forEach((n, i) => { s += card(rx, i, n); });
  // connector: Dream Chasers pack #4 → organic #1
  const y1 = top + 3 * rowH + 21, y2 = top + 21;
  s += `<path d="M ${colW} ${y1} C ${colW + gap * 0.55} ${y1}, ${rx - gap * 0.55} ${y2}, ${rx} ${y2}" fill="none" stroke="${C.accent}" stroke-width="2"/>`;
  s += `<circle cx="${colW}" cy="${y1}" r="3.5" fill="${C.accent}"/><circle cx="${rx}" cy="${y2}" r="3.5" fill="${C.accent}"/>`;
  s += text(colW + 12, top + rowH + 14, 'same', { size: 9, weight: 700, fill: C.accent });
  s += text(colW + 12, top + rowH + 26, 'business', { size: 9, weight: 700, fill: C.accent });
  // footer strip: P.R. own position
  const fy = top + 4 * rowH + 6;
  s += `<rect x="0" y="${fy}" width="${W}" height="30" rx="3" fill="url(#hatch)" stroke="${C.accent}" stroke-dasharray="3 2"/>`;
  const [b] = svgBadge(12, fy + 19, 'U');
  s += b + text(34, fy + 19, "P.R. Barber Studio's own position, other queries and other search origins: not measured", { size: 10, weight: 600, fill: C.accent });
  const svg = svgRoot(W, fy + 32, 'Board-verified rankings for barber Humble TX: map pack and organic, Dream Chasers in both', defs() + s);
  return figure({
    kicker: 'Figure 1 · Board-verified ranking baseline',
    title: '“barber Humble TX”: who holds the map pack and organic positions',
    sub: 'Dream Chasers is the only business in both board-supplied lists (map pack #4, organic #1), which makes it target #1. Jeremy’s is #2.',
    svg,
    caption: 'Source: company board, supplied by the owner and confirmed by Morgan (Humble-location check). These are accepted board-verified positions, not measured by the research agent; coordinates, capture time, device, personalization and screenshot were not supplied. The fourth map-pack listing is shown as the board labelled it, not as a top-three appearance. Rankings verify observed order, not causes.',
  });
}

function matrixViz() {
  const W = 680, labelW = 176, colW = (W - labelW) / FEATURES.length, headH = 40, rowH = 30;
  let s = defs();
  FEATURES.forEach(([, a, b], i) => {
    const cx = labelW + colW * i + colW / 2;
    s += text(cx, 14, a, { size: 9, weight: 700, anchor: 'middle' }) + text(cx, 26, b, { size: 9, weight: 700, anchor: 'middle' });
  });
  s += `<line x1="0" y1="${headH - 6}" x2="${W}" y2="${headH - 6}" stroke="${C.ink}" stroke-width="1.5"/>`;
  const cell = (x, y, v) => {
    const w = colW - 8, h = rowH - 8, cx = x + colW / 2, cy = y + rowH / 2;
    const r = (fill, stroke, extra = '') => `<rect x="${x + 4}" y="${y + 4}" width="${w}" height="${h}" rx="3" fill="${fill}" stroke="${stroke}" ${extra}/>`;
    if (v === 'Y') return r(C.ink, C.ink) + `<path d="M ${cx - 6} ${cy} l 4 4 l 8 -9" fill="none" stroke="${C.cream}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`;
    if (v === 'H') return r(C.paper, C.ink, 'stroke-width="1.2"') + `<path d="M ${x + 4} ${y + 4 + h} L ${x + 4 + w} ${y + 4} L ${x + 4 + w} ${y + 4 + h} Z" fill="${C.ink}" opacity="0.85"/>`;
    if (v === 'N') return r(C.paper, C.rule, 'stroke-width="1"') + `<line x1="${cx - 6}" y1="${cy}" x2="${cx + 6}" y2="${cy}" stroke="${C.muted}" stroke-width="1.6"/>`;
    return r('url(#hatch)', C.accent, 'stroke-dasharray="2.5 1.5" stroke-width="1"') + text(cx, cy + 4, 'U', { size: 10, weight: 700, fill: C.accent, anchor: 'middle' });
  };
  MATRIX.forEach((row, ri) => {
    const y = headH + ri * rowH;
    if (row.target) s += `<rect x="0" y="${y + 1}" width="${W}" height="${rowH - 2}" rx="3" fill="${C.accentSoft}"/>`;
    s += text(8, y + 14, row.name, { size: 10.5, weight: 700, fill: row.target ? C.accent : C.ink });
    s += text(8, y + 25, row.rank, { size: 8.5, fill: C.muted });
    FEATURES.forEach(([k], ci) => { s += cell(labelW + colW * ci, y, row.v[k]); });
  });
  // tally row
  const ty = headH + MATRIX.length * rowH + 4;
  s += `<line x1="0" y1="${ty}" x2="${W}" y2="${ty}" stroke="${C.ink}" stroke-width="1"/>`;
  s += text(8, ty + 16, 'Observed in sample', { size: 9.5, weight: 700 });
  FEATURES.forEach(([k], ci) => {
    const y = MATRIX.filter((r) => r.v[k] === 'Y').length;
    s += text(labelW + colW * ci + colW / 2, ty + 16, `${y} / ${MATRIX.length}`, { size: 10, weight: 700, anchor: 'middle', fill: y === 0 ? C.accent : C.ink });
  });
  // legend
  const ly = ty + 38;
  const lg = [['Y', 'Observed in sampled source'], ['H', 'Partial (see note)'], ['N', 'Not found in this sample'], ['U', 'Unverified / unavailable']];
  let lx = 0;
  lg.forEach(([v, l]) => {
    // mini swatch
    const sw = (v === 'Y') ? `<rect x="${lx}" y="${ly - 10}" width="18" height="13" rx="2" fill="${C.ink}"/>`
      : (v === 'H') ? `<rect x="${lx}" y="${ly - 10}" width="18" height="13" rx="2" fill="${C.paper}" stroke="${C.ink}"/><path d="M ${lx} ${ly + 3} L ${lx + 18} ${ly - 10} L ${lx + 18} ${ly + 3} Z" fill="${C.ink}"/>`
      : (v === 'N') ? `<rect x="${lx}" y="${ly - 10}" width="18" height="13" rx="2" fill="${C.paper}" stroke="${C.rule}"/><line x1="${lx + 5}" y1="${ly - 3.5}" x2="${lx + 13}" y2="${ly - 3.5}" stroke="${C.muted}" stroke-width="1.5"/>`
      : `<rect x="${lx}" y="${ly - 10}" width="18" height="13" rx="2" fill="url(#hatch)" stroke="${C.accent}" stroke-dasharray="2.5 1.5"/>`;
    s += sw + text(lx + 24, ly, l, { size: 9.5, fill: C.ink2 });
    lx += 24 + l.length * 5.4 + 22;
  });
  const svg = svgRoot(W, ly + 8, 'Feature matrix of the seven board-ranked competitors', s);
  return figure({
    kicker: 'Figure 2 · Competitor comparison matrix',
    title: 'What the seven board-ranked sites publish (source-HTML audit)',
    sub: 'No ranked site showed a Spanish path in the sample, and none exposed a direct Google rating. That is sample-relative: “not found” never proves a feature doesn’t exist.',
    svg,
    caption: 'Source: Supplemental audit and per-competitor notes (anonymous GET + BeautifulSoup, Nov 28 local / Nov 29 UTC 2026; homepage plus sampled linked pages, not an exhaustive crawl or rendered mobile test). JSON-LD presence ≠ validity. Partial: Dream Chasers shows only before/after-hours pricing (from $50); Gentleman’s Quarters’ “Schedule” CTA is a phone link and no online scheduler was verified; Whisper Chair FAQs are largely speakeasy logistics. Elohim returned only a site shell, so its row is U, not absent. Whisper Chair metadata/JSON-LD are U because direct HTML was blocked (403). Directory-reported Google figures are secondary and excluded here.',
  });
}

function priceViz() {
  const W = 680, labelW = 168, panels = [['cut', 'Adult cut / fade'], ['beard', 'Cut + beard'], ['kids', 'Kids cut']];
  const pW = (W - labelW) / 3, pad = 20, x0 = 20, x1 = 70, rowH = 26, top = 46;
  const sx = (p, v) => labelW + p * pW + pad + ((v - x0) / (x1 - x0)) * (pW - pad * 2);
  let s = '';
  panels.forEach(([, t], p) => {
    const px = labelW + p * pW;
    s += text(px + pad, 14, t.toUpperCase(), { size: 9, weight: 700, ls: 1.2 });
    if (p) s += `<line x1="${px}" y1="4" x2="${px}" y2="${top + PRICES.length * rowH}" stroke="${C.ink}" stroke-width="0.8"/>`;
    [20, 30, 40, 50, 60, 70].forEach((v) => {
      const x = sx(p, v);
      s += `<line x1="${x}" y1="${top - 8}" x2="${x}" y2="${top + PRICES.length * rowH}" stroke="${C.rule}" stroke-width="${v === 40 ? 0.8 : 0.5}"/>`;
      s += text(x, 32, `$${v}`, { size: 8, fill: C.muted, anchor: 'middle' });
    });
  });
  PRICES.forEach((r, i) => {
    const y = top + i * rowH + rowH / 2;
    if (r.pr) s += `<rect x="0" y="${y - rowH / 2 + 1}" width="${W}" height="${rowH - 2}" rx="3" fill="${C.accentSoft}"/>`;
    s += text(8, y + 1, r.name, { size: 10, weight: 700, fill: r.pr ? C.accent : C.ink });
    s += text(8, y + 10.5, r.src, { size: 7.5, fill: C.muted });
    const col = r.pr ? C.accent : C.ink;
    const mark = (p, d, alt) => {
      if (!d) return '';
      const [lo, hi, from] = d; let m = '';
      const x = sx(p, lo);
      if (hi) {
        const xh = sx(p, hi);
        m += `<line x1="${x}" y1="${y}" x2="${xh}" y2="${y}" stroke="${col}" stroke-width="5" stroke-linecap="round" opacity="0.35"/>`;
        m += `<circle cx="${x}" cy="${y}" r="4.5" fill="${col}"/><circle cx="${xh}" cy="${y}" r="4.5" fill="${col}"/>`;
        m += text((x + xh) / 2, y - 7, `$${lo}–${hi}`, { size: 8.5, weight: 600, anchor: 'middle' });
        return m;
      }
      if (from) m += `<path d="M ${x + 6} ${y} l 12 0 m -4 -3.5 l 4 3.5 l -4 3.5" fill="none" stroke="${col}" stroke-width="1.3"/>`;
      m += alt ? `<circle cx="${x}" cy="${y}" r="4.5" fill="${C.paper}" stroke="${col}" stroke-width="2"/>` : `<circle cx="${x}" cy="${y}" r="4.5" fill="${col}" stroke="${C.paper}" stroke-width="1.5"/>`;
      m += text(x, y - 7, `$${lo}${from ? '+' : ''}`, { size: 8.5, weight: 600, anchor: 'middle' });
      return m;
    };
    s += mark(0, r.cut) + mark(1, r.beard) + mark(1, r.beard2, true) + mark(2, r.kids);
    const dash = (p) => `<line x1="${sx(p, 43)}" y1="${y}" x2="${sx(p, 47)}" y2="${y}" stroke="${C.muted}" stroke-width="1.4"/>`;
    if (!r.beard) s += dash(1);
    if (!r.kids) s += dash(2);
  });
  const ly = top + PRICES.length * rowH + 20;
  s += `<circle cx="6" cy="${ly - 4}" r="4.5" fill="${C.ink}"/>` + text(16, ly, 'Published price', { size: 9, fill: C.ink2 });
  s += `<line x1="112" y1="${ly - 4}" x2="132" y2="${ly - 4}" stroke="${C.ink}" stroke-width="5" opacity="0.35" stroke-linecap="round"/>` + text(140, ly, 'Published range', { size: 9, fill: C.ink2 });
  s += `<path d="M 236 ${ly - 4} l 12 0 m -4 -3.5 l 4 3.5 l -4 3.5" fill="none" stroke="${C.ink}" stroke-width="1.3"/>` + text(254, ly, '“From” price ($X+)', { size: 9, fill: C.ink2 });
  s += `<circle cx="356" cy="${ly - 4}" r="4.5" fill="${C.paper}" stroke="${C.accent}" stroke-width="2"/>` + text(366, ly, 'P.R. full haircut + beard shape-up ($63, 60 min)', { size: 9, fill: C.ink2 });
  s += `<line x1="606" y1="${ly - 4}" x2="618" y2="${ly - 4}" stroke="${C.muted}" stroke-width="1.4"/>` + text(624, ly, 'not listed', { size: 9, fill: C.ink2 });
  const svg = svgRoot(W, ly + 6, 'Published price comparison: adult cut, cut plus beard, kids', s);
  return figure({
    kicker: 'Figure 3 · Price positioning',
    title: 'P.R.’s $43 cut sits near the top of the published menus, so inclusions must carry the price',
    sub: 'Among the adult-cut prices compared, only Jeremy’s ($45) is higher than P.R.’s $43 (45 min, towels included); Eminence lists “from $35”. The report’s answer is a transparent $43 / $53 / $63 comparison, with no “cheapest” or “exclusive” claim.',
    svg,
    caption: 'Source: Competitor comparison table and P.R. baseline (SQUIRE: Hair Cut 45 min/$43; haircut + beard line-up 45 min/$53; full haircut/beard shape-up 60 min/$63; Kids Cutz 30 min/$33, ages 5–15). Competitor figures are published USD prices, often from cached pages: verify before any public comparison. Like-for-like inclusions are not established (e.g. The Culture lists fade $30–$40; Faded lists fade and fade + beard). Shops whose prices were not published or were U (the board-ranked map-pack sites, Barber Lab, Born Cutterz, Amanda’s, Fademaster) are omitted rather than estimated. Premium packages are excluded.',
  });
}

function oppViz() {
  const W = 680, labelW = 60, cols = ['small', 'small–medium', 'medium'], rows = ['P1', 'P2'];
  const colW = (W - labelW) / 3, chipH = 34, cellPad = 8, head = 28;
  const per = (p, e) => OPPS.filter((o) => o.p === p && o.effort === e);
  const rowHs = rows.map((p) => Math.max(...cols.map((e) => per(p, e).length)) * (chipH + 6) + cellPad * 2 - 6);
  let s = '';
  cols.forEach((c, i) => { s += text(labelW + colW * i + 8, 16, `EFFORT: ${c.toUpperCase()}`, { size: 9, weight: 700, ls: 1 }); });
  s += `<path d="M ${labelW + 8} ${head - 4} L ${W - 12} ${head - 4}" stroke="${C.ink}" stroke-width="1.2"/><path d="M ${W - 18} ${head - 8} L ${W - 12} ${head - 4} L ${W - 18} ${head}" fill="none" stroke="${C.ink}" stroke-width="1.2"/>`;
  let y = head + 4;
  rows.forEach((p, ri) => {
    const h = rowHs[ri];
    s += `<rect x="0" y="${y}" width="${labelW - 8}" height="${h}" rx="3" fill="${p === 'P1' ? C.ink : C.cream2}"/>`;
    s += text((labelW - 8) / 2, y + h / 2 + 5, p, { size: 14, weight: 700, anchor: 'middle', fill: p === 'P1' ? C.cream : C.ink, family: 'mono' });
    cols.forEach((e, ci) => {
      const x = labelW + colW * ci;
      s += `<rect x="${x}" y="${y}" width="${colW - 6}" height="${h}" rx="3" fill="${C.cream}"/>`;
      if (!per(p, e).length) s += text(x + (colW - 6) / 2, y + h / 2 + 4, 'none at this effort', { size: 9, fill: C.muted, anchor: 'middle', italic: true });
      per(p, e).forEach((o, k) => {
        const cy = y + cellPad + k * (chipH + 6);
        const hi = o.n <= 3;
        s += `<rect x="${x + 6}" y="${cy}" width="${colW - 18}" height="${chipH}" rx="3" fill="${C.paper}" stroke="${hi ? C.accent : C.rule}" stroke-width="${hi ? 1.4 : 1}"/>`;
        s += `<circle cx="${x + 21}" cy="${cy + chipH / 2}" r="10" fill="${hi ? C.accent : C.ink}"/>` + text(x + 21, cy + chipH / 2 + 4, String(o.n), { size: 10.5, weight: 700, anchor: 'middle', fill: C.paper });
        s += text(x + 37, cy + 15, o.label, { size: 9.6, weight: 700 });
        s += text(x + 37, cy + 27, o.url, { size: 8.2, fill: C.muted, family: 'mono' });
      });
    });
    y += h + 8;
  });
  const svg = svgRoot(W, y, 'Ranked opportunities by priority and effort', s);
  return figure({
    kicker: 'Figure 4 · Opportunity map',
    title: 'Nine ranked opportunities by priority and published effort',
    sub: 'Seven are P1, two are P2; no P0, because P0 is reserved for confirmed access/indexing failures and none can be assigned to an unbuilt site. Numbers are the published order; the top three are outlined in copper.',
    svg,
    caption: 'Source: “Opportunity gaps, ranked”. Priority reflects business fit and evidence, not fabricated volume or difficulty; these are sample-relative opportunities, not claims that nobody in Houston does them. Every item carries owner dependencies (menu approval, Spanish review, consented photos, GBP access) listed in the table that follows.',
  });
}

function glance() {
  return `<div class="glance">
  <div class="tile accent"><b>#1</b><span>Dream Chasers: the only business in both board-supplied lists (map pack 4, organic 1)</span></div>
  <div class="tile"><b>7</b><span>board-ranked businesses for “barber Humble TX” (4 map pack + 4 organic, 1 overlap)</span></div>
  <div class="tile"><b>12</b><span>businesses in the original secondary set, not a claimed Google top 12</span></div>
  <div class="tile"><b>9</b><span>exact queries sampled; map pack <span class="ev ev-u">U</span> for all 9 rows</span></div>
</div>`;
}

/* ---------------------------------------------------------------- config ---- */

export default {
  source: 'docs/research/competitor-analysis.md',
  output: 'competitor-analysis',
  title: 'Competitor Websites & Search Presence',
  kicker: 'Research report · SEO / AEO / GEO',
  subtitle: 'Who P.R. Barber Studio competes with in Humble search, what their sites publish, and where the openings are.',
  date: 'November 29, 2026',
  preparedByHtml: 'Sam, SEO/AEO/GEO (research)<br>Avery, Design (report layout)',
  sourceLineHtml: '<code>docs/research/competitor-analysis.md</code><br>Research date Nov 28, 2026',
  coverNoteHtml: 'Evidence labels used throughout: <span class="ev ev-p">P</span> primary (business site or its booking profile) · <span class="ev ev-s">S</span> secondary (directory or search excerpt) · <span class="ev ev-u">U</span> unverified / unavailable. “Not found” means not found in this sample, never proof of nonexistence. Visual design is a neutral report template, not the client brand.',
  runningHead: 'P.R. Barber Studio · Competitor Analysis',
  runningHeadRight: 'Research Nov 28, 2026 · Internal',
  runningFoot: 'Source: docs/research/competitor-analysis.md · Figures use only data in the source',
  tocDepth: 3,
  // Evidence legend lives on the cover note and in section 01; the 3-level TOC fills its page.
  pageBreakBefore: [
    'Verified local rankings (board, Nov 2026)',
    'Query-by-query discovery snapshot',
    'Competitor comparison',
    'Per-competitor audit notes',
    'P.R. Barber Studio baseline',
    'Opportunity gaps, ranked',
    'Proposed website structure and intent map',
    'Technical handoff requirements for later implementation',
  ],
  callouts: [
    { heading: 'Decision and evidence limits', kind: 'decision', label: 'Decision', take: 1 },
    { heading: 'Decision and evidence limits', kind: 'limits', label: 'Evidence limits', skip: 1, allowBreak: true },
    { heading: 'Review checklist / unresolved dependencies', kind: 'limits', label: 'Unfinished verification & owner inputs' },
  ],
  autoCallouts: [
    { match: '^Priority:', kind: 'decision', label: 'Priority' },
    { match: '^Source: company board', kind: 'limits', label: 'Source & limits' },
    { match: '^Performance test log:', kind: 'limits', label: 'Performance test log' },
    { match: '^Named ICP competitors:', kind: 'note', label: 'Named ICP competitors' },
    { match: '^Required controlled local follow-up:', kind: 'note', label: 'Next measurement' },
    { match: '^AI answer-check protocol:', kind: 'note', label: 'Next measurement' },
  ],
  inserts: [
    { heading: 'Decision and evidence limits', where: 'start', html: glance() },
    { heading: 'Verified local rankings (board, Nov 2026)', where: 'after-table', html: rankingViz() },
    { heading: 'Competitor comparison', where: 'start', html: matrixViz() },
    { heading: 'Competitor comparison', where: 'end', html: `<div class="break-before"></div>${priceViz()}` },
    { heading: 'Opportunity gaps, ranked', where: 'start', html: oppViz() },
  ],
  // table index in document order → options
  tables: {
    2: { className: 'compact', widths: ['13%', '16%', '19%', '17%', '14%', '21%'] },
    4: { className: 'compact', widths: ['10%', '17%', '30%', '21%', '22%'] },
  },
};
