/**
 * Data for the Training, Health and Places sections on the homepage.
 *
 * - Training and Health come from generated/garmin.json, which the daily sync fills from
 *   Garmin (through intervals.icu). It holds only dates, workout types, minutes and the
 *   health numbers below: no maps, locations or times of day. checkGarmin() fails the build
 *   if anything else ever shows up in that file.
 * - Places come from places.ts, edited by hand.
 *
 * A section without real data shows the sample data from sample/numbers.ts in `npm run dev`,
 * tagged "sample data", and is left out of the live site, so made-up numbers never go online.
 */
import garminJson from './generated/garmin.json';
import { places as myPlaces, type Place } from './places';
import * as sample from './sample/numbers';

export interface TrainingDay {
	/** YYYY-MM-DD */
	date: string;
	/** Workout type, for example "Run". Missing on rest days. */
	type?: string;
	minutes: number;
	/** Number of workouts that day, when more than one is possible. */
	count?: number;
}

/** Each value is optional: Garmin doesn't always report all of them. */
export interface Health {
	/** Sleep score (0–100) for each of the last 30 days, as a 7-day average. */
	sleepScores?: number[];
	/** Average hours of sleep a night, last 30 days. */
	sleepHours?: number;
	/** Monthly averages, last 12 months. */
	vo2max?: number[];
	/** Monthly averages in bpm, last 12 months. */
	restingHr?: number[];
}

interface Garmin {
	/** One entry per day for the last 53 weeks, oldest first. */
	activities: TrainingDay[];
	health: Health;
}

export interface Section<T> {
	data: T;
	sample: boolean;
}

/** Fails the build if garmin.json holds anything beyond the numbers above. */
function checkGarmin(data: Record<string, any>): Partial<Garmin> {
	const fail = (why: string) => {
		throw new Error(`src/data/generated/garmin.json: ${why}. Only dates, workout types, minutes and health numbers may be published.`);
	};
	const only = (obj: object, allowed: string[], where: string) => {
		for (const key of Object.keys(obj)) if (!allowed.includes(key)) fail(`unexpected field "${key}" in ${where}`);
	};
	only(data, ['activities', 'health'], 'the file');
	if (data.activities !== undefined) {
		if (!Array.isArray(data.activities)) fail('activities is not a list');
		for (const day of data.activities) {
			only(day, ['date', 'type', 'minutes', 'count'], 'a training day');
			if (!/^\d{4}-\d{2}-\d{2}$/.test(day.date)) fail(`unexpected date "${day.date}"`);
			if (day.type !== undefined && !/^[A-Za-z][A-Za-z -]{0,39}$/.test(day.type)) fail(`unexpected workout type "${day.type}"`);
			if (typeof day.minutes !== 'number' || (day.count !== undefined && typeof day.count !== 'number')) fail('minutes and count must be numbers');
		}
	}
	if (data.health !== undefined) {
		only(data.health, ['sleepScores', 'sleepHours', 'vo2max', 'restingHr'], 'health');
		for (const [key, value] of Object.entries(data.health)) {
			const numbers = typeof value === 'number' || (Array.isArray(value) && value.every((v) => typeof v === 'number'));
			if (!numbers) fail(`health.${key} must be numbers`);
		}
	}
	return data;
}

const garmin = checkGarmin(garminJson);

function section<T>(real: T | undefined, fallback: T): Section<T> | undefined {
	if (real) return { data: real, sample: false };
	if (import.meta.env.DEV) return { data: fallback, sample: true };
	return undefined;
}

export const training = section(garmin.activities, sample.activities);
export const health = section(garmin.health, sample.health);
export const places = section<Place[]>(myPlaces.length > 0 ? myPlaces : undefined, sample.places);
