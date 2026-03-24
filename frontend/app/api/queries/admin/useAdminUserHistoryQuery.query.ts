import { useQuery } from "@tanstack/react-query";
import { getAdminUserHistory } from "~/api/services/admin.api";

export const useAdminUserHistoryQuery = (
	email: string,
	page: number = 0,
	size: number = 10
) =>
	useQuery({
		enabled: Boolean(email),
		queryKey: ["admin", "users", "history", email, page, size],
		queryFn: () => getAdminUserHistory(email, page, size)
	});
