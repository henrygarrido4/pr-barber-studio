/**
 * P.R. Barber Studio: the ONE shared fact record for the site.
 *
 * Every business fact the site prints (NAP, phone, hours, booking links, prices)
 * comes from this file, so the footer, Visit page, menu and JSON-LD always match.
 *
 * ★ = unconfirmed. `verified: false` means the value is a research candidate or a
 *     placeholder that the owner has NOT approved yet (see docs/content/site-copy.md).
 *
 * PREVIEW_MODE (default true):
 *   true  → every page is `noindex`; ★ facts render with a visible ★ marker and
 *           owner-pending slots render as dashed "★ Owner input needed" notes,
 *           so the board can review the full layout.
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

export const PREVIEW_MODE: boolean = String(env.PREVIEW_MODE ?? 'true') !== 'false';

/** ★ Canonical domain is not decided yet. `.example` is a reserved, obviously-fake TLD. */
export const SITE_URL: string = (env.SITE_URL as string) || 'https://pr-barber-studio.example';

/** GA4 measurement ID. Empty = no gtag.js is loaded; events still go to window.dataLayer. */
export const GA4_ID: string = (env.PUBLIC_GA4_ID as string) || '';

export const business = {
  name: 'P.R. Barber Studio',
  owner: 'Johnny Cuevas',
  address: {
    street: { value: '20713 Aldine Westfield Rd', verified: false, source: 'ICP / directory' } as Fact,
    /** ★ Suite: directories show "110"; site-copy forbids printing it until the owner confirms. */
    suite: { value: '', verified: false } as Fact,
    city: 'Humble',
    region: 'TX',
    postalCode: '77338',
    country: 'US',
  },
  phone: {
    /** ★ Directory listing only (competitor-analysis.md row "Public Google presence"). */
    display: { value: '(832) 614-5171', verified: false, source: 'directory' } as Fact,
    e164: { value: '+18326145171', verified: false, source: 'directory' } as Fact,
  },
  /** ★ Maps CID linked by a directory; directions use the address until the pin is approved. */
  mapsCid: { value: '11313308101127217153', verified: false, source: 'directory' } as Fact,
  /** ★ Approved coordinates not supplied: no geo in schema, no static map image yet. */
  geo: { value: null as null | { lat: number; lng: number }, verified: false } as Fact<null | { lat: number; lng: number }>,
  /** ★ Social accounts: none confirmed. Only owner-confirmed handles may be added. */
  sameAs: [] as string[],
  /** ★ Google review link (for /reviews/ "Share your experience"): not supplied. */
  googleReviewUrl: { value: '', verified: false } as Fact,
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
 * ★ The shop URL is the research candidate (legacy "Exclusive Cutz" slug); the owner must
 *   confirm it is P.R. Barber Studio's live merchant page.
 * ★ No per-service deep links or Johnny profile link are known. Per site-copy, never invent
 *   a SQUIRE path: until supplied, every service CTA uses the shop link + the exact service label.
 */
export const squire = {
  shop: { value: 'https://getsquire.com/discover/barbershop/exclusive-cutz-humble', verified: false, source: 'research candidate' } as Fact,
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

/** Publication gates (site-copy / page-layouts). In production a closed gate hides the module. */
export const gates = {
  /** Owner confirmed each adult client agreed to web use of their photo. */
  adultPhotoConsent: false,
  /** Written guardian consent for kids photos (kids-low-taper, kids-low-fade-line-design, kids-fade-zigzag, lightning-bolt). Preview builds show them for board review; production hides them (and they must not reach dist) until true. */
  minorPhotoConsent: false,
  /** Owner tested the dad + son SQUIRE flow. */
  dadAndSonFlowTested: false,
  /** Attributable, permissioned P.R. reviews exist. /reviews/ stays out of the sitemap until true. */
  reviews: false,
  /** Owner-approved booking policies (cancellation, late, no-show, deposits, walk-ins). */
  policies: false,
  /** Approved Johnny bio. */
  johnnyBio: false,
  /**
   * Owner confirmed the founder photo is Johnny Cuevas and approved it for the website
   * (src/assets/team/johnny-portrait*.jpg, or the AI edit ai-founder-portrait.* once that file exists).
   * Preview builds show the portrait regardless; production shows the monogram until true.
   */
  johnnyPortrait: false,
  /** Johnny confirmed a hot-towel step is part of the haircut (gates the AI towel panel on Haircuts §3). */
  hotTowelStep: false,
};

export const show = (f: { verified: boolean }) => f.verified || PREVIEW_MODE;

/** Directions URL (Google Maps). ★ Uses the address until the approved pin/place ID exists. */
export function directionsUrl(): string {
  const a = business.address;
  const dest = `${business.name}, ${a.street.value}${a.suite.value ? ' ' + a.suite.value : ''}, ${a.city}, ${a.region} ${a.postalCode}`;
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(dest)}`;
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
