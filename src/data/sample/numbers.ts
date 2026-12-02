/**
 * SAMPLE data (made up, deterministic) for the Training, Health and Places sections.
 * Used only in `npm run dev`, and only for sections without real data yet (see ../numbers.ts).
 */
import type { Health, TrainingDay } from '../numbers';
import type { Place } from '../places';

// Deterministic pseudo-random numbers so every build shows the same preview.
function seeded(seed: number) {
	return () => {
		seed = (seed + 0x6d2b79f5) | 0;
		let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
		t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
		return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
	};
}
const rand = seeded(42);
const today = Date.UTC(2026, 10, 9);
const DAY = 86_400_000;

/** SAMPLE: one entry per day for the last 53 weeks. */
const types = ['Run', 'Run', 'Run', 'Ride', 'Strength', 'Strength', 'Hike', 'Swim'];
export const activities: TrainingDay[] = Array.from({ length: 371 }, (_, i) => {
	const date = new Date(today - (370 - i) * DAY);
	const weekend = date.getUTCDay() === 0 || date.getUTCDay() === 6;
	const active = rand() < (weekend ? 0.7 : 0.42);
	return {
		date: date.toISOString().slice(0, 10),
		type: active ? types[Math.floor(rand() * types.length)] : undefined,
		minutes: active ? Math.round(20 + rand() * (weekend ? 130 : 70)) : 0,
	};
});

/** SAMPLE health data, in the shape Garmin reports it. */
export const health: Health = {
	sleepScores: Array.from({ length: 30 }, () => Math.round(68 + rand() * 24)),
	sleepHours: 7.4,
	vo2max: Array.from({ length: 12 }, (_, i) => Math.round((48.5 + i * 0.35 + (rand() - 0.5) * 0.8) * 10) / 10),
	restingHr: Array.from({ length: 12 }, (_, i) => Math.round(56 - i * 0.4 + (rand() - 0.5) * 1.2)),
};

/** SAMPLE places to show how the globe looks. */
export const places: Place[] = [
	{ city: 'Bytom', country: 'PL', lat: 50.35, lon: 18.92 },
	{ city: 'Kraków', country: 'PL', lat: 50.06, lon: 19.94 },
	{ city: 'Gdańsk', country: 'PL', lat: 54.35, lon: 18.65 },
	{ city: 'Berlin', country: 'DE', lat: 52.52, lon: 13.4 },
	{ city: 'Prague', country: 'CZ', lat: 50.08, lon: 14.44 },
	{ city: 'Vienna', country: 'AT', lat: 48.21, lon: 16.37 },
	{ city: 'Barcelona', country: 'ES', lat: 41.39, lon: 2.17 },
	{ city: 'Lisbon', country: 'PT', lat: 38.72, lon: -9.14 },
	{ city: 'London', country: 'GB', lat: 51.51, lon: -0.13 },
	{ city: 'Oslo', country: 'NO', lat: 59.91, lon: 10.75 },
	{ city: 'Rome', country: 'IT', lat: 41.9, lon: 12.5 },
	{ city: 'San Francisco', country: 'US', lat: 37.77, lon: -122.42 },
	{ city: 'Tokyo', country: 'JP', lat: 35.68, lon: 139.69 },
];
