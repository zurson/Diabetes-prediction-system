// api/services/admin.api.ts
import api from './axiosConfig';
import type { AdminRecord } from '~/types/adminRecord';
import type { PageResponse } from '~/types/pageResponse';
import type { UserDTO } from '~/types/userDto';
import type { StatsDTO } from '~/types/statsDto';

export async function getAdminRecords(
	page: number = 0,
	size: number = 10
): Promise<PageResponse<AdminRecord>> {
	try {
		const response = await api.get<PageResponse<AdminRecord>>(
			`/admin/records?page=${page}&size=${size}`
		);

		return response.data;
	} catch (error) {
		console.error("Failed to fetch admin records: " + error);
		throw error;
	}
}

export async function getAdminUsers(
	page: number = 0,
	size: number = 10
): Promise<PageResponse<UserDTO>> {
	try {
		const res = await api.get<PageResponse<UserDTO>>(
			`/admin/users?page=${page}&size=${size}`
		);
		return res.data;
	} catch (err) {
		console.error("Failed to fetch admin users:", err);
		throw err;
	}
}


export async function searchAdminUsers(
	value: string,
	page: number = 0,
	size: number = 10
): Promise<PageResponse<UserDTO>> {
	try {
		const res = await api.get<PageResponse<UserDTO>>(
			`/admin/findAccount?value=${value}&page=${page}&size=${size}`
		);
		return res.data;
	} catch (err) {
		console.error("Failed to search users:", err);
		throw err;
	}
}

export async function getAdminStats(): Promise<StatsDTO> {
	try {
		const res = await api.get<StatsDTO>(`/admin/stats`);
		return res.data;
	} catch (err) {
		console.error("Failed to fetch stats:", err);
		throw err;
	}
}