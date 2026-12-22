/**
 * Owner photo inventory (docs/design/image-plan.md §3). Files are copies of docs/images/*.jpg.
 * Captions show the style only: no photo is attributed to a barber yet (★ owner names the barber per photo).
 * Client consent for the photos on the site was confirmed by the board 2026-11-30 (gates.adultPhotoConsent).
 * A new client photo still needs its own consent before it ships: mark it `consentPending` until then.
 * Minors (`minor: true`) render in PREVIEW builds only (board instruction 2026-11-29) and in production only once
 * gates.minorPhotoConsent is true; `npm run check` fails if a minor's file reaches a production dist.
 * `gbp-*` keys come from the owner's Google Business Profile (src/assets/PROVENANCE.md).
 */
import type { ImageMetadata } from 'astro';
import { gates, PREVIEW_MODE } from '../config/site';
import type { Lang } from './routes';

import buzz from '../assets/work/buzz-cut-skin-fade-lineup.jpg';
import coily from '../assets/work/coily-top-taper-lineup.jpg';
import fringe from '../assets/work/curly-fringe-low-fade-lineup.jpg';
import mohawk from '../assets/work/curly-mohawk-burst-fade.jpg';
import highSkin from '../assets/work/curly-top-high-skin-fade.jpg';
import lowTaper from '../assets/work/curly-top-low-taper-fade.jpg';
import temple from '../assets/work/curly-top-temple-taper.jpg';
import cross from '../assets/work/drop-fade-cross-design.jpg';
import neckline from '../assets/work/full-curly-top-tapered-neckline.jpg';
import kidsZig from '../assets/work/kids-fade-zigzag-design.jpg';
import bolt from '../assets/work/lightning-bolt-design-low-fade.jpg';
import longBurst from '../assets/work/long-curly-top-burst-fade.jpg';
import taperBeard from '../assets/work/low-taper-fade-full-beard.jpg';
import midCrop from '../assets/work/mid-skin-fade-short-crop.jpg';
import skinBeard from '../assets/work/skin-fade-full-beard.jpg';
import textCrop from '../assets/work/textured-crop-taper-neckline.jpg';
import textMid from '../assets/work/textured-top-mid-skin-fade.jpg';
import tied from '../assets/work/tied-top-low-fade-hard-part.jpg';
import undercut from '../assets/work/undercut-high-fade-tied-top.jpg';
import kidsTaper from '../assets/work/kids-low-taper-slick-back.jpg';
import beardLineUp from '../assets/work/beard-line-up-full-beard.jpg';
import beardShapeUp from '../assets/work/beard-shape-up-short-beard.jpg';
import cropTaper from '../assets/work/short-crop-low-taper-lineup.jpg';
import midSkinBeard from '../assets/work/mid-skin-fade-beard-lineup.jpg';
import shopInside from '../assets/shop/shop-interior-hex-lights.jpg';

export type Tag = 'fades' | 'beard' | 'kids' | 'designs';

export interface Photo {
  key: string;
  src: ImageMetadata;
  focal: string; // object-position
  tags: Tag[];
  minor?: boolean;
  /**
   * ★ This client's consent is not confirmed yet: preview builds only, whatever the gates say. Drop the flag (and the
   * file from PENDING_FILES in scripts/check-build.mjs) in the change that records the consent in PROVENANCE.md.
   */
  consentPending?: boolean;
  caption: { en: string; es: string };
  alt: { en: string; es: string };
  /** Service the caption links to (route key). */
  service: 'haircuts' | 'fades' | 'haircutBeard' | 'kids';
}

const p = (o: Photo) => o;

