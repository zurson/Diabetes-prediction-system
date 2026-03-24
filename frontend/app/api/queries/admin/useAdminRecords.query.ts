import { useQuery } from "@tanstack/react-query";
import { getAdminRecords } from "~/api/services/admin.api";

export const useAdminRecordsQuery = (page: number = 0, size: number = 10) =>
	useQuery({
		queryKey: ["admin", "records", page, size],
		queryFn: () => getAdminRecords(page, size)
	});