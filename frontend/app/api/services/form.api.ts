import type { DiabetesForm } from '~/types/diabetesForm';
import api from './axiosConfig';
import type { ModelResponse } from '~/types/modelResponse';

export async function predict(formData: DiabetesForm): Promise<ModelResponse> {
	try {
		const response = await api.post<ModelResponse>('/diabetes', {
			Pregnancies: formData.pregnancies,
			Glucose: formData.glucose,
			BloodPressure: formData.bloodPressure,
			SkinThickness: formData.skinThickness,
			Insulin: formData.insulin,
			BMI: formData.bmi,
			DiabetesPedigreeFunction: formData.diabetesPedigreeFunction,
			Age: formData.age
		});

		return response.data;
	} catch (error) {
		throw new Error('Failed to predict: ' + error);
	}
}
