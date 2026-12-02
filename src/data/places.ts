/**
 * Places I've been, shown on the globe on the homepage.
 *
 * Add a line per city. Find coordinates by right-clicking the place in Google Maps.
 * Country is the two-letter code: PL, DE, US, JP… (https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)
 * Only add a place once you've left it.
 *
 * While this list is empty, `npm run dev` shows sample places and the live site hides the globe.
 */

export interface Place {
	city: string;
	/** ISO 3166-1 alpha-2 code, for example "PL". */
	country: string;
	lat: number;
	lon: number;
}

export const places: Place[] = [
	// { city: 'Bytom', country: 'PL', lat: 50.35, lon: 18.92 },
];
