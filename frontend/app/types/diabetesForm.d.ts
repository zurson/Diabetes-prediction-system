import type { DiabetesRecord } from './diabetesRecord';

export interface DiabetesForm {
	pregnancies: number;
	glucose: number;
	bloodPressure: number;
	skinThickness: number;
	insulin: number;
	bmi: number;
	diabetesPedigreeFunction: number;
	age: number;
}

export const modelParameters = [
	'Pregnancies',
	'Glucose',
	'Blood Pressure',
	'Skin Thickness',
	'Insulin',
	'BMI',
	'Age'
] as const;

export type ModelParameter = (typeof modelParameters)[number];

export const paramToKey: Record<ModelParameters, keyof DiabetesForm> = {
	Age: 'age',
	BMI: 'bmi',
	'Blood Pressure': 'bloodPressure',
	Glucose: 'glucose',
	Insulin: 'insulin',
	Pregnancies: 'pregnancies',
	'Skin Thickness': 'skinThickness'
};