export const photos: Record<string, Photo> = {
  fringe: p({ key: 'fringe', src: fringe, focal: '50% 45%', tags: ['fades'], service: 'fades',
    caption: { en: 'Low fade + line-up', es: 'Degradado bajo + delineado' },
    alt: { en: 'Curly fringe with a low fade and sharp line-up.', es: 'Flequillo rizado con degradado bajo y delineado.' } }),
  skinBeard: p({ key: 'skinBeard', src: skinBeard, focal: '58% 50%', tags: ['fades', 'beard'], service: 'haircutBeard',
    caption: { en: 'Skin fade + full beard', es: 'Degradado a piel + barba completa' },
    alt: { en: 'Skin fade with a full, shaped beard.', es: 'Degradado a piel con barba completa y definida.' } }),
  midCrop: p({ key: 'midCrop', src: midCrop, focal: '45% 50%', tags: ['fades'], service: 'fades',
    caption: { en: 'Mid skin fade', es: 'Degradado medio a piel' },
    alt: { en: 'Mid skin fade with a short crop.', es: 'Degradado medio a piel con corte corto arriba.' } }),
  taperBeard: p({ key: 'taperBeard', src: taperBeard, focal: '50% 50%', tags: ['fades', 'beard'], service: 'haircutBeard',
    caption: { en: 'Low taper + full beard', es: 'Taper bajo + barba completa' },
    alt: { en: 'Low taper fade with a full beard.', es: 'Taper bajo con barba completa.' } }),
  buzz: p({ key: 'buzz', src: buzz, focal: '45% 50%', tags: ['fades'], service: 'fades',
    caption: { en: 'Skin fade + line-up', es: 'Degradado a piel + delineado' },
    alt: { en: 'Buzz cut with a skin fade and line-up.', es: 'Corte al ras con degradado a piel y delineado.' } }),
  lowTaper: p({ key: 'lowTaper', src: lowTaper, focal: '40% 45%', tags: ['fades'], service: 'fades',
    caption: { en: 'Low taper', es: 'Taper bajo' },
    alt: { en: 'Curly top with a low taper fade.', es: 'Rizos arriba con taper bajo.' } }),
  tied: p({ key: 'tied', src: tied, focal: '50% 45%', tags: ['fades'], service: 'fades',
    caption: { en: 'Low fade + hard part', es: 'Degradado bajo + raya marcada' },
    alt: { en: 'Tied-up top with a low fade and hard part.', es: 'Cabello recogido arriba con degradado bajo y raya marcada.' } }),
  cross: p({ key: 'cross', src: cross, focal: '50% 50%', tags: ['fades', 'designs'], service: 'fades',
    caption: { en: 'Drop fade + design', es: 'Drop fade + diseño' },
    alt: { en: 'Drop fade with a cross design cut in.', es: 'Drop fade con diseño de cruz.' } }),
  mohawk: p({ key: 'mohawk', src: mohawk, focal: '50% 40%', tags: ['fades'], service: 'fades',
    caption: { en: 'Burst fade', es: 'Burst fade' },
    alt: { en: 'Curly mohawk with a burst fade.', es: 'Mohawk rizado con burst fade.' } }),
  textMid: p({ key: 'textMid', src: textMid, focal: '55% 45%', tags: ['fades'], service: 'fades',
    caption: { en: 'Textured top, mid skin fade', es: 'Textura arriba, degradado medio a piel' },
    alt: { en: 'Textured top with a mid skin fade.', es: 'Textura arriba con degradado medio a piel.' } }),
  textCrop: p({ key: 'textCrop', src: textCrop, focal: '55% 45%', tags: ['fades'], service: 'haircuts',
    caption: { en: 'Textured crop + tapered neckline', es: 'Corte texturizado + nuca en taper' },
    alt: { en: 'Textured crop with a tapered neckline.', es: 'Corte texturizado con nuca en taper.' } }),
  temple: p({ key: 'temple', src: temple, focal: '45% 40%', tags: ['fades'], service: 'fades',
    caption: { en: 'Temple taper', es: 'Taper en la sien' },
    alt: { en: 'Curly top with a temple taper.', es: 'Rizos arriba con taper en la sien.' } }),
  neckline: p({ key: 'neckline', src: neckline, focal: '40% 45%', tags: ['fades'], service: 'haircuts',
    caption: { en: 'Full curly top, tapered neckline', es: 'Rizos completos, nuca en taper' },
    alt: { en: 'Full curly top with a tapered neckline.', es: 'Rizos completos arriba con nuca en taper.' } }),
  coily: p({ key: 'coily', src: coily, focal: '55% 45%', tags: ['fades'], service: 'haircuts',
    caption: { en: 'Coily top + taper', es: 'Cabello rizado + taper' },
    alt: { en: 'Coily top with a taper and line-up.', es: 'Cabello rizado arriba con taper y delineado.' } }),
  longBurst: p({ key: 'longBurst', src: longBurst, focal: '45% 40%', tags: ['fades'], service: 'fades',
    caption: { en: 'Long curly top, burst fade', es: 'Rizos largos, burst fade' },
    alt: { en: 'Long curly top with a burst fade.', es: 'Rizos largos arriba con burst fade.' } }),
  undercut: p({ key: 'undercut', src: undercut, focal: '50% 45%', tags: ['fades'], service: 'haircuts',
    caption: { en: 'Undercut, high fade', es: 'Undercut, degradado alto' },
    alt: { en: 'Undercut with a high fade and tied top.', es: 'Undercut con degradado alto y cabello recogido.' } }),
  highSkin: p({ key: 'highSkin', src: highSkin, focal: '60% 45%', tags: ['fades'], service: 'fades',
    caption: { en: 'High skin fade', es: 'Degradado alto a piel' },
    alt: { en: 'Curly top with a high skin fade.', es: 'Rizos arriba con degradado alto a piel.' } }),
  kidsZig: p({ key: 'kidsZig', src: kidsZig, focal: '55% 45%', tags: ['kids', 'designs'], minor: true, service: 'kids',
    caption: { en: 'Kids fade + design', es: 'Degradado infantil + diseño' },
    alt: { en: 'Child’s finished haircut.', es: 'Corte de niño terminado.' } }),
  bolt: p({ key: 'bolt', src: bolt, focal: '50% 45%', tags: ['kids', 'designs'], minor: true, service: 'kids',
    caption: { en: 'Low fade + design', es: 'Degradado bajo + diseño' },
    alt: { en: 'Low fade with a lightning-bolt design.', es: 'Degradado bajo con diseño de rayo.' } }),
  // Google Business Profile photos (g15, g10, g09). Kids alt text describes the cut, never the child.
  kidsTaper: p({ key: 'kidsTaper', src: kidsTaper, focal: '50% 40%', tags: ['kids'], minor: true, service: 'kids',
    caption: { en: 'Kids low taper', es: 'Taper bajo infantil' },
    alt: { en: 'Low taper fade with a slicked-back top.', es: 'Taper bajo con el cabello peinado hacia atrás.' } }),
  // Describe the cut until Johnny matches the two photos to the SQUIRE services.
  beardLineUp: p({ key: 'beardLineUp', src: beardLineUp, focal: '100% 50%', tags: ['beard'], service: 'haircutBeard',
    caption: { en: 'Full beard with defined edges', es: 'Barba completa con bordes definidos' },
    alt: { en: 'Full beard with sharp, lined-up edges.', es: 'Barba completa con bordes delineados y definidos.' } }),
  beardShapeUp: p({ key: 'beardShapeUp', src: beardShapeUp, focal: '0% 50%', tags: ['beard'], service: 'haircutBeard',
    caption: { en: 'Short beard', es: 'Barba corta' },
    alt: { en: 'Short beard trimmed and shaped close to the jaw.', es: 'Barba corta recortada y perfilada junto a la mandíbula.' } }),
  // Board-supplied 2026-12-01; client consent board-confirmed 2026-12-02 (PROVENANCE.md).
  cropTaper: p({ key: 'cropTaper', src: cropTaper, focal: '42% 50%', tags: ['fades'], service: 'fades',
    caption: { en: 'Low taper + line-up', es: 'Taper bajo + delineado' },
    alt: { en: 'Short crop with a low taper and a sharp line-up.', es: 'Corte corto con taper bajo y delineado definido.' } }),
  midSkinBeard: p({ key: 'midSkinBeard', src: midSkinBeard, focal: '50% 45%', tags: ['fades', 'beard'], service: 'haircutBeard',
    caption: { en: 'Mid skin fade + beard line-up', es: 'Degradado medio a piel + delineado de barba' },
    alt: { en: 'Short crop with a mid skin fade, a sharp line-up and a lined-up beard.', es: 'Corte corto con degradado medio a piel, delineado definido y barba delineada.' } }),
};

