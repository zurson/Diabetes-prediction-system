export type UserRole = 'ADMIN' | 'USER';

export interface RegistrationForm {
	firstName: string;
	lastName: string;
	email: string;
	password: string;
}

export interface LoginForm {
	email: string;
	password: string;
}

export interface LoginResponseData {
	accessToken: string;
	refreshToken: string;
}

export interface TokenClaims {
	sub: string;
	roles: UserRole[];
	exp: number;
	iat: number;
}
