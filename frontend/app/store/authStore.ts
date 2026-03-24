import type { UserRole } from '~/types/auth';
import { Store, useStore } from '@tanstack/react-store';
import { logout } from '~/api/services/auth.api';

interface User {
	email: string;
	roles: UserRole[];
}

type AuthState = {
	user: User;
	accessToken: string;
};

export const authStore = new Store<AuthState | undefined>(undefined);

export const setAuthStore = (state?: AuthState) =>
	authStore.setState(() => state);

export const logOut = async () => {
	await logout();
	setAuthStore();
};

export const useAuthStore = () => useStore(authStore);
