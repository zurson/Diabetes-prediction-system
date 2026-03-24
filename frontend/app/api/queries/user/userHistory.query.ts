import { useQuery } from '@tanstack/react-query';
import {
	getUserHistoryFull,
	getUserHistoryPaginated
} from '../../services/user.api';
import type { DiabetesPage, DiabetesRecord } from '~/types/diabetesRecord';

export const useUserHistoryQuery = (
	params: null | { page: number; pageSize: number; email?: string }
) => {
	return useQuery<DiabetesRecord[] | DiabetesPage>({
		queryKey: ['history', params],
		queryFn: () => {
			// FULL HISTORY
			if (params === null) {
				const searchParams = new URLSearchParams(window.location.search);
				const emailFromUrl = searchParams.get('email') ?? undefined;

				return getUserHistoryFull(emailFromUrl);
			}

			// PAGINATED HISTORY
			return getUserHistoryPaginated(
				params.page,
				params.pageSize,
				params.email
			);
		}
	});
};
