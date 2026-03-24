import { Container } from '@mui/material';
import { Outlet } from 'react-router';
import { AppBar } from '~/components/AppBar';

export default function Layout() {
	return (
		<div>
			<AppBar />

			<Container maxWidth="xl">
				<Outlet />
			</Container>
		</div>
	);
}
