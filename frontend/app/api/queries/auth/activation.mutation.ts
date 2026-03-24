import { useMutation } from '@tanstack/react-query';
import { activate } from '~/api/services/auth.api';

export const useActivationMutation = (code: string | null) => {
	return useMutation({
		mutationKey: ['activate', code],
		mutationFn: () => activate(code ?? '')
	});
};
