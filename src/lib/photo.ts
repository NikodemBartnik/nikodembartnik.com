import type { ImageMetadata } from 'astro';
import { getImage } from 'astro:assets';

// Your photo is whatever image sits at src/assets/me.(jpg|png|webp|avif).
const found = import.meta.glob<{ default: ImageMetadata }>('../assets/me.{jpg,jpeg,png,webp,avif}', { eager: true });
export const photo: ImageMetadata | undefined = Object.values(found)[0]?.default;

/** Absolute URL of a square version of the photo, for structured data. */
export async function photoUrl(site: URL) {
	if (!photo) return undefined;
	const image = await getImage({ src: photo, width: 600, height: 600, fit: 'cover', format: 'jpg' });
	return new URL(image.src, site).href;
}
