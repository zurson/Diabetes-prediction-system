import { Container, Stack, Typography } from '@mui/material';

export const UserSpyProfileSection = () => {
    const searchParams = new URLSearchParams(window.location.search);
    const email = searchParams.get('email');

    if (!email) {
        return null;
    }

    return (
        <Container
            sx={{ border: '1px solid lightgray', padding: 2, borderRadius: 4 }}
        >
            <Typography variant="h6">Profile (preview)</Typography>

            <Stack direction="row" gap={1} marginTop={1}>
                <Typography>Email:</Typography>
                <Typography fontWeight={500}>{email}</Typography>
            </Stack>
        </Container>
    );
};
