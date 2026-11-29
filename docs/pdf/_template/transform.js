/* Runs inside headless Chrome after the markdown has been rendered into #content.
 * Generic for every report; behaviour is driven by the JSON config in #report-config
 * (built from reports/<name>.mjs). Exposes window.__reportTransform().
 *
 * Steps: heading ids + numbering → section callouts → paragraph auto-callouts →
 * visual inserts → table wrappers → evidence badges → TOC.
 */
window.__reportTransform = function () {
  const cfg = JSON.parse(document.getElementById('report-config').textContent);
  const content = document.getElementById('content');
  const norm = (s) => s.replace(/\s+/g, ' ').trim().toLowerCase();
  const slug = (s) => norm(s).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60);
  const problems = [];

  // ---- 1. headings: ids, optional numbering, page starts
  const used = new Set();
  let n2 = 0;
  const headings = [...content.querySelectorAll('h2, h3')];
  for (const h of headings) {
    const text = h.textContent;
    let id = slug(text) || 'section';
    while (used.has(id)) id += '-x';
    used.add(id);
    h.id = id;
    h.dataset.label = text.trim();
    if (h.tagName === 'H2') {
      n2++;
      h.dataset.num = String(n2).padStart(2, '0');
      if (cfg.numberSections !== false) {
        const num = document.createElement('span');
        num.className = 'h-num';
        num.textContent = h.dataset.num;
        h.prepend(num);
      }
      if ((cfg.pageBreakBefore || []).some((t) => norm(t) === norm(text))) h.classList.add('page-start');
    }
  }
  const findHeading = (text) => {
    const h = headings.find((x) => norm(x.dataset.label) === norm(text));
    if (!h) problems.push(`heading not found: "${text}"`);
    return h;
  };
  // block elements that belong to a heading's section (until the next heading of same/higher level)
  const sectionBlocks = (h) => {
    const level = +h.tagName[1];
    const out = [];
    for (let el = h.nextElementSibling; el; el = el.nextElementSibling) {
      if (/^H[1-6]$/.test(el.tagName) && +el.tagName[1] <= level) break;
      out.push(el);
    }
    return out;
  };
  const makeCallout = (kind, label, nodes, allowBreak) => {
    const box = document.createElement('div');
    box.className = `callout callout--${kind}` + (allowBreak ? ' allow-break' : '');
    if (label) {
      const l = document.createElement('div');
      l.className = 'callout__label';
      l.textContent = label;
      box.append(l);
    }
    nodes[0].before(box);
    for (const n of nodes) box.append(n);
    return box;
  };

  // ---- 2. callouts around blocks of a section: {heading, kind, label, skip, take, allowBreak}
  for (const c of cfg.callouts || []) {
    const h = findHeading(c.heading);
    if (!h) continue;
    const blocks = sectionBlocks(h).slice(c.skip || 0, (c.skip || 0) + (c.take ?? 999));
    if (blocks.length) makeCallout(c.kind || 'note', c.label, blocks, c.allowBreak);
  }

  // ---- 3. auto-callouts: paragraphs that start with a bold lead-in matching a pattern
  for (const rule of cfg.autoCallouts || []) {
    const re = new RegExp(rule.match, 'i');
    for (const p of content.querySelectorAll('p')) {
      if (p.closest('.callout')) continue;
      const first = p.firstElementChild;
      if (first && first.tagName === 'STRONG' && p.firstChild === first && re.test(first.textContent)) {
        makeCallout(rule.kind || 'note', rule.label, [p]);
      }
    }
  }
  // markdown blockquotes → note callouts
  for (const bq of content.querySelectorAll('blockquote')) bq.classList.add('callout', 'callout--note');

  // ---- 3b. keepWithNext: ['^Q\\d+'] — a paragraph whose bold lead-in matches is wrapped with its
  // next sibling (e.g. a quote ID line + its blockquote) so the pair never splits across pages.
  for (const pat of cfg.keepWithNext || []) {
    const re = new RegExp(pat, 'i');
    for (const p of [...content.querySelectorAll('p')]) {
      const first = p.firstElementChild;
      const next = p.nextElementSibling;
      if (!first || first.tagName !== 'STRONG' || p.firstChild !== first || !re.test(first.textContent) || !next) continue;
      if (/^H[1-6]$/.test(next.tagName) || p.parentElement.classList.contains('keep-group')) continue;
      const g = document.createElement('div');
      g.className = 'keep-group';
      p.before(g);
      g.append(p, next);
    }
  }

  // ---- 4. inserts: {heading, where: 'start'|'end'|'after-table'|'before-heading', html}
  for (const ins of cfg.inserts || []) {
    const h = findHeading(ins.heading);
    if (!h) continue;
    const tpl = document.createElement('template');
    tpl.innerHTML = ins.html;
    const frag = tpl.content;
    const blocks = sectionBlocks(h);
    const where = ins.where || 'end';
    if (where === 'before-heading') h.before(frag);
    else if (where === 'start') h.after(frag);
    else if (where === 'after-table') {
      const t = blocks.find((b) => b.tagName === 'TABLE' || b.querySelector?.('table'));
      if (!t) problems.push(`no table under "${ins.heading}"`);
      (t || blocks[blocks.length - 1] || h).after(frag);
    } else (blocks[blocks.length - 1] || h).after(frag);
  }

  // ---- 5. tables: wrapper + optional per-table class + column widths
  const tables = [...content.querySelectorAll('table')].filter((t) => !t.closest('figure'));
  tables.forEach((t, i) => {
    const wrap = document.createElement('div');
    wrap.className = 'table-wrap';
    t.before(wrap);
    wrap.append(t);
    const opt = (cfg.tables || {})[i];
    if (opt?.className) wrap.classList.add(...opt.className.split(' '));
    if (opt?.widths) {
      const cg = document.createElement('colgroup');
      for (const w of opt.widths) { const c = document.createElement('col'); c.style.width = w; cg.append(c); }
      t.prepend(cg);
      t.style.tableLayout = 'fixed';
    }
  });

  // ---- 6. evidence badges
  const badge = (cls, txt, title) => {
    const s = document.createElement('span');
    s.className = `ev ev-${cls}`;
    s.textContent = txt;
    if (title) s.title = title;
    return s;
  };
  const evTitle = { p: 'P — primary', s: 'S — secondary', u: 'U — unverified/unavailable' };
  // 6a. link text that begins "P: " / "S: " → badge + remainder
  for (const a of content.querySelectorAll('a')) {
    const m = a.textContent.match(/^(P|S|U):\s+(.*)$/);
    if (m && a.childNodes.length === 1) {
      a.textContent = m[2];
      a.before(badge(m[1].toLowerCase(), m[1], evTitle[m[1].toLowerCase()]), ' ');
    }
  }
  // 6b. bold legend lead-ins "P — primary:" etc.
  for (const s of content.querySelectorAll('strong')) {
    const m = s.textContent.match(/^(P|S|U) — /);
    if (m && s.firstChild.nodeType === 3) {
      s.firstChild.textContent = s.firstChild.textContent.replace(/^(P|S|U) — /, '');
      s.before(badge(m[1].toLowerCase(), m[1]), ' ');
    }
  }
  // 6c. free-standing tokens in text: U, G-S, P0–P3 (skip code/links/svg/headings)
  // priorityTokens: false keeps "P1"… as plain text (for docs where P-codes are not priorities)
  const tokenRe = cfg.badgeTokens === false ? null : cfg.priorityTokens === false
    ? /\b(G-S)\b|(?<![\w/-])(U)(?![\w'’-])/g
    : /\b(G-S)\b|(?<![\w/-])(U)(?![\w'’-])|\b(P[0-3])\b/g;
  if (tokenRe) {
    const walker = document.createTreeWalker(content, NodeFilter.SHOW_TEXT, {
      acceptNode: (n) => n.parentElement.closest('code, pre, a, svg, h1, h2, h3, h4, .ev, .prio, figure, .no-badges')
        ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT,
    });
    const nodes = [];
    while (walker.nextNode()) if (tokenRe.test(walker.currentNode.nodeValue)) nodes.push(walker.currentNode);
    for (const node of nodes) {
      tokenRe.lastIndex = 0;
      const frag = document.createDocumentFragment();
      let last = 0;
      const text = node.nodeValue;
      for (const m of text.matchAll(tokenRe)) {
        frag.append(text.slice(last, m.index));
        if (m[1]) frag.append(badge('s', 'G-S', 'Directory labels the figure Google; current direct Google value U'));
        else if (m[2]) frag.append(badge('u', 'U', evTitle.u));
        else { const c = document.createElement('span'); c.className = `prio prio-${m[3].toLowerCase()}`; c.textContent = m[3]; frag.append(c); }
        last = m.index + m[0].length;
      }
      frag.append(text.slice(last));
      node.replaceWith(frag);
    }
  }

  // ---- 7. TOC (h2 + optional h3)
  const list = document.getElementById('toc-list');
  const depth = cfg.tocDepth || 2;
  for (const h of content.querySelectorAll(depth >= 3 ? 'h2, h3' : 'h2')) {
    const li = document.createElement('li');
    li.className = h.tagName === 'H2' ? 'l2' : 'l3';
    li.innerHTML = `<a href="#${h.id}"><span class="toc-num"></span><span class="toc-label"></span><span class="toc-page" data-target="${h.id}">00</span></a>`;
    li.querySelector('.toc-num').textContent = h.tagName === 'H2' ? h.dataset.num : '';
    li.querySelector('.toc-label').textContent = h.dataset.label;
    list.append(li);
  }

  return { problems, headings: headings.length, tables: tables.length,
    badges: content.querySelectorAll('.ev').length, figures: content.querySelectorAll('figure.viz').length };
};

/* Called by build.mjs between pass 1 and pass 2 with {id: pageNumber}. */
window.__setTocPages = function (pages) {
  for (const el of document.querySelectorAll('.toc-page')) {
    const p = pages[el.dataset.target];
    el.textContent = p ? String(p) : '';
  }
};
