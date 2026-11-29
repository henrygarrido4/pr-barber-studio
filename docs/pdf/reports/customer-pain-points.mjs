/* Report config: Customer pain points and Meta ad angles.
 * Source (read-only): docs/research/customer-pain-points.md
 *
 * RULE: every number, name, Q-ID and claim in the visuals below is copied from the source
 * markdown (section noted beside each dataset). Counts are observed-corpus frequencies
 * (40 retained statements), never local prevalence. Personas are ICP hypotheses.
 */
import { C, esc, figure, text, svgBadge, defs, svgRoot } from '../_template/viz.mjs';

/* ------------------------------------------------------------------ data ---- */

// § Corpus and counting method
const CORPUS = { statements: 40, extracts: 44, reddit: 31, local: 9, threads: 5, pages: 5 };

// § Pain inventory and persona map — "Complaint or mixed statements / 40; desire support / 40"
// and "Hardest-hit persona (editorial)". note = caveat the source bolds or states for that row.
const PAINS = [
  { code: 'P1', name: 'Bad finish or wrong cut', c: 11, d: 1, persona: 'reg' },
  { code: 'P2', name: 'Price/value mismatch', c: 12, d: 0, persona: 'reg' },
  { code: 'P3', name: 'Waiting despite an appointment', c: 4, d: 0, persona: 'upg' },
  { code: 'P4', name: 'Unclear or changing charges', c: 3, d: 0, persona: 'reg' },
  { code: 'P5', name: 'Instructions ignored', c: 4, d: 2, persona: 'reg' },
  { code: 'P6', name: 'Fixing paid work at home', c: 1, d: 0, persona: 'upg', note: 'Only one account' },
  { code: 'P7', name: 'Losing control of which barber', c: 3, d: 0, persona: 'reg' },
  { code: 'P8', name: 'Lead time / slot does not fit life', c: 2, d: 1, persona: 'upg' },
  { code: 'P9', name: 'Inconsistent outcomes', c: 4, d: 2, persona: 'reg' },
  { code: 'P10', name: 'Travel / nearby option falls short', c: 1, d: 2, persona: 'upg', note: 'Mostly willingness to travel' },
  { code: 'P11', name: 'Uncomfortable atmosphere', c: 2, d: 2, persona: 'bor', note: 'Cultural mapping weak' },
  { code: 'P12', name: 'Feeling rushed at the end', c: 1, d: 1, persona: 'upg', note: 'One complaint account' },
  { code: 'P13', name: 'Child distress / suitability', c: 2, d: 4, persona: 'dad', note: 'Age caution (5–15)' },
];

// § Four-persona use and evidence strength (exact persona names + supporting Q-IDs)
const PERSONAS = [
  { id: 'reg', name: 'The Regular', ev: 'Q03–Q06, Q14, Q17–Q18; Q15–Q16' },
  { id: 'dad', name: 'The Family Dad', ev: 'Q29–Q33, Q37–Q38, Q40' },
  { id: 'bor', name: 'The Boricua / Caribbean Loyalist', ev: 'Q16, Q20, Q36 · cultural voice U', u: true },
  { id: 'upg', name: 'The Atascocita / Kingwood Upgrader', ev: 'Q06, Q12–Q13, Q19–Q20, Q22, Q26' },
];

