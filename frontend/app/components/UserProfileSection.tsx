import {
	Alert,
	Button,
	CircularProgress,
	Container,
	Stack,
	Typography
} from '@mui/material';
import { useNavigate } from 'react-router';
import { useUserDataQuery } from '~/api/queries/user/userData.query';
import { logOut } from '~/store/authStore';
export const UserProfileSection = () => {
	const navigate = useNavigate();
	const { data, isLoading, isError, isSuccess } = useUserDataQuery();

	const onLogOutButtonClick = async () => {
		await logOut();
		navigate('/');
	};

	return (
		<Container
			sx={{ border: '1px solid lightgray', padding: 2, borderRadius: 4 }}
		>
			<Stack direction="row" justifyContent="space-between">
				<Typography variant="h6">Profile</Typography>
				<Button variant="outlined" onClick={onLogOutButtonClick}>
					Log out
				</Button>
			</Stack>

			{isLoading && <CircularProgress sx={{ marginTop: 2 }} />}
			{isError && (
				<Alert sx={{ marginTop: 2 }} severity="error">
					Something went wrong.
				</Alert>
			)}
			{isSuccess && data && (
				<Stack justifyContent="space-between" marginTop={1} gap={1}>
					<Stack direction="row" gap={1}>
						<Typography>First name:</Typography>
						<Typography fontWeight={500}>{data.firstName}</Typography>
					</Stack>
					<Stack direction="row" gap={1}>
						<Typography>Last name:</Typography>
						<Typography fontWeight={500}>{data.lastName}</Typography>
					</Stack>
					<Stack direction="row" gap={1}>
						<Typography>Email:</Typography>
						<Typography fontWeight={500}>{data.email}</Typography>
					</Stack>
				</Stack>
			)}
		</Container>
	);
};
