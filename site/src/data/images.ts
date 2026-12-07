/**
 * Drop-in image lookups (docs/design/image-plan.md §5–§6, docs/design/image-prompts.md).
 *
 * AI atmosphere (`A-` slots): any file in src/assets/ai/ whose base name matches the exact
 * name in image-prompts.md (e.g. `ai-tools-flatlay.png` or `.webp` or `.jpg`) is picked up at
 * build time. No code change needed: drop the file in, rebuild. Missing file → `.atmo-fallback`.
 *
 * Founder portrait: prefers src/assets/team/ai-founder-portrait*.webp (owner-approved Nano Banana
 * edit, image-prompts §6) and falls back to the real crop johnny-portrait*.jpg.
 */
import type { ImageMetadata } from 'astro';
import { getImage } from 'astro:assets';
import { gates, PREVIEW_MODE } from '../config/site';
import realPortrait from '../assets/team/johnny-portrait.jpg';
import realSquare from '../assets/team/johnny-portrait-square.jpg';
import { shopInterior } from './photos';

type Glob = Record<string, ImageMetadata>;
const EXT = /\.(avif|webp|png|jpe?g)$/i;

/** Index a glob result by file base name without extension. First match wins (sorted by path). */
function byName(glob: Glob): Record<string, ImageMetadata> {
  const out: Record<string, ImageMetadata> = {};
  for (const path of Object.keys(glob).sort()) {
    const base = path.split('/').pop()!.replace(EXT, '');
    out[base] ??= glob[path];
  }
  return out;
}

const ai = byName(import.meta.glob<ImageMetadata>('../assets/ai/*.{avif,webp,png,jpg,jpeg}', { eager: true, import: 'default' }));
const team = byName(import.meta.glob<ImageMetadata>('../assets/team/ai-founder-portrait*.{avif,webp,png,jpg,jpeg}', { eager: true, import: 'default' }));

/** Exact AI atmosphere file names (image-prompts.md §1–§5b), without extension. */
export type AtmoName =
  | 'ai-hero-tools-desktop'
  | 'ai-hero-tools-mobile'
  | 'ai-texture-leather-walnut'
  | 'ai-tools-flatlay'
  | 'ai-chair-detail'
  | 'ai-kids-still-life'
  | 'ai-mirror-detail'
  | 'ai-strop-still-life'
  | 'ai-welcome-counter'
  | 'ai-hot-towel'
  | 'ai-tools-corner';

export const atmo = (name: AtmoName): ImageMetadata | undefined => ai[name];

/** Founder portrait source: AI edit if present, else the real crop. */
export interface Portrait { src: ImageMetadata; focal: string; isAi: boolean }

export function founderPortrait(shape: 'tall' | 'square'): Portrait {
  const aiTall = team['ai-founder-portrait'];
  const aiSq = team['ai-founder-portrait-square'];
  if (shape === 'square') {
    if (aiSq) return { src: aiSq, focal: '50% 50%', isAi: true };
    if (aiTall) return { src: aiTall, focal: '50% 35%', isAi: true };
    return { src: realSquare, focal: '50% 35%', isAi: false };
  }
  if (aiTall) return { src: aiTall, focal: '50% 30%', isAi: true };
  return { src: realPortrait, focal: '50% 30%', isAi: false };
}

/** Portrait renders in preview builds; production waits for gates.johnnyPortrait (owner approval). */
export const portraitAllowed = (): boolean => gates.johnnyPortrait || PREVIEW_MODE;

/** Site-relative URL of the shop interior as a JPG: the HairSalon `image` in JSON-LD (the place, not the Person; audit F-06). */
export async function shopSchemaImage(): Promise<string> {
  return (await getImage({ src: shopInterior.src, width: 1200, format: 'jpg' })).src;
}

export interface SocialImage { url: string; width: number; height: number; alt: string }

/**
 * Link-preview image (og:image / twitter:image) as a JPG ≤1200 px wide, with its size and alt.
 * Pages without their own use the shop interior: it has no people in frame, so it needs no consent gate.
 */
export async function socialImage(src: ImageMetadata, alt: string): Promise<SocialImage> {
  const img = await getImage({ src, width: Math.min(1200, src.width), format: 'jpg' });
  return { url: img.src, width: Number(img.attributes.width), height: Number(img.attributes.height), alt };
}

/** Site-relative URL of the tall portrait as a WebP (the Person `image` in JSON-LD), or undefined where it may not be shown. */
export async function portraitSchemaImage(): Promise<string | undefined> {
  if (!portraitAllowed()) return undefined;
  const { src } = founderPortrait('tall');
  return (await getImage({ src, width: src.width, format: 'webp' })).src;
}

export const portraitAlt = {
  en: 'Johnny Cuevas, barber and owner of P.R. Barber Studio in Humble, TX',
  es: 'Johnny Cuevas, barbero y dueño de P.R. Barber Studio en Humble, TX',
};

/** ★ Preview note while gates.johnnyPortrait is false. */
export const portraitNote = {
  en: 'Confirm the portrait is Johnny Cuevas and approve this photo for the website (until then production shows the PR monogram).',
  es: 'Confirmar que el retrato es de Johnny Cuevas y aprobar la foto para el sitio web (mientras tanto, producción muestra el monograma PR).',
};
