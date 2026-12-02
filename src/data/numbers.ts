/**
 * Data for the Training, Health and Places sections on the homepage.
 *
 * - Training and Health come from generated/garmin.json, which the daily sync fills from
 *   Garmin (through intervals.icu). It holds only dates, workout types, minutes and the
 *   health numbers below: no maps, locations or times of day.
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
}

export interface Health {
	/** Daily sleep scores (0–100), last 30 days. */
	sleepScores: number[];
	/** Average hours of sleep a night, last 30 days. */
	sleepHours: number;
	/** Monthly averages, last 12 months. */
	vo2max: number[];
	/** Monthly averages in bpm, last 12 months. */
	restingHr: number[];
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

const garmin = garminJson as Partial<Garmin>;

function section<T>(real: T | undefined, fallback: T): Section<T> | undefined {
	if (real) return { data: real, sample: false };
	if (import.meta.env.DEV) return { data: fallback, sample: true };
	return undefined;
}

export const training = section(garmin.activities, sample.activities);
export const health = section(garmin.health, sample.health);
export const places = section<Place[]>(myPlaces.length > 0 ? myPlaces : undefined, sample.places);
