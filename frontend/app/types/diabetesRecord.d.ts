import type { DiabetesForm } from './diabetesForm';

export interface DiabetesPage {
	content: DiabetesRecord[];
	page: number;
	size: number;
	totalElements: number;
	totalPages: number;
}

export interface DiabetesRecord extends Partial<DiabetesForm> {
	outcome?: number;
	probability?: number;
	time?: TimestampArray;
}

export type TimestampArray = [
	year: number,
	month: number,
	day: number,
	hour: number,
	minute: number,
	second: number
];
