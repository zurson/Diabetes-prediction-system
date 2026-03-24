import { useQuery } from "@tanstack/react-query";
import { searchAdminUsers } from "~/api/services/admin.api";

export const useAdminSearchUsersQuery = (
	value: string,
	page: number = 0,
	size: number = 10
) =>
	useQuery({
		enabled: false,
		queryKey: ["admin", "users", "search", value, page, size],
		queryFn: () => searchAdminUsers(value, page, size)
	});
