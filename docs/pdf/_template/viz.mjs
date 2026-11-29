/* Small helpers for building inline-SVG data visuals in report configs.
 * Visuals are plain SVG strings (no chart library) so they print crisply, keep text
 * selectable, and can only show data a report config passes in explicitly.
 *
 * Colour roles mirror report.css tokens (SVG attributes can't read CSS vars in all
 * contexts, so the values are repeated here — keep them in sync).
 */
export const C = {
  ink: '#1f1c1a', ink2: '#47413c', muted: '#6b635c', cream: '#f6f1e7', cream2: '#ece4d4',
  rule: '#d9cfbd', paper: '#ffffff', accent: '#a64b22', accentSoft: '#f3e3d8',
};

export const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Wrap an SVG in the standard figure chrome. */
export function figure({ kicker = 'Figure', title, sub = '', svg, caption = '', className = '' }) {
  return `<figure class="viz ${className}">
  <div class="viz__kicker">${esc(kicker)}</div>
  <p class="viz__title">${esc(title)}</p>
  ${sub ? `<p class="viz__sub">${sub}</p>` : ''}
  ${svg}
  ${caption ? `<figcaption>${caption}</figcaption>` : ''}
</figure>`;
}

/** SVG text element. opts: size, weight, fill, anchor, family ('mono'|'display'), italic */
export function text(x, y, str, o = {}) {
  const fam = o.family === 'mono' ? 'IBM Plex Mono, monospace' : o.family === 'display' ? 'Playfair Display, Georgia, serif' : 'Inter, Arial, sans-serif';
  return `<text x="${x}" y="${y}" font-size="${o.size || 11}" font-weight="${o.weight || 400}" fill="${o.fill || C.ink}"` +
    ` text-anchor="${o.anchor || 'start'}" font-family="${fam}"${o.italic ? ' font-style="italic"' : ''}` +
    `${o.ls ? ` letter-spacing="${o.ls}"` : ''}>${esc(str)}</text>`;
}

/** Evidence badge drawn in SVG (P solid, S outline, U dashed accent). Returns [svg, width]. */
export function svgBadge(x, y, label) {
  const w = 7 + label.length * 6.2;
  const kind = label === 'P' ? 'p' : label === 'U' ? 'u' : 's';
  const fill = kind === 'p' ? C.ink : kind === 'u' ? C.accentSoft : C.paper;
  const stroke = kind === 'u' ? C.accent : C.ink;
  const tf = kind === 'p' ? C.cream : kind === 'u' ? C.accent : C.ink;
  return [`<rect x="${x}" y="${y - 9}" width="${w}" height="12" rx="2" fill="${fill}" stroke="${stroke}" stroke-width="0.9"${kind === 'u' ? ' stroke-dasharray="2 1.5"' : ''}/>` +
    text(x + w / 2, y, label, { size: 8, weight: 700, fill: tf, anchor: 'middle' }), w];
}

/** Hatch pattern definition for "unverified" fills. Include once per SVG. */
export const defs = (id = 'hatch') => `<defs><pattern id="${id}" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
  <rect width="5" height="5" fill="${C.accentSoft}"/><line x1="0" y1="0" x2="0" y2="5" stroke="${C.accent}" stroke-width="1.1" opacity="0.55"/></pattern></defs>`;

/** Accessible SVG root. */
export const svgRoot = (w, h, label, inner) =>
  `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(label)}" xmlns="http://www.w3.org/2000/svg">${inner}</svg>`;