/**
 * Shop interior (Google Business Profile g02): AB-3 and VS-2. No people in frame, so no consent gate.
 * Not the entrance: VS-2 captions it "Inside the shop" until the owner supplies an entrance/exterior photo.
 */
export const shopInterior: Photo = {
  key: 'shopInterior', src: shopInside, focal: '50% 40%', tags: [], service: 'haircuts',
  caption: { en: 'Inside the shop', es: 'Dentro de la barbería' },
  alt: {
    en: 'Inside P.R. Barber Studio: hexagon ceiling lights, a barber chair under a red cape and a barber pole.',
    es: 'Dentro de P.R. Barber Studio: luces hexagonales en el techo, un sillón de barbero con capa roja y un poste de barbería.',
  },
};

/** Can this photo be rendered in this build? */
export function photoAllowed(ph: Photo): boolean {
  if (ph.consentPending) return PREVIEW_MODE;
  if (ph.minor) return gates.minorPhotoConsent || PREVIEW_MODE;
  return gates.adultPhotoConsent || PREVIEW_MODE;
}

export const pick = (...keys: string[]) => keys.map((k) => photos[k]).filter(photoAllowed);

/** Gallery order (image-plan §3): strongest first, kids last. */
export const galleryOrder = [
  'fringe', 'cropTaper', 'skinBeard', 'midCrop', 'taperBeard', 'beardLineUp', 'buzz', 'lowTaper', 'tied', 'midSkinBeard', 'cross',
  'mohawk', 'textMid', 'textCrop', 'temple', 'neckline', 'coily', 'longBurst', 'undercut', 'highSkin', 'beardShapeUp',
  'kidsTaper', 'kidsZig', 'bolt',
];

export const capt = (ph: Photo, lang: Lang) => ph.caption[lang];

/** Gallery photos visible in this build, in gallery order. */
export const galleryList = () => galleryOrder.map((k) => photos[k]).filter(photoAllowed);
/** Gallery filter keys (ui-refresh §3.10) that have at least one visible photo. */
export const galleryFilterTags = (): Set<string> =>
  new Set(galleryList().flatMap((p) => p.tags).filter((t) => t === 'fades' || t === 'beard' || t === 'kids'));
/** The chip bar renders only when ≥2 filters have photos (§3.0). */
export const galleryHasChips = () => galleryFilterTags().size >= 2;
