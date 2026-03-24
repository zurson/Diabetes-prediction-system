import {
	Alert,
	Box,
	Button,
	CircularProgress,
	Collapse,
	Container,
	IconButton,
	Stack,
	Table,
	TableBody,
	TableCell,
	TableContainer,
	TableHead,
	TablePagination,
	TableRow,
	Typography
} from '@mui/material';
import { Fragment, useState } from 'react';
import { NavLink } from 'react-router';
import { useUserHistoryQuery } from '~/api/queries/user/userHistory.query';
import { convertArrayToDate } from '~/types/utils';
import { UserHistoryChart } from './UserHistoryChart';
import type { DiabetesPage } from '~/types/diabetesRecord';
import { KeyboardArrowDown, KeyboardArrowUp } from '@mui/icons-material';

export const UserHistoryTable = () => {
	const [page, setPage] = useState<number>(0);
	const [pageSize, setPageSize] = useState<number>(10);
	const [openRow, setOpenRow] = useState<number | null>(null);

	const searchParams = new URLSearchParams(window.location.search);
	const email = searchParams.get('email') ?? undefined;

	const { data, isLoading, isError, isSuccess } = useUserHistoryQuery({
		page,
		pageSize,
		email
	});

	const handleChangePage = (event: unknown, newPage: number) => {
		setPage(newPage);
	};

	const handleChangeRowsPerPage = (
		event: React.ChangeEvent<HTMLInputElement>
	) => {
		setPageSize(parseInt(event.target.value, 10));
		setPage(0);
	};

	return (
		<Container
			sx={{ border: '1px solid lightgray', padding: 2, borderRadius: 4 }}
		>
			<Stack direction="row" justifyContent="space-between">
				<Typography variant="h6">History</Typography>
				<Button variant="contained">
					<NavLink
						style={{ textDecoration: 'none', color: 'white' }}
						to="/form"
					>
						Retake test
					</NavLink>
				</Button>
			</Stack>

			{isSuccess &&
			(!(data as DiabetesPage).content ||
				(data as DiabetesPage).content.length === 0) ? (
				<Alert sx={{ marginTop: 2 }} severity="info">
					Nothing to show here.
				</Alert>
			) : (
				<div>
					<UserHistoryChart />

					{isLoading && <CircularProgress sx={{ marginTop: 2 }} />}
					{isError && (
						<Alert sx={{ marginTop: 2 }} severity="error">
							Something went wrong.
						</Alert>
					)}
					{isSuccess && (
						<TableContainer>
							<Table>
								<TableHead>
									<TableRow>
										<TableCell />
										<TableCell>No.</TableCell>
                                        <TableCell>Outcome</TableCell>
										<TableCell>Result</TableCell>
										<TableCell>Date</TableCell>
									</TableRow>
								</TableHead>
								<TableBody>
									{(data as DiabetesPage).content &&
										(data as DiabetesPage).content.map((row, index) => {
											const realIndex =
												page * (data as DiabetesPage).size + index;
											const isOpen = openRow === realIndex;

											return (
												<Fragment key={index}>
													<TableRow>
														<TableCell>
															<IconButton
																aria-label="expand row"
																size="small"
																onClick={() =>
																	setOpenRow(isOpen ? null : realIndex)
																}
															>
																{isOpen ? (
																	<KeyboardArrowUp />
																) : (
																	<KeyboardArrowDown />
																)}
															</IconButton>
														</TableCell>
														<TableCell>{index + 1}.</TableCell>
                                                        <TableCell>{row.outcome === 0 ? "Healthy" : "Sick"}</TableCell>
														<TableCell>
															{row.probability
																? (row.probability * 100).toFixed(2) + '%'
																: 'Unknown'}
														</TableCell>
														<TableCell>
															{row.time
																? convertArrayToDate(row.time)
																		.toISOString()
																		.split('T')[0]
																		.replaceAll('-', '.')
																: 'Unknown'}
														</TableCell>
													</TableRow>

													<TableRow>
														<TableCell colSpan={6} sx={{ p: 0 }}>
															<Collapse
																in={isOpen}
																timeout="auto"
																unmountOnExit
															>
																<Box sx={{ margin: 1 }}>
																	<Typography variant="subtitle1" gutterBottom>
																		Details
																	</Typography>
																	<Table size="small">
																		<TableBody>
																			<TableRow>
																				<TableCell>Pregnancies</TableCell>
																				<TableCell>{row.pregnancies}</TableCell>
																			</TableRow>
																			<TableRow>
																				<TableCell>Glucose</TableCell>
																				<TableCell>{row.glucose}</TableCell>
																			</TableRow>
																			<TableRow>
																				<TableCell>Blood Pressure</TableCell>
																				<TableCell>
																					{row.bloodPressure}
																				</TableCell>
																			</TableRow>
																			<TableRow>
																				<TableCell>Skin Thickness</TableCell>
																				<TableCell>
																					{row.skinThickness}
																				</TableCell>
																			</TableRow>
																			<TableRow>
																				<TableCell>Insulin</TableCell>
																				<TableCell>{row.insulin}</TableCell>
																			</TableRow>
																			<TableRow>
																				<TableCell>BMI</TableCell>
																				<TableCell>{row.bmi}</TableCell>
																			</TableRow>
																			<TableRow>
																				<TableCell>Age</TableCell>
																				<TableCell>{row.age}</TableCell>
																			</TableRow>
																		</TableBody>
																	</Table>
																</Box>
															</Collapse>
														</TableCell>
													</TableRow>
												</Fragment>
											);
										})}
								</TableBody>
							</Table>
						</TableContainer>
					)}
					<TablePagination
						rowsPerPageOptions={[10, 25, 50]}
						component="div"
						count={(data as DiabetesPage)?.totalElements ?? 0}
						rowsPerPage={pageSize}
						page={page}
						onRowsPerPageChange={handleChangeRowsPerPage}
						onPageChange={handleChangePage}
					/>
				</div>
			)}
		</Container>
	);
};
