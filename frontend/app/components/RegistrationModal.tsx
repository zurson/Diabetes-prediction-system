import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Modal from '@mui/material/Modal';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Divider from '@mui/material/Divider';
import Button from '@mui/material/Button';
import React, { useState } from 'react';
import { useRegisterMutation } from '~/api/queries/auth/register.mutation';
import type { RegistrationForm } from '~/types/auth';
import { redirect } from 'react-router';
import { Alert } from '@mui/material';

interface Props {
	isOpen: boolean;
	handleClose: () => void;
}

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const RegistrationModal = ({ isOpen, handleClose }: Props) => {
	const [form, setForm] = useState<RegistrationForm>({
		firstName: '',
		lastName: '',
		email: '',
		password: ''
	});
	const [errors, setErrors] = useState<RegistrationForm>({
		firstName: '',
		lastName: '',
		email: '',
		password: ''
	});

	const { mutate, isPending, isError, isSuccess } = useRegisterMutation();

	const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		setForm({ ...form, [e.target.name]: e.target.value });
	};

	const validate = (): RegistrationForm => {
		const newErrors: RegistrationForm = {
			firstName: '',
			lastName: '',
			email: '',
			password: ''
		};

		if (!emailRegex.test(form.email))
			newErrors.email = 'Please enter a valid email.';

		if (form.password.length < 8)
			newErrors.password = 'Password must be 8 characters or longer.';

		(Object.keys(form) as (keyof RegistrationForm)[]).forEach((key) => {
			newErrors[key] =
				form[key] === '' ? 'Please fill out this field.' : newErrors[key];
		});

		return newErrors;
	};

	const handleSubmit = () => {
		const validationErrors = validate();
		setErrors(validationErrors);
		const isValid = Object.values(validationErrors).every((e) => e === '');
		if (!isValid) return;

		mutate(form, {
			onSuccess: () => {
				redirect('/');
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
				{isSuccess && (
					<Alert severity="info">
						Check your email to activate your account.
					</Alert>
				)}

				<Typography variant="h6" component="h2" sx={{ mb: 2, color: 'black' }}>
					Create Account
				</Typography>

				<Stack spacing={2}>
					<TextField
						error={errors.firstName !== ''}
						helperText={errors.firstName}
						label="First name"
						name="firstName"
						value={form.firstName}
						onChange={handleChange}
						fullWidth
						required
						disabled={isSuccess}
					/>
					<TextField
						error={errors.lastName !== ''}
						helperText={errors.lastName}
						label="Last name"
						name="lastName"
						value={form.lastName}
						onChange={handleChange}
						fullWidth
						required
						disabled={isSuccess}
					/>
					<TextField
						error={errors.email !== ''}
						helperText={errors.email}
						label="Email"
						name="email"
						value={form.email}
						onChange={handleChange}
						fullWidth
						required
						disabled={isSuccess}
					/>
					<TextField
						error={errors.password !== ''}
						helperText={errors.password}
						label="Password"
						name="password"
						type="password"
						value={form.password}
						onChange={handleChange}
						fullWidth
						required
						disabled={isSuccess}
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
						disabled={isSuccess}
					>
						Register
					</Button>
				</Stack>
			</Box>
		</Modal>
	);
};
