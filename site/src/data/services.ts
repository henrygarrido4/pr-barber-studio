/**
 * Service menu. ★ Every price, duration, age range and inclusion is from the published source
 * menu (site-copy.md) and is NOT owner-confirmed yet: `verified: false` on all of them.
 * SQUIRE service names stay in English (site-copy contract); ES adds a Spanish gloss.
 */
import type { Lang } from './routes';

export interface Service {
  id: string; // GA4 service_id + SQUIRE key
  name: string; // exact SQUIRE name
  gloss: { en: string; es: string }; // ES explanation ("— corte de cabello"); EN usually empty
  price: number;
  minutes: number;
  verified: boolean;
  group: 'adult' | 'kids' | 'quick';
  /** Short book label per site-copy ("Book Hair Cut on SQUIRE"). */
  book: { en: string; es: string };
  /** Menu "Included"/"Scope" cell, without the ★ (the UI adds it). */
  included: { en: string; es: string };
  /** /book/ one-line description. */
  short: { en: string; es: string };
  anchor?: { en: string; es: string };
  schemaId: string;
}

export const services: Service[] = [
  {
    id: 'hair_cut', name: 'Hair Cut', gloss: { en: '', es: 'corte de cabello' }, price: 43, minutes: 45, verified: false, group: 'adult',
    book: { en: 'Book Hair Cut on SQUIRE', es: 'Reservar Hair Cut en SQUIRE' },
    included: { en: 'Hot towels; remaining process to confirm', es: 'Toallas calientes; resto del proceso por confirmar' },
    short: { en: 'haircut without a beard service.', es: 'corte sin servicio de barba.' },
    schemaId: 'haircut',
  },
  {
    id: 'haircut_beard_lineup', name: 'Haircut + Beard Line Up', gloss: { en: '', es: 'corte y perfilado de barba' }, price: 53, minutes: 45, verified: false, group: 'adult',
    book: { en: 'Book Haircut + Beard Line Up on SQUIRE', es: 'Reservar corte y perfilado en SQUIRE' },
    included: { en: 'Hot towel and razor detail; exact beard scope to confirm', es: 'Toalla caliente y detalle con navaja; alcance exacto por confirmar' },
    short: { en: 'haircut with beard outline work.', es: 'trabajo en el contorno.' },
    schemaId: 'haircut-beard-lineup',
  },
  {
    id: 'haircut_beard_shapeup', name: 'Haircut + Beard Shape Up', gloss: { en: '', es: 'corte y arreglo completo de barba' }, price: 63, minutes: 60, verified: false, group: 'adult',
    book: { en: 'Book Haircut + Beard Shape Up on SQUIRE', es: 'Reservar corte y arreglo de barba en SQUIRE' },
    included: { en: 'Full service; exact inclusion list to confirm', es: 'Servicio completo; lista de inclusiones por confirmar' },
    short: { en: 'haircut with fuller beard shaping.', es: 'trabajo en la forma de la barba.' },
    schemaId: 'haircut-beard-shapeup',
  },
  {
    id: 'kids_cutz', name: 'Kids Cutz', gloss: { en: '', es: 'corte para niños' }, price: 33, minutes: 30, verified: false, group: 'kids',
    book: { en: 'Book Kids Cutz on SQUIRE', es: 'Reservar Kids Cutz en SQUIRE' },
    included: { en: 'Ages 5–15; exact inclusions require confirmation', es: 'Edades de 5 a 15 años; inclusiones exactas por confirmar' },
    short: { en: "children's haircut.", es: '' },
    schemaId: 'kids-cutz',
  },
  {
    id: 'line_up_only', name: 'Line Up Only', gloss: { en: '', es: 'delineado de cabello' }, price: 23, minutes: 15, verified: false, group: 'quick',
    book: { en: 'Book Line Up Only on SQUIRE', es: 'Reservar Line Up Only en SQUIRE' },
    included: { en: 'Confirm description; source wording conflicts', es: 'Confirmar descripción; las fuentes no coinciden' },
    short: { en: 'hairline service.', es: '' },
    schemaId: 'line-up-only',
  },
  {
    id: 'beard_lineup_only', name: 'Beard Line Up Only', gloss: { en: '', es: 'perfilado de barba' }, price: 25, minutes: 30, verified: false, group: 'quick',
    book: { en: 'Book Beard Line Up Only on SQUIRE', es: 'Reservar perfilado de barba en SQUIRE' },
    included: { en: 'Confirm scope and inclusions', es: 'Confirmar alcance e inclusiones' },
    short: { en: 'standalone beard outline service.', es: '' },
    schemaId: 'beard-lineup-only',
  },
  {
    id: 'beard_shapeup_only', name: 'Beard Shape Up Only', gloss: { en: '', es: 'arreglo de barba' }, price: 35, minutes: 30, verified: false, group: 'quick',
    book: { en: 'Book Beard Shape Up Only on SQUIRE', es: 'Reservar arreglo de barba en SQUIRE' },
    included: { en: 'Confirm scope and inclusions', es: 'Confirmar alcance e inclusiones' },
    short: { en: 'standalone beard shaping.', es: '' },
    schemaId: 'beard-shapeup-only',
  },
  {
    id: 'eyebrows', name: 'Eyebrows', gloss: { en: '', es: 'arreglo de cejas' }, price: 10, minutes: 15, verified: false, group: 'quick',
    book: { en: 'Book Eyebrows on SQUIRE', es: 'Reservar Eyebrows en SQUIRE' },
    included: { en: 'Confirm technique and standalone/add-on booking', es: 'Confirmar técnica y si se reserva por separado' },
    short: { en: 'eyebrow service.', es: '' },
    anchor: { en: 'eyebrows', es: 'cejas' },
    schemaId: 'eyebrows',
  },
];

/** /book/ ES descriptions follow site-copy exactly (some ES rows have only a gloss). */
export const bookDescEs: Record<string, string> = {
  hair_cut: 'corte sin servicio de barba.',
  haircut_beard_lineup: 'trabajo en el contorno.',
  haircut_beard_shapeup: 'trabajo en la forma de la barba.',
  beard_lineup_only: '',
  beard_shapeup_only: '',
};

export const svc = (id: string) => services.find((s) => s.id === id)!;

/** "Hair Cut" (EN) / "Hair Cut — corte de cabello" (ES). */
export function displayName(s: Service, lang: Lang): string {
  return lang === 'es' && s.gloss.es ? `${s.name} — ${s.gloss.es}` : s.name;
}

/** ES /book/ list uses "Beard Line Up Only — perfilado de barba sin corte". */
export const bookGlossEs: Record<string, string> = {
  beard_lineup_only: 'perfilado de barba sin corte',
  beard_shapeup_only: 'arreglo de barba sin corte',
};

export const minutesLabel = (m: number, lang: Lang, long = false) =>
  long ? (lang === 'es' ? `${m} minutos` : `${m} minutes`) : `${m} min`;
