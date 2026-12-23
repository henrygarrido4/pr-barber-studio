import { getImage } from 'astro:assets';
import artwork from '../assets/pr-barber-studio.png';

// The header and footer share the same two resolutions.
const badge = (width: number) => getImage({ src: artwork, width, format: 'webp', quality: 95 });
export const [medium, studioLogo] = await Promise.all([badge(144), badge(320)]);
export const touchIcon = await getImage({ src: artwork, width: 180, format: 'png' });
export const tabIcon = await getImage({ src: artwork, width: 48, format: 'png' });
