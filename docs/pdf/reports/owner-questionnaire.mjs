/* Form config: owner questionnaire (client-facing, sent to Johnny Cuevas).
 * Source (read-only): docs/content/owner-questionnaire.md — every question, option, table and
 * "What we have now" value comes from it. This config only adds LAYOUT: answer-space shapes
 * (`answers`), small pointers to the photo pages (`hints`), the cover copy and the numbered photo
 * sheet the questionnaire promises in section 6 ("We'll attach a contact sheet …").
 *
 * Owner-facing text rule: no internal terms (no ★, gates, file paths, slot IDs, "verified").
 * The internal "where each answer goes" appendix is NOT in this PDF; it is built separately as
 * owner-questionnaire-team-map.pdf (reports/owner-questionnaire-team-map.mjs).
 */

/* ---------------------------------------------------------------- photo sheet ---- */
// Files: site/src/assets (PROVENANCE.md) + docs/images/google-business-profile (g11, g12).
let n = 0;
const P = (file, label, extra = {}) => ({ n: ++n, file, label, ...extra });
const ADULT = [
  { line: 'Cut by' },
  { checks: ['OK to use', "Don't use"] },
];
const KID = [
  { line: 'Cut by' },
  { label: 'Parent permission', checks: ['Have it', 'Can get it', "Don't use"] },
];

const you = [
  P('site/src/assets/team/johnny-portrait.jpg', 'Your photo (the one we have)', { focusY: 0.2 }),
  P('docs/design/generated/ai-founder-portrait-barber.png', 'Polished version, made from your photo with an AI photo editor', { ai: true, focusY: 0.2 }),
  P('site/src/assets/shop/shop-interior-hex-lights.jpg', 'Inside the shop (hexagon lights, red cape, barber pole)'),
];
const adults = [
  ['buzz-cut-skin-fade-lineup', 'Buzz cut, skin fade, line-up'],
  ['coily-top-taper-lineup', 'Coily top, taper, line-up'],
  ['curly-fringe-low-fade-lineup', 'Curly fringe, low fade, line-up'],
  ['curly-mohawk-burst-fade', 'Curly mohawk, burst fade', { note: 'Is this client under 18? (question F-05)', minorQ: true }],
  ['curly-top-high-skin-fade', 'Curly top, high skin fade', { note: 'Cape says "ESCOBARBER SHOP" (question F-04)' }],
  ['curly-top-low-taper-fade', 'Curly top, low taper fade'],
  ['curly-top-temple-taper', 'Curly top, temple taper'],
  ['drop-fade-cross-design', 'Drop fade with a cross design'],
  ['full-curly-top-tapered-neckline', 'Full curly top, tapered neckline'],
  ['long-curly-top-burst-fade', 'Long curly top, burst fade'],
  ['low-taper-fade-full-beard', 'Low taper fade, full beard'],
  ['mid-skin-fade-short-crop', 'Mid skin fade, short crop'],
  ['skin-fade-full-beard', 'Skin fade, full beard'],
  ['textured-crop-taper-neckline', 'Textured crop, taper neckline'],
  ['textured-top-mid-skin-fade', 'Textured top, mid skin fade'],
  ['tied-top-low-fade-hard-part', 'Tied top, low fade, hard part'],
  ['undercut-high-fade-tied-top', 'Undercut, high fade, tied top', { note: 'Face tattoos: please check this client is OK with it' }],
  ['beard-line-up-full-beard', 'Labeled "Beard line up" (from your Google profile)', { note: 'Question F-06' }],
  ['beard-shape-up-short-beard', 'Labeled "Beard shape up" (from your Google profile)', { note: 'Question F-06' }],
].map(([f, label, x = {}]) => P(`site/src/assets/work/${f}.jpg`, label, { ...x, fields: ADULT }));
const kids = [
  ['kids-fade-zigzag-design', 'Fade with a zigzag design'],
  ['lightning-bolt-design-low-fade', 'Low fade with a lightning-bolt design', { note: 'Is this client under 18? (question F-05)' }],
  ['kids-low-taper-slick-back', 'Low taper, slick back (from your Google profile)'],
  ['kids-low-fade-line-design', 'Low fade, line design (from your Google profile)', { note: 'Different room? (question F-04)' }],
].map(([f, label, x = {}]) => P(`site/src/assets/work/${f}.jpg`, label, { ...x, fields: KID }));
const otherRoom = [
  P('docs/images/google-business-profile/g11.jpg', 'From your Google profile', { note: 'Different room? (question F-04)' }),
  P('docs/images/google-business-profile/g12.jpg', 'From your Google profile', { note: 'Different room? (question F-04)' }),
];
const num = (file) => [...you, ...adults, ...kids, ...otherRoom].find((p) => p.file.includes(file)).n;
const N = {
  portrait: num('johnny-portrait.jpg'), ai: num('ai-founder-portrait'), shop: num('shop-interior'),
  escobar: num('curly-top-high-skin-fade'), undercut: num('undercut-high'), mohawk: num('curly-mohawk'),
  bolt: num('lightning-bolt'), beardLine: num('beard-line-up'), beardShape: num('beard-shape-up'),
  adultFirst: adults[0].n, adultLast: adults.at(-1).n, kidsFirst: kids[0].n, kidsLast: kids.at(-1).n,
  g14: num('kids-low-fade-line'), g11: otherRoom[0].n, g12: otherRoom[1].n,
};
const photosRef = '<span data-ref="photos"></span>';

