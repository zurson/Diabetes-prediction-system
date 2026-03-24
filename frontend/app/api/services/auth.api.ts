import type {
	LoginForm,
	LoginResponseData,
	RegistrationForm
} from '~/types/auth';
import api, { authApi } from './axiosConfig';
import { type AxiosResponse } from 'axios';

export async function authMe(): Promise<string> {
	try {
		const response: AxiosResponse = await api.get('/me');

		return response.data;
	} catch (error) {
		throw new Error('Failed to auth user: ' + error);
	}
}

export async function register(formData: RegistrationForm) {
	try {
		const response = await authApi.post('/auth/register', formData);

		return response.data;
	} catch (error) {
		throw new Error('Failed to register\n' + error);
	}
}

export async function activate(code: string) {
	try {
		await authApi.post('/auth/activate', null, { params: { code } });
	} catch (error) {
		throw new Error('Failed to activate account ' + error);
	}
}

export async function login(formData: LoginForm): Promise<LoginResponseData> {
	try {
		const response = await authApi.post('/auth/login', formData);

		return response.data;
	} catch (error) {
		throw new Error('Failed to login\n' + error);
	}
}

export async function logout() {
	try {
		await api.post('/logout/logout');
	} catch (error) {
		throw new Error('Failed to logout: ' + error);
	}
}

export async function refreshTokens() {
	await authApi.post('/auth/refresh');
}
