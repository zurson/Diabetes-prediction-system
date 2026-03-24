import {
	type RouteConfig,
	index,
	route,
	layout
} from '@react-router/dev/routes';

export default [
	layout('routes/_layout.tsx', [
		index('routes/home.tsx'),
		route('history', 'routes/userDashboard.tsx'),
		route('form', 'routes/form.tsx'),
		route('activate', 'routes/accountActivation.tsx'),
		route('admin', 'routes/admin.tsx')
	])
] satisfies RouteConfig;
