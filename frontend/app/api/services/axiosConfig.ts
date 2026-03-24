import axios, { AxiosError, HttpStatusCode } from 'axios';
import { refreshTokens } from './auth.api';
import { authStore } from '~/store/authStore';

const api = axios.create({
	baseURL: 'http://localhost:3333',
	withCredentials: true
});

// for auth related purposes, doesn't have any interceptors
export const authApi = axios.create({
	baseURL: api.defaults.baseURL!,
	withCredentials: true
});

// adds the Authorization header to every request that uses "api"
api.interceptors.request.use(
	(requestConfig) => {
		const token = authStore.state?.accessToken;

		if (requestConfig.url?.endsWith('/me')) {
			delete requestConfig.headers.Authorization;
			return requestConfig;
		}

		if (token) requestConfig.headers.Authorization = `Bearer ${token}`;
		else delete requestConfig.headers.Authorization;
		return requestConfig;
	},
	(error: AxiosError) => Promise.reject(error)
);

// every time a response results in a 401 or 403 error, the app attempts to refresh the access token
// if it succeeds, the initial failed request is repeated
api.interceptors.response.use(
	(response) => response,
	async (error: AxiosError) => {
		const originalRequest = error.config;

		if (
			(error.response?.status === HttpStatusCode.Forbidden ||
				error.response?.status === HttpStatusCode.Unauthorized) &&
			originalRequest &&
			!originalRequest._retry
		) {
			originalRequest._retry = true;

			try {
				await refreshTokens();

				if (error.config) return api(error.config);
			} catch (refreshError) {
				console.error('Failed to refresh tokens: ' + refreshError);
			}
		}
		return Promise.reject(error); // passes the error down, to the function that used 'api' to send a request
	}
);

export default api;
