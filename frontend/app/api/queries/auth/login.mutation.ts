import { useMutation } from '@tanstack/react-query';
import type { TokenClaims, LoginForm, LoginResponseData } from '~/types/auth';
import { setAuthStore } from '~/store/authStore';
import { jwtDecode } from 'jwt-decode';
import { login } from '~/api/services/auth.api';

export const useLoginMutation = () => {
	return useMutation({
		mutationFn: (formData: LoginForm) => login(formData),
		onSuccess: (data: LoginResponseData) => {
			const accessTokenClaims = jwtDecode<TokenClaims>(data.accessToken);
			setAuthStore({
				user: { email: accessTokenClaims.sub, roles: accessTokenClaims.roles },
				accessToken: data.accessToken
			});
		}
	});
};
