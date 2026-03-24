import { Card, CardContent, Typography, CircularProgress, Alert, Stack } from '@mui/material';
import { useAdminStatsQuery } from '~/api/queries/admin/useAdminStatsQuery.query';

export default function AdminStats() {
	const { data, isLoading, isError } = useAdminStatsQuery();

	if (isLoading) return <CircularProgress />;
	if (isError) return <Alert severity="error">Failed to load stats.</Alert>;

	return (
		<Stack direction="row" spacing={2}>
			<Card>
				<CardContent>
					<Typography variant="h6">Total Records</Typography>
					<Typography>{data?.records}</Typography>
				</CardContent>
			</Card>

			<Card>
				<CardContent>
					<Typography variant="h6">Diabetic</Typography>
					<Typography>{data?.diabetic}</Typography>
				</CardContent>
			</Card>

			<Card>
				<CardContent>
					<Typography variant="h6">Healthy</Typography>
					<Typography>{data?.healthy}</Typography>
				</CardContent>
			</Card>
		</Stack>
	);
}
