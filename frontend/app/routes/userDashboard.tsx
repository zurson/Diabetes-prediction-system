import { Stack } from '@mui/material';
import { UserHistoryTable } from '~/components/UserHistoryTable';
import { UserProfileSection } from '~/components/UserProfileSection';
import { UserSpyProfileSection } from '~/components/UserSpyProfileSection';
import {useAuthStore} from "~/store/authStore";

export default function UserDashboard() {
    const searchParams = new URLSearchParams(window.location.search);
    const email = searchParams.get('email');

    const user  = useAuthStore();
    const isAdmin = user?.user.roles?.includes('ADMIN');

    const isSpyMode = Boolean(email);

    return (
        <Stack sx={{ marginTop: 2 }} gap={2}>
            {isSpyMode && isAdmin ? <UserSpyProfileSection /> : <UserProfileSection />}

            <UserHistoryTable />
        </Stack>
    );
}
