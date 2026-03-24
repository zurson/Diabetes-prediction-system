import type { DiabetesPage, DiabetesRecord } from '~/types/diabetesRecord';
import api from './axiosConfig';
import type { UserData } from '~/types/userData';

export async function getUserHistoryPaginated(
	page: number,
	pageSize: number,
	email?: string
): Promise<DiabetesPage> {
	try {
		const response = await api.get<DiabetesPage>('/diabetes', {
			params: { page, size: pageSize, email }
		});

		return response.data;
	} catch (error) {
		console.error('Failed to fetch user history: ' + error);
		throw error;
	}
}


export async function getUserHistoryFull(email?: string): Promise<DiabetesRecord[]> {
	try {
		let currentPage = 0;
		const size = 1000;

		let response = await api.get<DiabetesPage>('/diabetes', {
			params: { page: currentPage, size, email }
		});

		let data: DiabetesRecord[] = response.data.content;
		currentPage++;

		while (currentPage < response.data.totalPages) {
			response = await api.get<DiabetesPage>('/diabetes', {
				params: { page: currentPage, size, email }
			});

			data = data.concat(response.data.content);
			currentPage++;
		}

		return data;
	} catch (error) {
		console.error('Failed to fetch user FULL history: ' + error);
		throw error;
	}
}



export async function getUserData(): Promise<UserData> {
	try {
		const response = await api.get<UserData>('/user/data');

		return response.data;
	} catch (error) {
		console.error('Failed to fetch user data: ' + error);
		throw error;
	}
}
