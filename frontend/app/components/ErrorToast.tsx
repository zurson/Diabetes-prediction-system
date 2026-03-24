import { Snackbar, Alert, Button } from '@mui/material';

interface Props {
	message: string;
	isOpen: boolean;
	handleClose: () => void;
}

export const ErrorToast = ({ message, isOpen, handleClose }: Props) => {
	return (
		<Snackbar
			open={isOpen}
			autoHideDuration={4000}
			onClose={handleClose}
			anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
		>
			<Alert onClose={handleClose} severity="error" sx={{ width: '100%' }}>
				{message}
			</Alert>
		</Snackbar>
	);
};
