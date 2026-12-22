/**
 * P.R. Barber Studio: the ONE shared fact record for the site.
 *
 * Every business fact the site prints (NAP, phone, hours, booking links, prices)
 * comes from this file, so the footer, Visit page, menu and JSON-LD always match.
 *
 * ★ = unconfirmed. `verified: false` means the value is a research candidate or a
 *     placeholder that the owner has NOT approved yet (see docs/content/site-copy.md).
 *
 * PREVIEW_MODE environment variable:
 *   true  → every page is `noindex`; ★ facts render with a visible ★ marker and
 *           owner-pending slots render as dashed "★ Owner input needed" notes,
 *           so the board can review the full layout.
 *   customer → same content gates as production, with indexing and analytics off.
 *              Default for local dev and the Netlify review site.
 *   false → production: unverified facts, owner-pending notes, unconsented photos
 *           and gated pages are suppressed (no ★ ever reaches the public).
 * Set with the env var PREVIEW_MODE=false at build time.
 */

export interface Fact<T = string> {
  value: T;
  verified: boolean;
  /** Where the candidate value came from (never printed). */
  source?: string;
}

const env: Record<string, string | undefined> = {
  ...((import.meta as any).env ?? {}),
  ...(typeof process !== 'undefined' ? process.env : {}),
};

const mode = env.PREVIEW_MODE || (import.meta.env?.DEV ? 'customer' : 'true');
// Only the owner preview renders draft content. Only an explicit launch enables indexing.
export const PREVIEW_MODE = mode !== 'false' && mode !== 'customer';
export const NOINDEX = mode !== 'false';

/** ★ Canonical domain is not decided yet. `.example` is a reserved, obviously-fake TLD. */
export const SITE_URL: string = (env.SITE_URL as string) || 'https://pr-barber-studio.example';

/**
 * Analytics account IDs: the shop's own, never another site's. Set them as build env vars in the host
 * (site/.env.example). They are public browser values, not secrets. A value in the wrong format is ignored.
 * Tags load only in a production build with gates.analyticsNotice open, and only on SITE_URL's hostname
 * (with or without www), so preview deploys and local runs send nothing (src/scripts/analytics.ts).
 * GTM and direct GA4 are alternatives: with GTM, GA4 (and any Meta pixel) are tags in the container.
 */
const id = (v: string | undefined, re: RegExp) => (v && re.test(v.trim()) ? v.trim() : '');
export const analyticsIds = {
  gtm: id(env.PUBLIC_GTM_ID, /^GTM-[A-Z0-9]{4,12}$/),
  ga4: id(env.PUBLIC_GA4_ID, /^G-[A-Z0-9]{4,16}$/),
  clarity: id(env.PUBLIC_CLARITY_ID, /^[a-z0-9]{6,16}$/),
};
if (analyticsIds.gtm && analyticsIds.ga4) {
  // Loading both sends every page view twice once the container has a GA4 tag. Pick one.
  throw new Error('Set PUBLIC_GTM_ID or PUBLIC_GA4_ID, not both. With GTM, add the GA4 tag inside the container.');
}

