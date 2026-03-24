import {
	Alert,
	Box,
	Button,
	Divider,
	Modal,
	Stack,
	TextField,
	Typography
} from '@mui/material';
import { useState } from 'react';
import { useNavigate } from 'react-router';
import { useLoginMutation } from '~/api/queries/auth/login.mutation';
import type { LoginForm } from '~/types/auth';

interface Props {
	isOpen: boolean;
	handleClose: () => void;
}

export const LoginModal = ({ isOpen, handleClose }: Props) => {
	const navigate = useNavigate();

	const [form, setForm] = useState<LoginForm>({ email: '', password: '' });

	const { mutate, isPending, isError } = useLoginMutation();

	const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		setForm({ ...form, [e.target.name]: e.target.value });
	};

	const handleSubmit = () => {
		mutate(form, {
			onSuccess: () => {
				handleClose();
				navigate('/');
			}
		});
	};

	return (
		<Modal open={isOpen} onClose={handleClose}>
			<Box
				component="form"
				method="post"
				sx={{
					position: 'absolute',
					top: '50%',
					left: '50%',
					transform: 'translate(-50%, -50%)',
					width: '100%',
					maxWidth: 400,
					bgcolor: 'background.paper',
					boxShadow: 24,
					borderRadius: 2,
					p: 4
				}}
			>
				{isError && <Alert severity="error">Something went wrong.</Alert>}

				<Typography variant="h6" component="h2" sx={{ mb: 2, color: 'black' }}>
					Log in
				</Typography>

				<Stack spacing={2}>
					<TextField
						label="Email"
						name="email"
						value={form.email}
						onChange={handleChange}
						fullWidth
						required
					/>
					<TextField
						label="Password"
						name="password"
						type="password"
						value={form.password}
						onChange={handleChange}
						fullWidth
						required
					/>
				</Stack>

				<Divider sx={{ my: 3 }} />

				<Stack direction="row" justifyContent="flex-end" spacing={1}>
					<Button onClick={handleClose} variant="text">
						Cancel
					</Button>
					<Button
						variant="contained"
						color="primary"
						onClick={() => handleSubmit()}
						loading={isPending}
					>
						Log in
					</Button>
				</Stack>
			</Box>
		</Modal>
	);
};
