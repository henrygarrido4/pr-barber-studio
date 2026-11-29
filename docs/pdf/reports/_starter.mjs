/* Starter config — copy to reports/<doc-name>.mjs and fill in.
 * Files starting with "_" are skipped by `build.mjs --all`.
 * Rule: visuals may only show numbers/claims present in the source markdown; keep U labels.
 */
import { C, figure, text, svgBadge, defs, svgRoot } from '../_template/viz.mjs';

// const DATA = [...];            // copy values from the markdown, cite the section in a comment
// function myViz() { return figure({ kicker: 'Figure 1 · …', title: '…', sub: '…', svg: svgRoot(680, 300, 'aria label', defs() + '…'), caption: 'Source: … section' }); }

export default {
  source: 'docs/plans/<doc>.md',          // read-only input, relative to repo root
  output: '<doc>',                         // → docs/pdf/<doc>.pdf
  title: 'Report Title',
  kicker: 'Plan · Website',                // small copper line above the cover title
  subtitle: 'One sentence on what the reader gets.',
  date: 'Month D, YYYY',
  preparedByHtml: 'Author, Role<br>Avery, Design (report layout)',
  sourceLineHtml: '<code>docs/plans/<doc>.md</code>',
  coverNoteHtml: '',                       // e.g. evidence-label legend
  runningHead: 'P.R. Barber Studio · Short Title',
  runningHeadRight: 'Internal',
  runningFoot: 'Source: docs/plans/<doc>.md',
  tocDepth: 2,                             // 2 = h2 only, 3 = h2 + h3
  pageBreakBefore: [],                     // h2 texts that should start a new page
  callouts: [                              // box blocks under a heading
    // { heading: 'Decision', kind: 'decision', label: 'Decision', take: 1 },
  ],
  autoCallouts: [                          // paragraphs starting with a bold lead-in
    // { match: '^Priority:', kind: 'decision', label: 'Priority' },
  ],
  inserts: [                               // where: start | end | after-table | before-heading
    // { heading: 'Some heading', where: 'after-table', html: myViz() },
  ],
  tables: {},                              // { <index>: { className: 'compact', widths: ['20%', …] } }
};
