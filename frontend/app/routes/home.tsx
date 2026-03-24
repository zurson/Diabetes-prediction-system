import { useAuthStore } from '~/store/authStore';
import { NavLink } from 'react-router';
import { Box, Button, Divider, Stack, Typography } from '@mui/material';
import { RegistrationModal } from '~/components/RegistrationModal';
import { LoginModal } from '~/components/LoginModal';
import { useState } from 'react';
import Footer from '~/components/Footer';

export default function Home() {
	const auth = useAuthStore();

	const [registrationModalVisible, setRegistrationModalVisible] =
		useState<boolean>(false);
	const [loginModalVisible, setLoginModalVisible] = useState<boolean>(false);

	const closeRegistrationModal = () => {
		setRegistrationModalVisible(false);
	};
	const closeLoginModal = () => {
		setLoginModalVisible(false);
	};

	return (
		<Box
			sx={{
				display: 'flex',
				gap: 2,
				justifyContent: 'center',
				flexDirection: 'column',
				width: '50%',
				margin: 'auto',
				alignItems: 'center',
				mt: 4
			}}
		>
			<Typography textAlign="center" variant="h3" color="primary">
				Diabetes detection system
			</Typography>
			<Typography textAlign="center">
				An intuitive online tool that analyzes your uploaded medical test
				results and provides an easy-to-understand assessment of your potential
				diabetes risk. This platform helps you interpret your lab values and
				learn whether they may indicate signs of diabetes, along with guidance
				on what steps to take next. It is educational only and not a substitute
				for professional medical diagnosis.
			</Typography>
			<Typography textAlign="center">
				It is educational only and not a substitute for professional medical
				diagnosis.
			</Typography>

			<Divider sx={{ width: '100%' }} />

			{auth?.user ? (
				<Stack direction="row" gap={4} width="fit-content">
					<Button variant="contained" sx={{ width: 'fit-content' }}>
						<NavLink
							to="/form"
							style={{ textDecoration: 'none', color: 'white' }}
						>
							Fill out the form
						</NavLink>
					</Button>
					<Button variant="contained" sx={{ width: 'fit-content' }}>
						<NavLink
							to="/history"
							style={{ textDecoration: 'none', color: 'white' }}
						>
							Browse history
						</NavLink>
					</Button>
				</Stack>
			) : (
				<>
					{registrationModalVisible && (
						<RegistrationModal
							isOpen={registrationModalVisible}
							handleClose={closeRegistrationModal}
						/>
					)}

					{loginModalVisible && (
						<LoginModal
							isOpen={loginModalVisible}
							handleClose={closeLoginModal}
						/>
					)}
					<Typography>To use the detection tool you must first</Typography>

					<Stack
						direction="row"
						gap={3}
						width="fit-content"
						alignItems="center"
					>
						<Button
							variant="contained"
							onClick={() => setLoginModalVisible(true)}
						>
							Log in
						</Button>
						<Typography>or</Typography>
						<Button
							variant="contained"
							onClick={() => setRegistrationModalVisible(true)}
						>
							Register
						</Button>
					</Stack>
				</>
			)}
		</Box>
	);
}