// § Meta ad angle bank — ID, pains, Q-IDs, hook, audience (persona ids), destination, proof gate
// (gate text is copied from the "Required proof before use" column; A3 hold from "Why A1–A3 first").
const ANGLES = [
  { id: 'A1', top: true, theme: 'Finished-cut gallery', pains: ['P1', 'P9'], q: 'Q03 · Q14 · Q17 · Q44', aud: ['reg', 'upg'],
    hook: 'See the finish before choosing the chair.', dest: '/gallery/, then booking',
    gate: 'Original recent images, consent, correct barber attribution and confirmed service scope.' },
  { id: 'A2', top: true, theme: 'Price & inclusions clarity', pains: ['P2', 'P4'], q: 'Q03 · Q05 · Q41 · Q42', aud: ['reg', 'upg'],
    hook: 'Know the price. Know what comes with the cut.', dest: '/services/',
    gate: 'Reconcile owner-approved menu, extras and fees with SQUIRE. ICP figures ($43/$53/$63) are context, not approved live ad prices.' },
  { id: 'A3', top: true, theme: 'Booking walkthrough', pains: ['P7', 'P8'], q: 'Q13 · Q17 · Q22 · Q43', aud: ['reg', 'upg'],
    hook: 'Choose the barber. Check the time. Plan the visit.', dest: '/book/',
    gate: 'Test provider selection and actual mobile flow first. A3 is held if provider selection cannot be demonstrated.' },
  { id: 'A4', theme: 'Consultation', pains: ['P5'], q: 'Q18 · Q28 · Q39', aud: ['reg'],
    hook: 'A reference photo is a good place to start.', dest: '/services/haircuts/',
    gate: 'Owner confirms consultation practice; footage must demonstrate it.' },
  { id: 'A5', theme: 'Kids age scope', pains: ['P13'], q: 'Q29 · Q30 · Q33 · Q38', aud: ['dad'],
    hook: 'Plan the kids’ cut before the chair.', dest: '/services/kids-haircuts/',
    gate: 'Reconfirm ages/menu and parent instructions; guardian permission for imagery.' },
  { id: 'A6', theme: 'Visit expectations', pains: ['P3', 'P12'], q: 'Q12 · Q27 · Q35', aud: ['upg'],
    hook: 'Make the appointment part of the plan.', dest: '/visit/',
    gate: 'Owner-approved duration, arrival and late-running communication guidance.' },
  { id: 'A7', theme: 'Shop tour', pains: ['P11'], q: 'Q21 · Q23 · Q36', aud: ['bor', 'reg'],
    hook: 'Get a feel for the shop before the first cut.', dest: '/about/',
    gate: 'Actual team and consented footage; owner-approved biography.' },
  { id: 'A8', theme: 'Location & drive', pains: ['P10'], q: 'Q19 · Q20 · Q26', aud: ['upg'],
    hook: 'Find the chair before making the drive.', dest: '/visit/',
    gate: 'Approved address/suite, map pin and entrance.' },
];

// § Meta compliance notes + § Small test proposal + § Brief (budget) — company constraints, verbatim terms
const BANNED = ['“Only shop with hot towels”', '“Hablamos español”', 'Next-day / guaranteed availability',
  'Fabricated testimonials or service capability', 'Unapproved remedy guarantee', 'Ethnic targeting'];

/* -------------------------------------------------------------- helpers ---- */

/** Greedy word wrap for SVG text (approx. Inter advance ≈ 0.53em). */
function wrap(str, maxW, size) {
  const max = Math.max(8, Math.floor(maxW / (size * 0.53)));
  const out = [];
  let line = '';
  for (const w of str.split(/\s+/)) {
    if ((line + ' ' + w).trim().length > max && line) { out.push(line); line = w; } else line = (line + ' ' + w).trim();
  }
  if (line) out.push(line);
  return out;
}
const lines = (x, y, arr, lh, o) => arr.map((l, i) => text(x, y + i * lh, l, o)).join('');
const personaName = (id) => PERSONAS.find((p) => p.id === id).name;

/* --------------------------------------------------------------- visuals ---- */

function glance() {
  return `<div class="glance">
  <div class="tile accent"><b>${CORPUS.statements}</b><span>retained unique customer statements, the denominator for every count</span></div>
  <div class="tile"><b>${CORPUS.extracts}</b><span>verbatim extracts, each with a Q-ID (Q01–Q44)</span></div>
  <div class="tile"><b>${CORPUS.reddit} / ${CORPUS.local}</b><span>Reddit statements / secondary local review statements</span></div>
  <div class="tile"><b>$0</b><span>research and media spend; any launch needs CEO/owner approval</span></div>
</div>`;
}

