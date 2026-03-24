import { useQuery } from "@tanstack/react-query";
import { getAdminStats } from "~/api/services/admin.api";

export const useAdminStatsQuery = () =>
	useQuery({
		queryKey: ["admin", "stats"],
		queryFn: getAdminStats
	});
