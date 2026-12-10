/**
 * Drop-in image lookups (docs/design/image-plan.md §5–§6, docs/design/image-prompts.md).
 *
 * AI atmosphere (`A-` slots): any file in src/assets/ai/ whose base name matches the exact
 * name in image-prompts.md (e.g. `ai-tools-flatlay.png` or `.webp` or `.jpg`) is picked up at
 * build time. No code change needed: drop the file in, rebuild. Missing file → `.atmo-fallback`.
 *
 * No photo of Johnny ships (board, 2026-12-09: he has no good photo to share). Portrait slots show the PR monogram.
 */
import type { ImageMetadata } from 'astro';
import { getImage } from 'astro:assets';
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