function painViz() {
  const W = 680, labelW = 214, rowH = 23, top = 46, max = 12;
  const plotW = W - labelW - 150; // leave room for value + note
  const sx = (v) => (v / max) * plotW;
  const rows = [...PAINS].sort((a, b) => b.c - a.c || b.d - a.d || +a.code.slice(1) - +b.code.slice(1));
  let s = defs();
  // header + scale
  s += text(0, 14, 'PAIN · CODES ARE NOT PRIORITIES', { size: 8.5, weight: 700, ls: 1.2, fill: C.muted });
  s += text(labelW, 14, 'STATEMENTS OUT OF 40', { size: 8.5, weight: 700, ls: 1.2, fill: C.muted });
  [0, 4, 8, 12].forEach((t) => {
    const x = labelW + sx(t);
    s += `<line x1="${x}" y1="${top - 8}" x2="${x}" y2="${top + rows.length * rowH}" stroke="${C.rule}" stroke-width="0.6"/>`;
    s += text(x, top - 13, String(t), { size: 8, fill: C.muted, anchor: 'middle' });
  });
  rows.forEach((p, i) => {
    const y = top + i * rowH, big = p.c >= 11;
    s += text(0, y + 14, p.code, { size: 9, weight: 700, family: 'mono', fill: big ? C.accent : C.ink });
    s += text(30, y + 14, p.name, { size: 9.5, weight: big ? 700 : 400 });
    // complaint/mixed bar (solid) + desire support bar (outline) stacked thin
    s += `<rect x="${labelW}" y="${y + 3}" width="${Math.max(sx(p.c), 1.5)}" height="10" rx="1.5" fill="${big ? C.accent : C.ink}"/>`;
    if (p.d) s += `<rect x="${labelW}" y="${y + 15}" width="${sx(p.d)}" height="5" rx="1" fill="${C.paper}" stroke="${C.ink2}" stroke-width="0.9"/>`;
    const vx = labelW + sx(p.c) + 6;
    s += text(vx, y + 12, `${p.c}/40`, { size: 9, weight: 700, fill: big ? C.accent : C.ink });
    if (p.d) s += text(labelW + sx(p.d) + 5, y + 21.5, `+${p.d} desire`, { size: 7.5, fill: C.muted });
    if (p.note) {
      const nx = labelW + plotW + 34;
      s += `<rect x="${nx - 4}" y="${y + 2}" width="${W - nx + 4}" height="15" rx="2" fill="url(#hatch)" stroke="${C.accent}" stroke-width="0.7" stroke-dasharray="2 1.5"/>`;
      s += text(nx + 2, y + 13, p.note, { size: 8, weight: 600, fill: C.accent });
    }
  });
  // legend
  const ly = top + rows.length * rowH + 22;
  s += `<rect x="0" y="${ly - 9}" width="18" height="10" rx="1.5" fill="${C.ink}"/>` + text(24, ly, 'Complaint or mixed statements (of 40)', { size: 9, fill: C.ink2 });
  s += `<rect x="230" y="${ly - 6}" width="18" height="5" rx="1" fill="${C.paper}" stroke="${C.ink2}"/>` + text(254, ly, 'Positive desire support (of 40)', { size: 9, fill: C.ink2 });
  s += `<rect x="430" y="${ly - 10}" width="18" height="12" rx="2" fill="url(#hatch)" stroke="${C.accent}" stroke-dasharray="2 1.5"/>` + text(454, ly, 'Corroboration / scope caveat in source', { size: 9, fill: C.ink2 });
  return figure({
    kicker: 'Figure 1 · Observed corpus frequency',
    title: 'Which pains show up most in the 40 coded statements',
    sub: 'Price/value mismatch (P2, 12/40) and bad finish or wrong cut (P1, 11/40) lead. Everything else is 4/40 or fewer. <b>This is frequency in a selected sample, not local prevalence.</b>',
    svg: svgRoot(W, ly + 8, 'Bar chart of pain codes P1 to P13 by complaint count out of 40 retained statements', s),
    caption: 'Source: § Pain inventory and persona map, column “Complaint or mixed statements / 40; desire support / 40”. Denominator: 40 retained unique statements from five Reddit threads and five local review pages (§ Corpus and counting method). Multi-tags are allowed, so bars do not sum to 40. The source calls these “rough editorial coding, not statistical frequency estimates”; it is a convenience sample with negative-search bias, and no quote is from a verified P.R. customer. Sorted by count for reading; P-codes themselves are not priorities.',
  });
}

