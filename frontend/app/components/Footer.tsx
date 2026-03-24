import { Box, Typography, Link } from '@mui/material';

export default function Footer() {
	return (
		<Box
			component="footer"
			sx={{
				py: 3,
				px: 2,
				mt: 'auto',
				backgroundColor: (theme) =>
					theme.palette.mode === 'light'
						? theme.palette.grey[200]
						: theme.palette.grey[800]
			}}
		>
			<Box display="flex" justifyContent="center" gap={3}>
				<Link href="/" color="inherit" underline="hover">
					Home
				</Link>
				<Link href="/about" color="inherit" underline="hover">
					About
				</Link>
				<Link href="/contact" color="inherit" underline="hover">
					Contact
				</Link>
			</Box>

			<Typography
				variant="body2"
				color="text.secondary"
				textAlign="center"
				mt={1}
			>
				© {new Date().getFullYear()} YourSiteName
			</Typography>
		</Box>
	);
}
