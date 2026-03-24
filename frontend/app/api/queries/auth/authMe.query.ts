import { useQuery } from '@tanstack/react-query';
import { authMeQueryKey } from './auth.query';
import { authMe } from '~/api/services/auth.api';

export function useAuthMe() {
	return useQuery<string | null>({
		queryKey: authMeQueryKey,
		queryFn: authMe,
		retry: false,
		refetchInterval: 1000 * 60 * 2 // every two minutes
	});
}