function personaViz() {
  const W = 680, labelW = 200, colW = (W - labelW) / PAINS.length, headH = 34, rowH = 46;
  let s = defs();
  // hypothesis band
  s += `<rect x="0" y="0" width="${W}" height="16" rx="2" fill="url(#hatch)" stroke="${C.accent}" stroke-width="0.8" stroke-dasharray="3 2"/>`;
  s += text(W / 2, 11.5, 'ALL PERSONA ASSIGNMENTS ARE EDITORIAL HYPOTHESES FROM THE ICP, NOT FACTS ABOUT QUOTED PEOPLE', { size: 7.8, weight: 700, ls: 0.6, fill: C.accent, anchor: 'middle' });
  const hy = 16 + headH;
  PAINS.forEach((p, i) => {
    const cx = labelW + colW * i + colW / 2;
    s += text(cx, hy - 8, p.code, { size: 8.5, weight: 700, family: 'mono', anchor: 'middle' });
  });
  s += `<line x1="0" y1="${hy - 2}" x2="${W}" y2="${hy - 2}" stroke="${C.ink}" stroke-width="1.5"/>`;
  PERSONAS.forEach((per, ri) => {
    const y = hy + ri * rowH;
    if (ri % 2) s += `<rect x="0" y="${y}" width="${W}" height="${rowH}" fill="#fbf8f2"/>`;
    s += text(6, y + 17, per.name, { size: 9.6, weight: 700 });
    s += text(6, y + 31, per.ev, { size: 7.6, fill: per.u ? C.accent : C.muted, family: 'mono' });
    if (per.u) { const [b] = svgBadge(6, y + 42, 'U'); s += b + text(24, y + 42, 'no verified Boricua/Caribbean customer statement', { size: 7, fill: C.accent }); }
    PAINS.forEach((p, ci) => {
      const cx = labelW + colW * ci + colW / 2, cy = y + 16;
      s += `<line x1="${labelW + colW * ci}" y1="${y}" x2="${labelW + colW * ci}" y2="${y + rowH}" stroke="${C.rule}" stroke-width="0.5"/>`;
      if (p.persona === per.id) {
        const fill = per.u ? 'url(#hatch)' : C.ink;
        s += `<circle cx="${cx}" cy="${cy}" r="8" fill="${fill}" stroke="${per.u ? C.accent : C.ink}" stroke-width="1.2"${per.u ? ' stroke-dasharray="2 1.5"' : ''}/>`;
      }
      const angles = ANGLES.filter((a) => a.pains.includes(p.code) && a.aud.includes(per.id)).map((a) => a.id);
      if (angles.length) {
        const top3 = ANGLES.some((a) => angles.includes(a.id) && a.top);
        s += text(cx, y + 37, angles.join(' '), { size: 7.8, weight: 700, anchor: 'middle', fill: top3 ? C.accent : C.ink2, family: 'mono' });
      }
    });
  });
  const by = hy + PERSONAS.length * rowH;
  s += `<line x1="0" y1="${by}" x2="${W}" y2="${by}" stroke="${C.ink}" stroke-width="1"/>`;
  const ly = by + 20;
  s += `<circle cx="8" cy="${ly - 4}" r="7" fill="${C.ink}"/>` + text(22, ly, 'Hardest-hit persona for that pain (inventory, editorial)', { size: 9, fill: C.ink2 });
  s += text(318, ly, 'A1', { size: 9, weight: 700, family: 'mono', fill: C.accent }) + text(336, ly, 'Draft angle aimed at that persona (top 3 in copper)', { size: 9, fill: C.ink2 });
  return figure({
    kicker: 'Figure 2 · Persona × pain (hypotheses)',
    title: 'Where each pain lands across the four ICP personas',
    sub: 'The Regular carries most pains (P1, P2, P4, P5, P7, P9) and the Upgrader carries the time and travel ones (P3, P6, P8, P10, P12). The Family Dad maps to P13 only, and the Boricua / Caribbean Loyalist to P11, where the evidence is weakest.',
    svg: svgRoot(W, ly + 8, 'Matrix of four ICP personas against pain codes P1 to P13, marking the hardest-hit persona and the draft ad angles aimed at each', s),
    caption: 'Source: § Pain inventory and persona map (column “Hardest-hit persona (editorial)”), § Four-persona use and evidence strength (Q-IDs under each name) and § Meta ad angle bank (column “Audience / awareness”). One dot per pain, because the inventory names one hardest-hit persona per row. Persona labels are internal planning hypotheses, not selectable audiences; reviewer age, ethnicity, income and persona membership are unknown.',
  });
}

