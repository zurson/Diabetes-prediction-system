import { Alert, Box, Divider, Typography } from '@mui/material';
import type { Ref } from 'react';
import type { ModelResponse } from '~/types/modelResponse';

export const PredictionResult = ({ data }: { data: ModelResponse }) => {
	return (
		<Box sx={{ width: '50%', mt: 3 }}>
			<Divider />
			<Typography
				variant="h6"
				component="h2"
				sx={{ mt: 2, mb: 1, color: 'black' }}
			>
				Results
			</Typography>

			<Typography>
				According to our model there is a{' '}
				<strong
					style={{
						color: data.prediction === 0 ? 'rgb(30, 70, 32)' : 'rgb(95, 33, 32)'
					}}
				>
					{(data?.probability[1] * 100).toFixed(2)}%
				</strong>{' '}
				chance that you suffer from diabetes.
			</Typography>

			<Alert severity="warning" sx={{ mt: 1 }}>
				The purpose of this prediction is purely illustrative. Don't hesitate
				from consulting your doctor regardless of the outcome.
			</Alert>
		</Box>
	);
};
