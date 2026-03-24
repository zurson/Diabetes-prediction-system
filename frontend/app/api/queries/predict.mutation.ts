import { useMutation } from '@tanstack/react-query';
import type { DiabetesForm } from '~/types/diabetesForm';
import { predict } from '../services/form.api';

export const usePredictMutation = () => {
	return useMutation({
		mutationFn: (formData: DiabetesForm) => predict(formData)
	});
};
