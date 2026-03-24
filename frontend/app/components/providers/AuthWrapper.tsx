import { useQueryClient } from '@tanstack/react-query';
import { jwtDecode } from 'jwt-decode';
import { useEffect, type ReactNode } from 'react';
import { useLocation, useNavigate } from 'react-router';
import { authMeQueryKey } from '~/api/queries/auth/auth.query';
import { useAuthMe } from '~/api/queries/auth/authMe.query';
import { setAuthStore } from '~/store/authStore';
import type { TokenClaims } from '~/types/auth';

export const AuthWrapper = ({ children }: { children: ReactNode }) => {
	const navigate = useNavigate();
	const location = useLocation();
	const queryClient = useQueryClient();

	const { data, isSuccess, isError, dataUpdatedAt } = useAuthMe();

	// runs every time useAuthMe is called
	useEffect(() => {
		if (isSuccess) {
			const accessToken: string | null = data;

			if (!accessToken) return;

			const accessTokenClaims = jwtDecode<TokenClaims>(accessToken);
			setAuthStore({
				user: { email: accessTokenClaims.sub, roles: accessTokenClaims.roles },
				accessToken: accessToken
			});
		} else if (isError) {
			setAuthStore();

			navigate('/');
		}
	}, [dataUpdatedAt]);

	// runs every time the path changes
	useEffect(() => {
		if (location.pathname !== '/activate')
			queryClient.invalidateQueries({ queryKey: authMeQueryKey });
	}, [location.pathname]);

	return <>{children}</>;
};
