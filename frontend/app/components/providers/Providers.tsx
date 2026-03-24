import type { ReactNode } from 'react';
import QueryProvider from './queryProvider';
import { AuthWrapper } from './AuthWrapper';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';

export const Providers = ({ children }: { children: ReactNode }) => {
	return (
		<QueryProvider>
			<LocalizationProvider dateAdapter={AdapterDayjs}>
				<AuthWrapper>{children}</AuthWrapper>
			</LocalizationProvider>
		</QueryProvider>
	);
};
