import { useQuery } from '@tanstack/react-query';
import { getUserData } from '~/api/services/user.api';

export const useUserDataQuery = () => {
	return useQuery({
		queryKey: ['me', 'data'],
		queryFn: getUserData
	});
};
