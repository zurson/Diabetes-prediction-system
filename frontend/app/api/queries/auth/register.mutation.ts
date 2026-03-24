import { useMutation } from '@tanstack/react-query';
import { register } from '~/api/services/auth.api';
import type { RegistrationForm } from '~/types/auth';

export const useRegisterMutation = () => {
	return useMutation({
		mutationFn: (formData: RegistrationForm) => register(formData)
	});
};