function angleViz() {
  const W = 680, gap = 10;
  let s = defs();
  // --- top 3: large cards
  const tw = (W - gap * 2) / 3, th = 184;
  s += text(0, 12, 'TEST FIRST · A1 VS A2, THEN A3', { size: 8.5, weight: 700, ls: 1.3, fill: C.accent });
  ANGLES.filter((a) => a.top).forEach((a, i) => {
    const x = i * (tw + gap), y = 20;
    s += `<rect x="${x}" y="${y}" width="${tw}" height="${th}" rx="4" fill="${C.accentSoft}" stroke="${C.accent}" stroke-width="1.4"/>`;
    s += `<rect x="${x}" y="${y}" width="${tw}" height="30" rx="4" fill="${C.accent}"/><rect x="${x}" y="${y + 20}" width="${tw}" height="10" fill="${C.accent}"/>`;
    s += text(x + 12, y + 20, a.id, { size: 13, weight: 700, fill: C.paper, family: 'mono' });
    s += text(x + 42, y + 20, a.theme, { size: 10, weight: 700, fill: C.paper });
    let yy = y + 50;
    s += lines(x + 12, yy, wrap(`“${a.hook}”`, tw - 24, 12), 15, { size: 12, weight: 700, family: 'display' });
    yy += wrap(`“${a.hook}”`, tw - 24, 12).length * 15 + 4;
    s += text(x + 12, yy, `${a.pains.join(' / ')} · ${a.q}`, { size: 7.8, family: 'mono', fill: C.ink2 });
    s += text(x + 12, yy + 13, `→ ${a.dest}`, { size: 7.8, family: 'mono', fill: C.ink2 });
    s += text(x + 12, yy + 26, a.aud.map(personaName).join(' · ').replace('The Atascocita / Kingwood ', ''), { size: 7.8, fill: C.muted });
    // gate box
    const gy = yy + 36, gl = wrap(a.gate, tw - 32, 8.2);
    s += `<rect x="${x + 8}" y="${gy}" width="${tw - 16}" height="${y + th - 8 - gy}" rx="3" fill="${C.paper}" stroke="${C.accent}" stroke-dasharray="3 2"/>`;
    s += text(x + 16, gy + 13, 'PROOF GATE', { size: 7.2, weight: 700, ls: 1.2, fill: C.accent });
    s += lines(x + 16, gy + 26, gl, 11, { size: 8.2, fill: C.ink });
  });
  // --- A4–A8: compact rows
  const ry = 20 + th + 26, rh = 46;
  s += text(0, ry - 8, 'LATER CANDIDATES · SAME RULE: NO PROOF, NO AD', { size: 8.5, weight: 700, ls: 1.3, fill: C.muted });
  ANGLES.filter((a) => !a.top).forEach((a, i) => {
    const y = ry + i * (rh + 5);
    s += `<rect x="0" y="${y}" width="${W}" height="${rh}" rx="3" fill="${C.cream}"/>`;
    s += text(10, y + 17, a.id, { size: 11, weight: 700, family: 'mono' });
    s += text(40, y + 16, a.theme, { size: 9, weight: 700 });
    s += text(40, y + 30, `${a.pains.join(' / ')} · ${a.q}`, { size: 7.6, family: 'mono', fill: C.muted });
    s += lines(186, y + 16, wrap(`“${a.hook}”`, 250, 9.6), 12, { size: 9.6, weight: 700, family: 'display' });
    s += text(186, y + 38, `→ ${a.dest}`, { size: 7.6, family: 'mono', fill: C.ink2 });
    s += `<line x1="448" y1="${y + 7}" x2="448" y2="${y + rh - 7}" stroke="${C.accent}" stroke-dasharray="2 2"/>`;
    s += text(458, y + 14, 'PROOF GATE', { size: 6.8, weight: 700, ls: 1.1, fill: C.accent });
    s += lines(458, y + 26, wrap(a.gate, W - 466, 8), 10.5, { size: 8, fill: C.ink });
  });
  const H = ry + 5 * (rh + 5);
  return figure({
    kicker: 'Figure 3 · Meta ad angle board',
    title: 'Eight draft angles, each locked behind its proof gate',
    sub: 'A1 finished-cut gallery, A2 price clarity and A3 booking walkthrough come first because they answer the strongest pains with proof the owner can supply. The source calls these editorial priorities, not predicted winners.',
    svg: svgRoot(W, H, 'Ad angle board: A1 to A3 highlighted as the first test, A4 to A8 as later candidates, each with its required proof', s),
    caption: 'Source: § Meta ad angle bank (hooks, P-codes, Q-IDs, destinations and the “Required proof before use” column, shortened to its first requirement) and “Why A1–A3 first”. Destinations are proposed SEO-plan URLs, not confirmed live pages. No hook is a customer testimonial. Full gates, including the no-promise limits, are in the table below.',
  });
}

