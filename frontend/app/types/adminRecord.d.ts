import type { TimestampArray } from '~/types/diabetesRecord';

export interface AdminRecord {
	pregnancies: number;
	glucose: number;
	bloodPressure: number;
	skinThickness: number;
	insulin: number;
	bmi: number;
	diabetesPedigreeFunction: number;
	age: number;
	outcome: number;
	probability: number;
	time: TimestampArray;
	email: string;
}