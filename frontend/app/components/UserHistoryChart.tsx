import { KeyboardArrowDown, KeyboardArrowUp } from '@mui/icons-material';
import {
	Alert,
	Button,
	Checkbox,
	CircularProgress,
	Container,
	Divider,
	FormControlLabel,
	Menu,
	MenuItem,
	Stack
} from '@mui/material';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { LineChart } from '@mui/x-charts/LineChart';
import { useState } from 'react';
import { useUserHistoryQuery } from '~/api/queries/user/userHistory.query';
import {
	modelParameters,
	paramToKey,
	type ModelParameter
} from '~/types/diabetesForm.d';
import type { DiabetesRecord } from '~/types/diabetesRecord';
import { convertArrayToDate } from '~/types/utils';
import type { Dayjs } from 'dayjs';

export const UserHistoryChart = () => {
	const { data, isLoading, isError, isSuccess } = useUserHistoryQuery(null);
	let filteredData: DiabetesRecord[] = (data as DiabetesRecord[]) ?? [];

	const [startDate, setStartDate] = useState<Dayjs | null>(null);
	const [endDate, setEndDate] = useState<Dayjs | null>(null);

	const [selectedParams, setSelectedParams] = useState<ModelParameter[]>([]);
	const [paramsMenuAnchor, setParamsMenuAnchor] = useState<null | HTMLElement>(
		null
	);
	const paramsMenuOpen = Boolean(paramsMenuAnchor);
	const handleClick = (event: React.MouseEvent<HTMLElement>) => {
		setParamsMenuAnchor(event.currentTarget);
	};
	const handleClose = () => {
		setParamsMenuAnchor(null);
	};

	const toggleParam = (param: ModelParameter) => {
		if (selectedParams.includes(param))
			setSelectedParams(selectedParams.filter((item) => item !== param));
		else setSelectedParams([...selectedParams, param]);
	};

	const filterData = (startDate?: Date, endDate?: Date) => {
		filteredData = (data as DiabetesRecord[]).filter((record) => {
			if (!record.time) return;

			const date = convertArrayToDate(record.time);

			if ((startDate && date < startDate) || (endDate && date > endDate))
				return;

			return record;
		});
	};

	return (
		<Container
			sx={{
				border: '1px solid lightgray',
				marginTop: 2,
				padding: 2,
				borderRadius: 4
			}}
		>
			<Stack direction="row" gap={3} marginBottom={1}>
				<Button
					id="parameters-menu"
					variant="outlined"
					onClick={handleClick}
					endIcon={
						paramsMenuAnchor ? <KeyboardArrowUp /> : <KeyboardArrowDown />
					}
				>
					Parameters
				</Button>

				<Divider orientation="vertical" flexItem />

				<Stack direction="row" alignItems="center" gap={1}>
					<DatePicker
						label="Start date"
						value={startDate}
						onChange={(newValue) => setStartDate(newValue)}
						maxDate={endDate ?? undefined}
					/>
					-
					<DatePicker
						label="End date"
						value={endDate}
						onChange={(newValue) => setEndDate(newValue)}
						minDate={startDate ?? undefined}
					/>
				</Stack>

				<Button
					variant="outlined"
					onClick={() => {
						setStartDate(null);
						setEndDate(null);

						filterData(undefined, undefined);
					}}
				>
					Clear dates
				</Button>

				{isLoading && <CircularProgress />}
			</Stack>

			<Menu
				elevation={1}
				anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
				transformOrigin={{
					vertical: 'top',
					horizontal: 'right'
				}}
				id="parameters-menu"
				open={paramsMenuOpen}
				anchorEl={paramsMenuAnchor}
				onClose={handleClose}
			>
				{modelParameters.map((param) => (
					<MenuItem key={param}>
						<FormControlLabel
							sx={{ width: '100%' }}
							label={param}
							control={
								<Checkbox
									onChange={() => toggleParam(param)}
									checked={selectedParams.includes(param)}
								/>
							}
						/>
					</MenuItem>
				))}
			</Menu>

			{isError && (
				<Alert sx={{ marginTop: 2 }} severity="error">
					Something went wrong.
				</Alert>
			)}

			{isSuccess && (
				<LineChart
					xAxis={[
						{
							scaleType: 'time',
							label: 'Date',
							valueFormatter: (date: Date) => {
								return date.toISOString().split('T')[0].replaceAll('-', '.');
							},
							data: filteredData.map((record) => {
								if (record.time) return convertArrayToDate(record.time);
							}),
							min: startDate?.toDate(),
							max: endDate ? endDate.toDate() : new Date()
						}
					]}
					yAxis={[
						{ id: 'prediction', min: 0, max: 100, position: 'left' },
						...selectedParams.map((param) => ({
							id: param.toLocaleLowerCase().replaceAll(' ', '-'),
							position: 'right' as 'left' | 'right' | 'none'
						}))
					]}
					series={[
						{
							label: 'Prediction',
							yAxisId: 'prediction',
							data: filteredData.map(record =>
								record.probability != null
									? Number((record.probability * 100).toFixed(2))
									: null
							)
						},
						...selectedParams.map((param) => ({
							label: param,
							yAxisId: param.toLocaleLowerCase().replaceAll(' ', '-'),
							data: filteredData.map(
								(record) => record[paramToKey[param]] ?? null
							)
						}))
					]}
					height={480}
				/>
			)}
		</Container>
	);
};