function gatesViz() {
  const W = 680;
  const steps = [
    ['1', 'Owner supplies proof', 'Permissioned original work, menu reconciled with SQUIRE, tested mobile booking flow'],
    ['2', 'Riley claim review', 'Verifies the final ad and its destination before approval'],
    ['3', 'Owner + CEO approve', 'Creative and destination together, plus budget cap and acceptable acquisition cost'],
    ['4', 'Meta review', 'Approval not guaranteed; creative and destination can be reviewed again'],
  ];
  const sw = 150, sg = (W - sw * 4) / 3, top = 8, sh = 96;
  let s = defs();
  steps.forEach(([n, t, d], i) => {
    const x = i * (sw + sg);
    s += `<rect x="${x}" y="${top}" width="${sw}" height="${sh}" rx="4" fill="${C.paper}" stroke="${C.ink}" stroke-width="1"/>`;
    s += `<circle cx="${x + 18}" cy="${top + 20}" r="10" fill="${C.ink}"/>` + text(x + 18, top + 24, n, { size: 10, weight: 700, fill: C.paper, anchor: 'middle' });
    s += text(x + 34, top + 24, t, { size: 9.6, weight: 700 });
    s += lines(x + 10, top + 46, wrap(d, sw - 20, 8.2), 11.5, { size: 8.2, fill: C.ink2 });
    if (i < 3) {
      const ax = x + sw + 3, ay = top + sh / 2;
      s += `<path d="M ${ax} ${ay} L ${ax + sg - 8} ${ay}" stroke="${C.accent}" stroke-width="1.6"/><path d="M ${ax + sg - 9} ${ay - 4} L ${ax + sg - 3} ${ay} L ${ax + sg - 9} ${ay + 4} Z" fill="${C.accent}"/>`;
    }
  });
  // status strip: where things stand today
  const y2 = top + sh + 14;
  s += `<rect x="0" y="${y2}" width="${W}" height="34" rx="3" fill="url(#hatch)" stroke="${C.accent}" stroke-dasharray="3 2"/>`;
  s += text(12, y2 + 22, 'TODAY', { size: 8.5, weight: 800, ls: 1.4, fill: C.accent });
  s += text(66, y2 + 22, 'Stopped before step 1 · media spend $0 until an owner-approved cap · no campaign, post or customer contact', { size: 9.6, weight: 700, fill: C.accent });
  // banned claims
  const y3 = y2 + 56;
  s += text(0, y3, 'NEVER IN COPY, AT ANY STAGE', { size: 8.5, weight: 700, ls: 1.3, fill: C.ink });
  let cx = 0, cy = y3 + 10;
  BANNED.forEach((b) => {
    const w = b.length * 5.0 + 26;
    if (cx + w > W) { cx = 0; cy += 24; }
    s += `<rect x="${cx}" y="${cy}" width="${w}" height="18" rx="9" fill="${C.cream}" stroke="${C.rule}"/>`;
    s += `<line x1="${cx + 9}" y1="${cy + 5}" x2="${cx + 15}" y2="${cy + 13}" stroke="${C.accent}" stroke-width="1.5"/><line x1="${cx + 15}" y1="${cy + 5}" x2="${cx + 9}" y2="${cy + 13}" stroke="${C.accent}" stroke-width="1.5"/>`;
    s += text(cx + 20, cy + 12.5, b, { size: 8.6, fill: C.ink });
    cx += w + 8;
  });
  return figure({
    kicker: 'Figure 4 · Compliance & launch gates',
    title: 'Nothing runs until the owner supplies proof and approves a cap',
    sub: 'Every concept is gated on owner-supplied proof. Missing proof holds that claim or concept, not the completed research.',
    svg: svgRoot(W, cy + 24, 'Launch gate flow: owner proof, claim review, owner and CEO approval, Meta review; today stopped before step 1 with $0 spend', s),
    caption: 'Source: § Brief, intent and measurement (budget $0; CEO/owner approval before spend or contact), § Small test proposal and approval handoff (owner + Riley claim/launch review, separate approved cap), § Objection → required proof map (Riley verifies ad and destination) and § Meta compliance notes (Meta review; company constraints). Meta’s detailed personal-attributes and health/wellness pages returned 429; their current wording stays U.',
    className: 'gates',
  });
}

