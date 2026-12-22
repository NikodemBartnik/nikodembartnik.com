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
	{ city: 'Bytom', country: 'PL', lat: 50.35, lon: 18.92 },
	{ city: 'Brno', country: 'CZ', lat: 49.2, lon: 16.61 },
	{ city: 'Prague', country: 'CZ', lat: 50.08, lon: 14.44 },
	{ city: 'Dortmund', country: 'DE', lat: 51.51, lon: 7.47 },
	{ city: 'Munich', country: 'DE', lat: 48.14, lon: 11.58 },
	{ city: 'Berlin', country: 'DE', lat: 52.52, lon: 13.4 },
	{ city: 'Paris', country: 'FR', lat: 48.86, lon: 2.35 },
	{ city: 'Grenoble', country: 'FR', lat: 45.19, lon: 5.72 },
	{ city: 'Strasbourg', country: 'FR', lat: 48.57, lon: 7.75 },
	{ city: 'Milan', country: 'IT', lat: 45.46, lon: 9.19 },
	{ city: 'Cork', country: 'IE', lat: 51.9, lon: -8.47 },
	{ city: 'Vienna', country: 'AT', lat: 48.21, lon: 16.37 },
	{ city: 'Bratislava', country: 'SK', lat: 48.15, lon: 17.11 },
	{ city: 'Zagreb', country: 'HR', lat: 45.81, lon: 15.98 },
	{ city: 'Bilbao', country: 'ES', lat: 43.26, lon: -2.93 },
	{ city: 'Helsinki', country: 'FI', lat: 60.17, lon: 24.94 },
	{ city: 'Sarajevo', country: 'BA', lat: 43.86, lon: 18.41 },
	{ city: 'Saint-Hubert', country: 'BE', lat: 50.03, lon: 5.37 },
	{ city: 'Brussels', country: 'BE', lat: 50.85, lon: 4.35 },
	{ city: 'Copenhagen', country: 'DK', lat: 55.68, lon: 12.57 },
	{ city: 'Luxembourg', country: 'LU', lat: 49.61, lon: 6.13 },
	{ city: 'Shenzhen', country: 'CN', lat: 22.54, lon: 114.06 },
	{ city: 'Yangshuo', country: 'CN', lat: 24.78, lon: 110.49 },
	{ city: 'Hong Kong', country: 'HK', lat: 22.32, lon: 114.17 },
];
