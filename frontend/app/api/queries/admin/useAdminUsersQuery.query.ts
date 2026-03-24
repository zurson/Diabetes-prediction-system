import { useQuery } from "@tanstack/react-query";
import { getAdminUsers } from "~/api/services/admin.api";

export const useAdminUsersQuery = (page: number = 0, size: number = 10) =>
	useQuery({
		queryKey: ["admin", "users", page, size],
		queryFn: () => getAdminUsers(page, size)
	});