/* ---------------------------------------------------------------- config ---- */

export default {
  source: 'docs/research/customer-pain-points.md',
  output: 'customer-pain-points',
  title: 'Customer Pain Points & Meta Ad Angles',
  kicker: 'Research report · Meta ads',
  subtitle: 'What frustrates barbershop customers in their own words, how it maps to the four ICP personas, and which proof-gated ad angles to test first.',
  date: 'November 29, 2026',
  preparedByHtml: 'Sam, SEO/AEO/GEO (source mining)<br>Riley, Marketing (synthesis)<br>Avery, Design (report layout)',
  sourceLineHtml: '<code>docs/research/customer-pain-points.md</code><br>Retrieved Nov 28, 2026 (America/Chicago)',
  coverNoteHtml: 'Evidence labels used throughout: <b>V-text</b> wording readable in the retrieved source · <b>S-text</b> wording readable in a secondary reproduction · <span class="ev ev-u">U</span> unverified. Every quote keeps its Q-ID (Q01–Q44) and S-ID. Counts are observed frequency in a 40-statement selected corpus, <b>not local prevalence</b>. Personas are ICP hypotheses. No quote is from a verified P.R. customer. Visual design is a neutral report template, not the client brand.',
  runningHead: 'P.R. Barber Studio · Customer Pain Points',
  runningHeadRight: 'Research Nov 28, 2026 · Internal',
  runningFoot: 'Source: docs/research/customer-pain-points.md · Figures use only data in the source',
  tocDepth: 3,
  priorityTokens: false, // P1–P13 are pain codes here, not priorities
  keepWithNext: ['^Q\\d+ / S\\d+'],
  pageBreakBefore: [
    'Pain inventory and persona map',
    'Meta ad angle bank — drafts for approval',
    'Meta compliance notes and source limits',
    'Survey evidence: separate from the quote corpus',
    'Evidence appendix',
    'Quote ledger',
  ],
  callouts: [],
  autoCallouts: [
    { match: '^Reading the counts', kind: 'limits', label: 'How to read the counts' },
    { match: '^Why A1–A3 first', kind: 'decision', label: 'Priority' },
    { match: '^Testimonial format', kind: 'limits', label: 'Not ready' },
    { match: '^Spanish variants', kind: 'note', label: 'Spanish variants' },
    { match: '^Hook character counts', kind: 'note', label: 'Hook length check' },
  ],
  inserts: [
    { heading: 'Executive summary — 10 lines', where: 'start', html: glance() },
    { heading: 'Pain inventory and persona map', where: 'start', html: painViz() },
    { heading: 'Four-persona use and evidence strength', where: 'start', html: personaViz() },
    { heading: 'Meta ad angle bank — drafts for approval', where: 'start', html: angleViz() },
    { heading: 'Meta compliance notes and source limits', where: 'start', html: gatesViz() },
  ],
  tables: {
    0: { className: 'compact', widths: ['20%', '12%', '19%', '49%'] },
    4: { className: 'compact', widths: ['17%', '11%', '25%', '13%', '12%', '22%'] },
    6: { className: 'compact', widths: ['19%', '25%', '27%', '29%'] },
    7: { className: 'compact', widths: ['18%', '36%', '46%'] },
  },
};
