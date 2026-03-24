import {
	Box,
	Container,
	IconButton,
	MenuItem,
	AppBar as MuiAppBar,
	Toolbar,
	Typography,
	Menu,
	Avatar
} from '@mui/material';
import { RegistrationModal } from './RegistrationModal';
import { useState } from 'react';
import { LoginModal } from './LoginModal';
import { logOut, useAuthStore } from '~/store/authStore';
import { NavLink, useNavigate } from 'react-router';

export const AppBar = () => {
	const auth = useAuthStore();
	const navigate = useNavigate();

	const [anchorElUser, setAnchorElUser] = useState<null | HTMLElement>(null);
	const [registrationModalVisible, setRegistrationModalVisible] =
		useState<boolean>(false);
	const [loginModalVisible, setLoginModalVisible] = useState<boolean>(false);

	const onLogOutButtonClick = async () => {
		await logOut();
		navigate('/');
	};

	const openRegistrationModal = () => {
		setRegistrationModalVisible(true);
		setAnchorElUser(null);
	};
	const closeRegistrationModal = () => {
		setRegistrationModalVisible(false);
	};

	const openLoginModal = () => {
		setLoginModalVisible(true);
		setAnchorElUser(null);
	};
	const closeLoginModal = () => {
		setLoginModalVisible(false);
	};

	const handleOpenUserMenu = (event: React.MouseEvent<HTMLElement>) => {
		setAnchorElUser(event.currentTarget);
	};
	const handleCloseUserMenu = () => {
		setAnchorElUser(null);
	};

	return (
		<MuiAppBar position="static">
			{registrationModalVisible && (
				<RegistrationModal
					isOpen={registrationModalVisible}
					handleClose={closeRegistrationModal}
				/>
			)}

			{loginModalVisible && (
				<LoginModal isOpen={loginModalVisible} handleClose={closeLoginModal} />
			)}

			<Container maxWidth="xl">
				<Toolbar disableGutters sx={{ justifyContent: 'space-between' }}>
					<NavLink to="/" style={{ textDecoration: 'none', color: 'inherit' }}>
						<Typography
							variant="h6"
							noWrap
							component="span"
							sx={{
								mr: 2,
								display: { xs: 'none', md: 'flex' },
								fontFamily: 'monospace',
								fontWeight: 700,
								letterSpacing: '.3rem',
								color: 'inherit',
								textDecoration: 'none'
							}}
						>
							HOME
						</Typography>
					</NavLink>

					{auth?.user?.roles?.includes('ADMIN') && (
						<NavLink
							to="/admin"
							style={{
								textDecoration: 'none',
								color: 'inherit',
								marginLeft: '20px'
							}}
						>
							<Typography
								variant="h6"
								noWrap
								component="span"
								sx={{
									fontWeight: 200,
									color: 'inherit'
								}}
							>
								ADMIN PANEL
							</Typography>
						</NavLink>
					)}

					<Box sx={{ flexGrow: 0 }}>
						<IconButton onClick={handleOpenUserMenu} sx={{ p: 0 }}>
							<Avatar />
						</IconButton>

						<Menu
							sx={{ mt: '45px' }}
							id="menu-appbar"
							anchorEl={anchorElUser}
							anchorOrigin={{
								vertical: 'top',
								horizontal: 'right'
							}}
							keepMounted
							transformOrigin={{
								vertical: 'top',
								horizontal: 'right'
							}}
							open={Boolean(anchorElUser)}
							onClose={handleCloseUserMenu}
						>
							{auth ? (
								<div>
									<MenuItem>
										<NavLink
											style={{ textDecoration: 'none', color: 'black' }}
											onClick={handleCloseUserMenu}
											to="/history"
										>
											History
										</NavLink>
									</MenuItem>
									<MenuItem onClick={onLogOutButtonClick}>
										<Typography sx={{ textAlign: 'center' }}>
											Log out
										</Typography>
									</MenuItem>
								</div>
							) : (
								<div>
									<MenuItem onClick={openLoginModal}>
										<Typography sx={{ textAlign: 'center' }}>Log in</Typography>
									</MenuItem>
									<MenuItem onClick={openRegistrationModal}>
										<Typography sx={{ textAlign: 'center' }}>
											Register
										</Typography>
									</MenuItem>
								</div>
							)}
						</Menu>
					</Box>
				</Toolbar>
			</Container>
		</MuiAppBar>
	);
};
