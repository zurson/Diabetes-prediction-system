import { Alert, Box, CircularProgress } from '@mui/material';
import { useEffect } from 'react';
import { useSearchParams } from 'react-router';
import { useActivationMutation } from '~/api/queries/auth/activation.mutation';

export default function AccountActivation() {
	const [searchParams] = useSearchParams();
	const code = searchParams.get('code');

	const { mutate, isPending, isSuccess, isError } = useActivationMutation(code);

	useEffect(() => {
		mutate();
	}, []);

	return (
		<Box sx={{ marginTop: 4 }}>
			{isPending && <CircularProgress />}

			{isSuccess && <Box>You can now log in.</Box>}

			{isError && <Alert severity="error">Failed to activate account.</Alert>}
		</Box>
	);
}