export const business = {
  name: 'P.R. Barber Studio',
  owner: 'Johnny Cuevas',
  address: {
    street: { value: '20713 Aldine Westfield Rd', verified: true, source: 'Owner-confirmed 2026-11-30 (B-02)' } as Fact,
    /** ★ Suite: directories show "110"; site-copy forbids printing it until the owner confirms. */
    suite: { value: '', verified: false } as Fact,
    city: 'Humble',
    region: 'TX',
    postalCode: '77338',
    country: 'US',
  },
  phone: {
    /** Owner-confirmed, relayed by the board 2026-12-02 (first found on a directory listing). */
    display: { value: '(832) 614-5171', verified: true, source: 'Owner-confirmed (board relay) 2026-12-02' } as Fact,
    e164: { value: '+18326145171', verified: true, source: 'Owner-confirmed (board relay) 2026-12-02' } as Fact,
  },
  /** ★ Maps CID linked by a directory; directions use the address until the pin is approved. */
  mapsCid: { value: '11313308101127217153', verified: false, source: 'directory' } as Fact,
  /** ★ Approved coordinates not supplied: no geo in schema. The map embed searches the address instead. */
  geo: { value: null as null | { lat: number; lng: number }, verified: false } as Fact<null | { lat: number; lng: number }>,
  /** ★ Social accounts: none confirmed. Only owner-confirmed handles may be added. */
  sameAs: [] as string[],
  /**
   * ★ Google Place ID. Feeds the /reviews/ "Read on Google" link, the "Share your experience" link and its QR.
   * Read from Google's own place panel in the board's saved search (docs/images/p.r. barber studio - Google Search.html):
   * same listing as mapsCid (0x9d00f1c70a3ca001 = 11313308101127217153). The owner confirms it is his profile (questionnaire R-01).
   */
  googlePlaceId: { value: 'ChIJgcdQuHC1QIYRAaA8CsfxAJ0', verified: false, source: 'Google place panel (saved search)' } as Fact,
};

/**
 * ★ Weekly hours: all unknown. `null` = owner slot (renders "★ Owner to confirm" in preview,
 * the hours table is hidden in production until every day is filled).
 * Format when known: { opens: '10:00', closes: '19:00' } or 'closed'.
 */
export type DayHours = null | 'closed' | { opens: string; closes: string };
export const hours: Record<'mon' | 'tue' | 'wed' | 'thu' | 'fri' | 'sat' | 'sun', DayHours> = {
  mon: null,
  tue: null,
  wed: null,
  thu: null,
  fri: null,
  sat: null,
  sun: null,
};
export const hoursVerified = false;

/**
 * SQUIRE booking destinations.
 * The shop URL is the page Google's "Book online" button opens for the shop's Google listing (it replaced the legacy
 *   "exclusive-cutz-humble" research slug). Google's per-click `rwg_token` parameter is left off on purpose. The owner
 *   confirmed it is his live merchant page (K-01), relayed by the board 2026-12-02.
 * ★ No per-service deep links or Johnny profile link are known. Per site-copy, never invent
 *   a SQUIRE path: until supplied, every service CTA uses the shop link + the exact service label.
 */
export const squire = {
  shop: { value: 'https://getsquire.com/discover/barbershop/pr-barber-studio-humble', verified: true, source: 'Google listing "Book online" link; owner-confirmed (board relay) 2026-12-02' } as Fact,
  johnny: { value: '', verified: false } as Fact,
  services: {
    hair_cut: '',
    haircut_beard_lineup: '',
    haircut_beard_shapeup: '',
    kids_cutz: '',
    line_up_only: '',
    beard_lineup_only: '',
    beard_shapeup_only: '',
    eyebrows: '',
  } as Record<string, string>,
};

/**
 * Public star ratings for the home hero trust strip. Visible text only: never Review/AggregateRating schema
 * for the shop's own ratings. The SQUIRE count is a floor ("175+") so it stays true as reviews come in.
 */
export const ratings = {
  /** Read by the board from squire.shop, which the owner confirmed is his page (K-01, board relay 2026-12-02). */
  squire: { value: { rating: '5.0', reviewsAtLeast: 175 }, verified: true, source: 'SQUIRE shop page, read 2026-11-30: 5.0 from 179 reviews' } as Fact<{ rating: string; reviewsAtLeast: number }>,
  google: { value: { rating: '4.9' }, verified: true, source: 'Owner-confirmed 2026-11-30' } as Fact<{ rating: string }>,
};

