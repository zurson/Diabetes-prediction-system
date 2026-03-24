import { Alert, Box, Button, Divider, Stack, Typography } from '@mui/material';
import { useRef, useState } from 'react';
import { usePredictMutation } from '~/api/queries/predict.mutation';
import NumberField from '~/components/NumberField';
import { PredictionResult } from '~/components/PredictionResult';
import type { DiabetesForm } from '~/types/diabetesForm';

const defaultFormValues = {
	pregnancies: null,
	glucose: null,
	bloodPressure: null,
	skinThickness: null,
	insulin: null,
	bmi: null,
	diabetesPedigreeFunction: 0.5,
	age: null
};

type Errors = { [K in keyof DiabetesForm]: boolean };

const defaultErrors: Errors = {
	pregnancies: false,
	glucose: false,
	bloodPressure: false,
	skinThickness: false,
	insulin: false,
	bmi: false,
	diabetesPedigreeFunction: false,
	age: false
};

const format = {
	minimumFractionDigits: 0,
	maximumFractionDigits: 0
};

export default function Form() {
	const [form, setForm] = useState<{
		[K in keyof DiabetesForm]: DiabetesForm[K] | null;
	}>(defaultFormValues);
	const [errors, setErrors] = useState<Errors>(defaultErrors);

	const fields = [
		{ name: 'pregnancies', label: 'Number of pregnancies', max: 100, format },
		{ name: 'glucose', label: 'Glucose', max: 200, format },
		{ name: 'bloodPressure', label: 'Blood pressure', max: 150, format },
		{ name: 'skinThickness', label: 'Skin thickness', max: 100, format },
		{ name: 'insulin', label: 'Insulin', max: 900, format },
		{ name: 'bmi', label: 'BMI', max: 200, format: undefined },
		{ name: 'age', label: 'Age', max: 150, format }
	] as const;

	const { mutate, data, reset, isPending, isError } = usePredictMutation();
	const [isSuccess, setIsSuccess] = useState(false);

	const handleChange = (field: keyof DiabetesForm, value: number | null) => {
		setForm({ ...form, [field]: value });
	};

	const clearForm = () => {
		setForm(defaultFormValues);
		reset();
		setIsSuccess(false);
	};

	const validate = (): Errors => {
		const newErrors: Errors = { ...defaultErrors };

		(Object.keys(form) as (keyof DiabetesForm)[]).forEach((key) => {
			newErrors[key] = form[key] === null;
		});

		return newErrors;
	};

	const handleSubmit = () => {
		const validationErrors: Errors = validate();
		setErrors(validationErrors);
		const isValid = Object.values(validationErrors).every((e) => !e);
		if (!isValid) return;

		mutate(form as DiabetesForm, {
			onSuccess: () => setIsSuccess(true)
		});
	};

	return (
		<Box
			sx={{
				width: '100%',
				display: 'flex',
				justifyContent: 'center',
				marginY: 2
			}}
		>
			<Stack width="100%" justifyContent="center" alignItems="center">
				<Box
					component="form"
					method="post"
					sx={{
						width: '50%'
					}}
				>
					<Typography
						variant="h6"
						component="h2"
						sx={{ mb: 2, color: 'black' }}
					>
						Diabetes prediction form
					</Typography>

					<Stack spacing={2}>
						{isError && (
							<Alert severity="error">
								Something went wrong. Please try again later.
							</Alert>
						)}

						{fields.map((f) => (
							<NumberField
								key={f.name}
								label={f.label}
								name={f.name}
								value={form[f.name]}
								min={0}
								max={f.max}
								onValueChange={(newValue: number | null) =>
									handleChange(f.name, newValue)
								}
								format={f.format}
								required
								error={errors[f.name]}
								disabled={isPending || isSuccess}
							/>
						))}
					</Stack>

					<Divider sx={{ my: 3 }} />

					<Box
						sx={{
							width: '100%',
							display: 'flex',
							justifyContent: 'space-between'
						}}
					>
						<Button
							variant="outlined"
							color="primary"
							onClick={() => clearForm()}
						>
							Clear
						</Button>
						<Button
							variant="contained"
							color="primary"
							onClick={() => handleSubmit()}
							loading={isPending}
							disabled={isPending || isSuccess}
						>
							Submit
						</Button>
					</Box>
				</Box>

				{isSuccess && data && <PredictionResult data={data} />}
			</Stack>
		</Box>
	);
}
