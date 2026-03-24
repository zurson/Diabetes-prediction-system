import { useAuthStore } from '~/store/authStore';
import { Navigate } from 'react-router';
import { Container, Tabs, Tab, Box, Typography } from '@mui/material';
import { useState } from 'react';

import AdminRecordsTable from '~/components/AdminRecordsTable';
import AdminUsersTable from '~/components/AdminUsersTable';
import AdminStats from '~/components/AdminStats';

export default function AdminPage() {
	const user  = useAuthStore();
	const isAdmin = user?.user.roles?.includes('ADMIN');

	if (!isAdmin) return <Navigate to="/" replace />;

	const [tab, setTab] = useState(0);

	return (
		<Container sx={{ paddingTop: 3 }}>
			<Typography variant="h4" gutterBottom>
				Admin Panel
			</Typography>

			<Tabs value={tab} onChange={(_, v) => setTab(v)} sx={{ mb: 3 }}>
				<Tab label="Records" />
				<Tab label="Users" />
				<Tab label="Statistics" />
			</Tabs>

			<Box hidden={tab !== 0}>
				<AdminRecordsTable />
			</Box>
			<Box hidden={tab !== 1}>
				<AdminUsersTable />
			</Box>
			<Box hidden={tab !== 2}>
				<AdminStats />
			</Box>
		</Container>
	);
}
