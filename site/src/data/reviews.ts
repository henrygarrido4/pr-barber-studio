/**
 * Featured customer reviews for the home band and /reviews/.
 *
 * Every entry is a real, public 5-star review of P.R. Barber Studio, copied VERBATIM from its platform
 * (spelling, emoji and language as written; ES pages show the original, never a translation).
 * Never edit, merge, shorten or invent a review (CLAUDE.md "Faking proof").
 * Source captures: docs/design/screenshots/reviews/.
 *
 * Publication: shown in preview builds for board/owner review; production shows them only once the owner
 * approves featuring them (gates.reviews, questionnaire R-02). No Review/AggregateRating schema is built from these.
 */
import { gates, PREVIEW_MODE } from '../config/site';

export type ReviewPlatform = 'google' | 'squire';

export interface Review {
  /** Stable source locator (platform review ID, or capture file + reviewer). */
  id: string;
  platform: ReviewPlatform;
  /** Reviewer display name exactly as the platform shows it. */
  author: string;
  rating: 5;
  /**
   * Date as the platform showed it on `retrieved` (e.g. "1 year ago"). Kept for the record, not printed:
   * both platforms only give relative dates, which go stale on a static page and can't be turned into a month honestly.
   */
  posted: string;
  /** Exact review text. */
  text: string;
  /** Language the review is written in. */
  lang: 'en' | 'es';
  /** SQUIRE only: the barber the review was left for, as SQUIRE shows it. */
  barber?: string;
  /** Day the text was copied from the platform, `YYYY-MM-DD`. */
  retrieved: string;
}

export const reviews: Review[] = [
  // Google (Maps reviews sorted by highest rating, saved by the board 2026-11-30; `id` = Google review ID).
  // Chosen for substance and similar length. Skipped: text Google machine-translated (the original wasn't captured),
  // reviews cut off with "…", and one that repeats another review word for word.
  { id: 'Ci9DQUlRQUNvZENodHljRjlvT25kdU1ERlNkekJmV214NVZ6a3RkbVY0VFVKTFIwRRAB', platform: 'google', author: 'Michael Macedo', rating: 5, posted: '3 months ago', lang: 'en', retrieved: '2026-11-30',
    text: 'One of the best Houston barbers, his attention to detail is unmatched, and his welcoming atmosphere as well. If you want an amazing cut, that will make you feel like a brand new person check Johnny out.' },
  { id: 'ChZDSUhNMG9nS0VJQ0FnSUNUck16LWFnEAE', platform: 'google', author: 'Pedro Ramirez', rating: 5, posted: '2 years ago', lang: 'en', retrieved: '2026-11-30',
    text: 'Best Barber in Houston by a long shot! He is very skilled and clean with his work, always in a good mood as well. He is the only barber that has been able to cut my hair just the way I like it and takes his time to give you a good cut. 10/10 recommend to anyone looking for a barber.' },
  { id: 'ChZDSUhNMG9nS0VJQ0FnTURvejlybURnEAE', platform: 'google', author: 'Kaylon Hendrix', rating: 5, posted: 'a year ago', lang: 'en', retrieved: '2026-11-30',
    text: 'We love Johnny! He’s an amazing barber. Very professional and good with kids! His mood and energy is consistent every time! He listens and takes his time to ensure perfection! Best barber we’ve had!' },
  { id: 'ChdDSUhNMG9nS0VJQ0FnSUR2NmZ1RDh3RRAB', platform: 'google', author: 'Marquise Chapman', rating: 5, posted: 'a year ago', lang: 'en', retrieved: '2026-11-30',
    text: 'Best barber I’ve had Mr. Johnny is a great barber gives you exactly what you ask for also takes his time with giving you the best cut. Most definitely recommend and will keep coming back' },
  { id: 'ChdDSUhNMG9nS0VJQ0FnTURJc3AtZzZnRRAB', platform: 'google', author: 'Jhonatan Cruz', rating: 5, posted: 'a year ago', lang: 'en', retrieved: '2026-11-30',
    text: 'Mr. Johnny is a great barber !! Muy atento y detallista con su trabajo . He cut my hair and beard exactly how I want it . I will definitely be back again for another cut!!' },
  { id: 'ChZDSUhNMG9nS0VJQ0FnSURqejZ6akVnEAE', platform: 'google', author: 'Misael Lopez', rating: 5, posted: '2 years ago', lang: 'en', retrieved: '2026-11-30',
    text: 'Best barber in the area! I’ve been going to Johnny for over a year for cuts for me and my sons. Every cut we’ve ever got from him has been perfect. I highly recommend.' },
  { id: 'Ci9DQUlRQUNvZENodHljRjlvT25GRFUydFdVMEpWYTI5Q1JsZ3dTVVpwVkZSdlkwRRAB', platform: 'google', author: 'Peter Padilla', rating: 5, posted: '4 months ago', lang: 'en', retrieved: '2026-11-30',
    text: 'Great hair cut place! Easy to schedule and a clean cut!! I like the vibe, thanks Johnny for always cutting my hair the way I want. Impressed with this place' },
  { id: 'Ci9DQUlRQUNvZENodHljRjlvT2psV2NFWTJWRXBXWWxRNVZtVkpXbk5sWm5GUWRYYxAB', platform: 'google', author: 'Ninette White', rating: 5, posted: '11 months ago', lang: 'en', retrieved: '2026-11-30',
    text: 'My husband always comes home looking sharp after his haircuts, and booking with his barber is super easy. Clean cuts, great service  highly recommend!' },

  // SQUIRE (shop page, captured by the board 2026-11-30: squire-1.png, squire-2.png). Chosen for substance;
  // skipped the one-word and duplicate "20/10" entries.
  { id: 'squire-2:jarmal-b', platform: 'squire', author: 'Jarmal B.', rating: 5, posted: '1 year ago', lang: 'en', barber: 'Johnny C.', retrieved: '2026-11-30',
    text: 'Been cutting my hair for 3 years and I’ll never go to another barber he is truly the best in the city' },
  { id: 'squire-2:james-l', platform: 'squire', author: 'James L.', rating: 5, posted: '1 year ago', lang: 'en', barber: 'Johnny C.', retrieved: '2026-11-30',
    text: 'Johnny is very professional & does very good work.' },
  { id: 'squire-1:brandon-t', platform: 'squire', author: 'Brandon T.', rating: 5, posted: '2 months ago', lang: 'en', barber: 'Johnny C.', retrieved: '2026-11-30',
    text: 'Always deliver great service' },
  { id: 'squire-2:glarymar-c-recomendado', platform: 'squire', author: 'Glarymar C.', rating: 5, posted: '1 year ago', lang: 'es', barber: 'Johnny C.', retrieved: '2026-11-30',
    text: '20/10 100% Recomendado' },
];

export const platformLabel: Record<ReviewPlatform, string> = { google: 'Google', squire: 'SQUIRE' };

/** Reviews that may render in this build. */
export function featured(platform?: ReviewPlatform): Review[] {
  if (!gates.reviews && !PREVIEW_MODE) return [];
  return reviews.filter((r) => r.rating === 5 && (!platform || r.platform === platform));
}