/** Publication gates (site-copy / page-layouts). In production a closed gate hides the module. */
export const gates = {
  /** Owner confirmed each adult client agreed to web use of their photo. */
  /** Board confirmed consent for every client photo on the site, 2026-11-30 (audit task). */
  adultPhotoConsent: true,
  /** Written guardian consent for kids photos (kids-low-taper, kids-fade-zigzag, lightning-bolt). Preview builds show them for board review; production hides them (and they must not reach dist) until true. */
  /** Board confirmed written guardian consent, 2026-11-30 (audit task). */
  minorPhotoConsent: true,
  /** Owner tested the dad + son SQUIRE flow. */
  dadAndSonFlowTested: false,
  /** Attributable, permissioned P.R. reviews exist. /reviews/ stays out of the sitemap until true. */
  reviews: false,
  /** Owner-approved booking policies (cancellation, late, no-show, deposits, walk-ins). */
  policies: false,
  /** Approved Johnny bio. */
  johnnyBio: false,
  /** Johnny confirmed a hot-towel step is part of the haircut (gates the AI towel panel on Haircuts §3). */
  hotTowelStep: false,
  /**
   * Owner approved and published a privacy notice that names every analytics tool configured in analyticsIds
   * (GA4/GTM, Clarity, and any pixel inside the container). Google's and Microsoft's terms require one.
   * Open only with the approval record in docs/content/privacy-notice.md filled in by the owner, in the change
   * that publishes the notice pages (npm run check fails otherwise). This is owner approval, not visitor consent:
   * the site has no consent control, so once open the tags load for every production visitor.
   * False → production loads no analytics even when IDs are set.
   */
  analyticsNotice: false,
};

/** Analytics config for the page, or null when no tag may load in this build. */
export function analyticsConfig(): null | { gtm?: string; ga4?: string; clarity?: string; hosts: string[] } {
  const { gtm, ga4, clarity } = analyticsIds;
  if (NOINDEX || !gates.analyticsNotice || !(gtm || ga4 || clarity)) return null;
  const host = new URL(SITE_URL).hostname;
  const bare = host.replace(/^www\./, '');
  return { ...(gtm && { gtm }), ...(ga4 && { ga4 }), ...(clarity && { clarity }), hosts: [bare, `www.${bare}`] };
}

export const show = (f: { verified: boolean }) => f.verified || PREVIEW_MODE;

/** Directions URL (Google Maps). ★ Uses the address until the approved pin/place ID exists. */
export function directionsUrl(): string {
  const a = business.address;
  const dest = `${business.name}, ${a.street.value}${a.suite.value ? ' ' + a.suite.value : ''}, ${a.city}, ${a.region} ${a.postalCode}`;
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(dest)}`;
}

/**
 * Keyless Google Maps embed for the Visit and Home map panels (the only iframe check-build.mjs allows).
 * Address only: adding the shop name drops the pin. `cid=<mapsCid>` would show Google's listing card instead,
 * but that card prints the unconfirmed "Ste 110", so it waits for the owner to confirm the listing and suite.
 */
export function mapEmbedUrl(lang: 'en' | 'es'): string {
  const a = business.address;
  const q = `${a.street.value}${a.suite.value ? ' ' + a.suite.value : ''}, ${a.city}, ${a.region} ${a.postalCode}`;
  return `https://www.google.com/maps?q=${encodeURIComponent(q)}&hl=${lang}&z=15&output=embed`;
}

/** Google's documented "write a review" link for the place (opens the star dialog). */
export function googleWriteReviewUrl(): string {
  return `https://search.google.com/local/writereview?placeid=${business.googlePlaceId.value}`;
}

/** The place on Google Maps (Maps URLs API), where its reviews are listed. The old /local/reviews link 404s. */
export function googleReviewsUrl(): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(business.name)}&query_place_id=${business.googlePlaceId.value}`;
}

export function telUrl(): string {
  return `tel:${business.phone.e164.value}`;
}

export function squireUrl(serviceId: string = 'general'): string {
  if (serviceId === 'johnny') return squire.johnny.value || squire.shop.value;
  return squire.services[serviceId] || squire.shop.value;
}

export function addressLines(): string[] {
  const a = business.address;
  return [`${a.street.value}${a.suite.value ? ', ' + a.suite.value : ''}`, `${a.city}, ${a.region} ${a.postalCode}`];
}