export default {
  kind: 'form',
  source: 'docs/content/owner-questionnaire.md',
  output: 'owner-questionnaire',
  stopAt: '## Appendix',                    // the internal appendix is never rendered here
  title: 'Website questions for P.R. Barber Studio',
  subject: 'Questions for Johnny Cuevas to confirm the facts on the new website',
  runningHead: 'P.R. Barber Studio',
  runningHeadRight: 'Website questions · Johnny Cuevas',
  runningFoot: 'Partial answers are welcome. Send back whatever you have.',

  cover: {
    eyebrow: 'Your new website · November 2026',
    preparedFor: 'Prepared for Johnny Cuevas',
    returnSteps: [
      '<b>Type right in this PDF.</b> Open it in Adobe Acrobat Reader (free on phone and computer) or Preview on a Mac. Tap a box to type, tap a square to tick it. Save, then reply with the saved PDF.',
      '<b>Or print it and write.</b> Then take a clear photo of each page and send the photos back.',
      '<b>Send photos for the website separately</b>, as their own messages or in a shared folder.',
    ],
    footLeft: 'P.R. Barber Studio · Humble, Texas',
    footRight: 'Questions for Johnny Cuevas · November 2026',
    fillTips: '<p><b>Typing or writing, both work.</b> Every question has its own space: lines for short answers, bigger boxes for longer ones, and squares to tick. Where it says <b>"What we have now"</b>, tick the box if it\'s right, or write the correct version.</p>',
    prioritiesLead: 'These {n} questions hold up launch. If you only have 15 minutes, answer these first. Each one is marked <span class="prio prio--must">MUST · Needed for launch</span> where it appears.',
    prioritiesAfter: 'Everything else switches on a section of the site (photos, reviews, your story, policies) or helps with marketing. Answer those when you can.',
  },

  // section 6 pages: the numbered photo sheet goes right after its questions
  photoSheet: {
    afterSection: 6,
    eyebrow: 'Section 6 · photo pages',
    title: 'The photos we have',
    intro: 'Every photo we\'d like to use, each with a number. For each one, write who did the cut and tick whether it\'s OK to use. Tick "Don\'t use" for any photo the client hasn\'t agreed to, or that isn\'t your work.',
    groups: [
      { title: 'You and the shop', intro: `Photos ${N.portrait}–${N.ai}: answer in question F-01. Photo ${N.shop}: question F-04.`, photos: you },
      { title: `Adult clients (photos ${N.adultFirst}–${N.adultLast})`, intro: 'Did each client agree to be on the website, and later in ads? (questions F-02 and F-03)', photos: adults },
      { title: `Kids' cuts (photos ${N.kidsFirst}–${N.kidsLast})`, intro: 'These stay off the live site until a parent or guardian gives written permission (question F-05).', photos: kids },
      { title: `Other room (photos ${N.g11}–${N.g12})`, intro: `These look like a different room (question F-04). Photo ${N.g14} above does too.`, photos: otherRoom },
    ],
  },
  sectionNotes: { 6: `The numbered photos are on the photo pages, starting on page ${photosRef}.` },

  hints: {
    'F-01': `See photos ${N.portrait} and ${N.ai} on page ${photosRef}.`,
    'F-02': `Answer for each photo on the photo pages (photos ${N.adultFirst}–${N.adultLast}), starting on page ${photosRef}. The client with face tattoos is photo ${N.undercut}.`,
    'F-03': `Write the barber's name under each photo on the photo pages (page ${photosRef}).`,
    'F-04': `The "ESCOBARBER SHOP" cape is photo ${N.escobar}. The other-room photos are ${N.g14}, ${N.g11} and ${N.g12}. The inside-the-shop photo is ${N.shop}.`,
    'F-05': `The kids' photos are ${N.kidsFirst}–${N.kidsLast}. The curly mohawk is photo ${N.mohawk}; the lightning bolt is photo ${N.bolt}.`,
    'F-06': `The beard photos are ${N.beardLine} ("Beard line up") and ${N.beardShape} ("Beard shape up").`,
  },

  tables: {
    'B-05': { widths: ['22%', '28%', '28%', '22%'] },
    'K-04': { widths: ['32%', '68%'] },
    'S-01': { widths: ['22%', '8.5%', '8.5%', '23%', '8%', '30%'], className: 'menu' },
    'J-05': { widths: ['17%', '14%', '22%', '18%', '15%', '14%'] },
    'A-04': { widths: ['18%', '52%', '30%'] },
  },

  /* Answer space per question (see _template/form.mjs renderAnswerRows). Questions not listed use
   * the default for their "Answer type" (short text → 3-line box, link → one line, yes/no → Yes/No). */
  answers: {
    'B-01': [],
    'B-02': [{ checks: ["Yes, that's the exact address"] }, { line: 'If not, the correct address' }],
    'B-03': [{ label: 'Suite or unit', checks: ['Yes, Suite 110 is right', 'No suite number', 'A different one:'] }],
    'B-04': [],
    'B-05': [{ line: 'Anything else about your hours (for example "by appointment after 7")' }],
    'B-06': [
      { label: 'Closed on', checks: ['Thanksgiving', 'Christmas Eve', 'Christmas Day', "New Year's Eve", "New Year's Day"] },
      { line: 'Shorter hours on (day and hours)' },
      { line: 'Other holidays' },
      { text: 'How you\'ll tell us when hours change (vacation, sick day)', lines: 1 },
    ],
    'B-07': [],
    'B-08': [{ yn: 'Is the red pin on your actual building and door?' }, { line: 'Google Maps share link' }],
    'B-09': [{ line: 'Year it opened at this address' }, { text: 'Any other address or name before', lines: 2 }],

    'K-01': [{ checks: ["Yes, that's my live booking page"] }, { line: 'If not, the right link' }],
    'K-02': [{ text: 'What is Exclusive Cutz?', lines: 2 }],
    'K-03': [{ line: 'Your SQUIRE profile link' }],
    'K-04': [],
    'K-05': [
      { send: 'a screenshot of each booking screen (cover any personal details).' },
      { line: '1. The order SQUIRE asks for things' },
      { yn: '2. Does it ask for a card or a deposit?' },
      { label: '3. The booking is', checks: ['Confirmed right away', 'Confirmed by the shop'] },
      { text: '4. Other ways people can book (and should we mention them?)', lines: 2 },
    ],
    'K-06': [
      { label: 'Dad + son on SQUIRE', checks: ['Works as one booking', 'Needs two separate bookings'] },
      { yn: 'Can you choose times next to each other?' },
      { text: 'Anything else we should know', lines: 2 },
    ],
    'K-07': [{ yn: 'OK for us to say "Book tonight for tomorrow" in ads?' }],

    'S-01': [{ text: 'Services missing from the list, or ones you no longer offer', lines: 2 }],
    'S-02': [
      { text: 'Hair Cut', lines: 2 },
      { text: 'Haircut + Beard Line Up', lines: 2 },
      { text: 'Haircut + Beard Shape Up (what "full service" means)', lines: 3 },
      { yn: 'Does the plain Hair Cut include any razor work?' },
    ],
    'S-03': [
      { yn: 'Hot towel with every adult haircut, every time?' },
      { checks: ['Yes, that order is right'] },
      { line: 'Or the right order' },
    ],
    'S-04': [{ text: 'What the Line Up Only includes', lines: 2 }],
    'S-05': [{ checks: ["Yes, that's the right way to explain it"] }, { text: 'Or how you\'d explain it', lines: 2 }],
    'S-06': [
      { label: '1. I do', checks: ['Low fades', 'Skin fades', 'Tapers'] },
      { line: '2. The service to book for a fade' },
      { yn: '3. Extra charge for a skin fade or a design?' },
      { line: 'If yes, how much' },
      { label: '4.', checks: ['Yes, those explanations are right'] },
      { line: 'Or correct them' },
      { line: '5. Come back every (weeks)' },
    ],
    'S-07': [
      { yn: 'Is Kids Cutz for ages 5 to 15?' },
      { yn: 'Do you cut children under 5?' },
      { line: 'If yes, the service parents should book' },
    ],
    'S-08': [
      { label: 'How', checks: ['Razor', 'Trimmer', 'Wax', 'Thread'] },
      { label: 'Booked', checks: ['On their own', 'Only with another service'] },
    ],
    'S-09': [{ text: 'Before the appointment (or "nothing")', lines: 3 }],

    'P-01': [],
    'P-02': [{ text: 'How to change or cancel, how much notice, any late-cancel charge', lines: 3 }],
    'P-03': [{ line: 'Minutes late before you shorten or rebook' }, { line: 'Charge for a no-show (or "none")' }],
    'P-04': [{ yn: 'Do you take a deposit or keep a card on file?' }, { text: 'If yes: how much, and when it\'s charged', lines: 2 }],
    'P-05': [],

    'J-01': [{ checks: ['Yes, write it as "Johnny Cuevas"'] }, { line: 'Or write my name as' }],
    'J-02': [{ checks: ["I'd rather do a 15-minute call"] }, { text: 'Your story', lines: 11 }],
    'J-03': [{ line: '1.' }, { line: '2.' }, { line: '3.' }],
    'J-04': [{ text: 'What we can mention (or "skip")', lines: 3 }],
    'J-05': [{ checks: ['Just me'] }],
    'J-06': [{ text: 'Your answer', lines: 3 }],

    'F-01': [
      { yn: `Is photo ${N.portrait} really you, and OK to use on the website?` },
      { yn: `Does the forearm tattoo in photo ${N.ai} look like your real one?` },
    ],
    'F-02': [{ checks: ['Every adult client agreed', 'Some did not (ticked "Don\'t use" on the photo pages)'] }],
    'F-03': [{ checks: ['I did every cut in these photos'] }, { line: 'Or: cuts by someone else (photo numbers and name)' }],
    'F-04': [
      { yn: `1. Was photo ${N.escobar} (the "ESCOBARBER SHOP" cape) cut at P.R. Barber Studio?` },
      { yn: `2. Are photos ${N.g14}, ${N.g11} and ${N.g12} from a previous shop?` },
      { yn: `3. Does photo ${N.shop} show your shop as it looks today?` },
    ],
    'F-05': [
      { label: 'Written permission from parents', checks: ['I have it', 'I can get it', 'Send me the permission form', "Don't use kids' photos"] },
      { yn: `Is the client in photo ${N.mohawk} (curly mohawk) under 18?` },
      { yn: `Is the client in photo ${N.bolt} (lightning bolt) under 18?` },
      { send: 'photos of any signed permission forms.' },
    ],
    'F-06': [{ yn: `Are photos ${N.beardLine} and ${N.beardShape} labeled with the right services?` }, { line: 'If not, the right labels' }],
    'F-07': [{ send: 'the photos you ticked above, as originals from your phone.' }],
    'F-08': [{ checks: ["I'll send the logo file", 'No logo file'] }],

    'R-01': [{ line: 'Your Google review link' }],
    'R-02': [{ send: 'a screenshot of each review you picked.' }, { yn: 'Are you comfortable with us featuring them?' }],
    'R-03': [{ yn: 'OK to show your SQUIRE star rating and number of reviews?' }],
    'R-04': [{ checks: ['Yes, the main category is "Barber shop"'] }, { line: 'Main category, if different' }, { line: 'Other categories listed' }],
    'R-05': [{ yn: 'OK to ask every customer the same way?' }],

    'L-01': [
      { yn: 'Do you cut in Spanish as well as English?' },
      { yn: 'OK to say "Hablamos español" on the site and in ads?' },
      { line: 'Other barbers and their languages' },
    ],
    'L-02': [
      { yn: 'Is there a fee for paying by card?' }, { line: 'If yes, how much' },
      { yn: 'Can people tip by card?' },
    ],
    'L-03': [{ text: 'Where to park, is it free, spots to avoid', lines: 3 }],
    'L-04': [{ text: 'How to find the door', lines: 3 }],
    'L-05': [{ yn: 'Is the entrance step-free (wheelchair or stroller)?' }, { yn: 'Is there an accessible restroom?' }],
    'L-06': [],

    'A-01': [],
    'A-02': [{ yn: 'OK to add us as a manager? (You stay the owner.)' }],
    'A-03': [{ yn: 'OK to set up Google Analytics and Search Console?' }, { line: 'Google account email to use' }],
    'A-04': [],
    'A-05': [{ text: 'Your answer (or "not sure")', lines: 2 }],
    'A-06': [{ yn: 'OK for our team to see your SQUIRE booking reports?' }],
    'A-07': [
      { yn: 'Do you have a list of client emails or phone numbers?' },
      { yn: 'Did those clients agree to get promotions or reminders?' },
      { line: 'Where the list is kept' },
    ],

    'M-01': [{ yn: 'Would you like to approve every ad before it runs?' }, { yn: 'OK to run ads in both English and Spanish?' }],
    'M-02': [],
    'M-03': [{ line: 'Usually fully booked' }, { line: 'Usually slow' }, { line: 'Room for about how many more clients a week' }],
    'M-04': [{ line: 'Booked most' }, { line: 'The one you\'d like more of' }],
    'M-05': [
      { label: 'Guess 1', checks: ['Close', 'Not close'] },
      { label: 'Guess 2', checks: ['Close', 'Not close'] },
      { label: 'Guess 3', checks: ['Close', 'Not close'] },
      { yn: 'OK to name those areas on the site?' },
      { label: 'Guess 4', checks: ['Close', 'Not close'] },
      { text: "What's different", lines: 2 },
    ],

    'X-01': [{ text: 'Your answer', lines: 4 }],
    'X-02': [{ text: 'Words, claims or promises to avoid', lines: 3 }],
    'X-03': [{ line: 'Best way and time to reach you' }, { yn: 'Do you have 15 minutes for a call about your story?' }],
  },
};
