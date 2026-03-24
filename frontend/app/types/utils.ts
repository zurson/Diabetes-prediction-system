import type { TimestampArray } from './diabetesRecord';

export function convertArrayToDate(timestamp: TimestampArray): Date {
	return new Date(
		timestamp[0],
		timestamp[1] - 1,
		timestamp[2],
		timestamp[3],
		timestamp[4],
		timestamp[5]
	);
}
