/* Report config: owner questionnaire, INTERNAL answer → site map (for our team only).
 * Source (read-only): docs/content/owner-questionnaire.md, from "## Appendix (internal)" on.
 * Kept out of the owner PDF (owner-questionnaire.pdf) on purpose: it is full of file paths,
 * config keys and gate names, and a separate file can't be forwarded to Johnny by accident.
 * badgeTokens off: "★" and IDs are plain text here, not evidence badges.
 */
export default {
  source: 'docs/content/owner-questionnaire.md',
  output: 'owner-questionnaire-team-map',
  preprocess: (md) => md.slice(md.indexOf('## Appendix (internal)')),
  title: 'Owner questionnaire: where each answer goes',
  kicker: 'Internal · For our team',
  subtitle: 'Maps each question ID in owner-questionnaire.pdf to the site config, copy and gates it unlocks. Do not send to the owner.',
  date: 'November 29, 2026',
  preparedByHtml: 'Isa, Engineering (inventory)<br>Avery, Design (layout)',
  sourceLineHtml: '<code>docs/content/owner-questionnaire.md</code> (appendix)',
  runningHead: 'P.R. Barber Studio · Questionnaire team map',
  runningHeadRight: 'Internal',
  runningFoot: 'Source: docs/content/owner-questionnaire.md',
  tocDepth: 3,
  badgeTokens: false,
  priorityTokens: false,
  tables: {
    0: { className: 'compact', widths: ['8%', '10%', '50%', '32%'] },
    1: { className: 'compact', widths: ['55%', '10%', '35%'] },
  },
};
