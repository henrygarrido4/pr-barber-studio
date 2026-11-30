/* In-browser layout for the form variant (loaded by _template/form.mjs).
 *
 * 1. Moves every .blk from #flow into fixed 8.5 × 11 in .page sheets. A block is never split,
 *    so a question always stays on one page with its answer space. data-keep-next keeps a
 *    heading with the block after it; data-break-before starts a new page.
 * 2. Fills page numbers ("Page n of N") and [data-ref] page references.
 * 3. Returns every [data-field] rectangle (css px, relative to its page) for pdf-lib.
 */
window.__formLayout = function () {
  const problems = [];
  const doc = document.getElementById('doc');
  const flow = document.getElementById('flow');
  const tpl = document.getElementById('tpl-page');
  const blocks = [...flow.children];

  let body = null;
  const newPage = () => {
    const pg = tpl.content.firstElementChild.cloneNode(true);
    doc.appendChild(pg);
    body = pg.querySelector('.page__body');
    return pg;
  };
  const overflows = () => body.scrollHeight > body.clientHeight + 0.5;

  newPage();
  for (let i = 0; i < blocks.length; i++) {
    const b = blocks[i];
    if (b.dataset.breakBefore && body.children.length) newPage();
    body.appendChild(b);
    if (overflows()) {
      body.removeChild(b);
      if (!body.children.length) { body.appendChild(b); problems.push(`block too tall for one page: ${b.id || b.className}`); continue; }
      newPage();
      body.appendChild(b);
      if (overflows()) problems.push(`block too tall for one page: ${b.id || b.className}`);
    }
    // keep-with-next: if the next block won't fit after this heading, move the heading over
    const nx = blocks[i + 1];
    if (b.dataset.keepNext && nx && body.children.length > 1) {
      body.appendChild(nx);
      const bad = overflows();
      body.removeChild(nx);
      if (bad) { body.removeChild(b); newPage(); body.appendChild(b); }
    }
  }
  flow.remove();

  const pages = [...doc.querySelectorAll('.page')];
  pages.forEach((pg, i) => {
    const n = pg.querySelector('.foot__pg');
    if (n) n.textContent = `Page ${i + 1} of ${pages.length}`;
  });
  const pageOf = (el) => pages.indexOf(el.closest('.page')) + 1;
  for (const r of document.querySelectorAll('[data-ref]')) {
    const t = document.getElementById(r.dataset.ref);
    if (!t) { problems.push(`missing ref target #${r.dataset.ref}`); continue; }
    r.textContent = String(pageOf(t));
  }

  // no flow page may be left empty
  pages.forEach((pg, i) => { const bd = pg.querySelector('.page__body'); if (bd && !bd.children.length) problems.push(`empty page ${i + 1}`); });

  const fields = [];
  for (const el of document.querySelectorAll('[data-field]')) {
    const pg = el.closest('.page');
    const pr = pg.getBoundingClientRect();
    const r = el.getBoundingClientRect();
    if (r.width < 4 || r.height < 4) { problems.push(`zero-size field ${el.dataset.name}`); continue; }
    fields.push({
      page: pages.indexOf(pg), name: el.dataset.name, type: el.dataset.field, multi: !!el.dataset.multi,
      x: r.left - pr.left, y: r.top - pr.top, w: r.width, h: r.height,
    });
  }
  return { pages: pages.length, fields, problems };
};
