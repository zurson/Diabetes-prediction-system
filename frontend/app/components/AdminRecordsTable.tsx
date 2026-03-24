import {
	Alert,
	CircularProgress,
	Collapse,
	Container,
	IconButton,
	Table,
	TableBody,
	TableCell,
	TableContainer,
	TableHead,
	TablePagination,
	TableRow,
	Typography
} from '@mui/material';
import { KeyboardArrowDown, KeyboardArrowUp } from '@mui/icons-material';
import { useState } from 'react';
import { useAdminRecordsQuery } from '~/api/queries/admin/useAdminRecords.query';
import { convertArrayToDate } from '~/types/utils';

export default function AdminRecordsTable() {
	const [page, setPage] = useState(0);
	const [openRow, setOpenRow] = useState<number | null>(null);

	const { data, isLoading, isError, isSuccess } = useAdminRecordsQuery(
		page,
		10
	);

	return (
		<Container
			sx={{ border: '1px solid lightgray', padding: 2, borderRadius: 4 }}
		>
			<Typography variant="h6">Admin – User Records</Typography>

			{isLoading && <CircularProgress sx={{ marginTop: 2 }} />}
			{isError && (
				<Alert sx={{ marginTop: 2 }} severity="error">
					Something went wrong while loading admin records.
				</Alert>
			)}

			{isSuccess && data && (
				<TableContainer>
					<Table>
						<TableHead>
							<TableRow>
								<TableCell />
								<TableCell>No.</TableCell>
								<TableCell>Email</TableCell>
								<TableCell>Probability</TableCell>
								<TableCell>Outcome</TableCell>
								<TableCell>Date</TableCell>
							</TableRow>
						</TableHead>

						<TableBody>
							{data.content.map((row, index) => {
								const realIndex = page * data.size + index;
								const isOpen = openRow === realIndex;

								return (
									<>
										<TableRow key={realIndex}>
											<TableCell>
												<IconButton
													size="small"
													onClick={() => setOpenRow(isOpen ? null : realIndex)}
												>
													{isOpen ? <KeyboardArrowUp /> : <KeyboardArrowDown />}
												</IconButton>
											</TableCell>

											<TableCell>{realIndex + 1}.</TableCell>
											<TableCell>{row.email}</TableCell>
											<TableCell>{(row.probability * 100).toFixed(2) + '%'}</TableCell>
											<TableCell>{row.outcome}</TableCell>
											<TableCell>
												{(() => {
													const date = convertArrayToDate(
														row.time.slice(0, 6) as [
															number,
															number,
															number,
															number,
															number,
															number
														]
													);
													const day = date
														.toISOString()
														.split('T')[0]
														.replaceAll('-', '.');
													const hours = String(date.getHours()).padStart(
														2,
														'0'
													);
													const minutes = String(date.getMinutes()).padStart(
														2,
														'0'
													);
													return `${day} ${hours}:${minutes}`;
												})()}
											</TableCell>
										</TableRow>

										<TableRow>
											<TableCell colSpan={6} sx={{ p: 0 }}>
												<Collapse in={isOpen} timeout="auto" unmountOnExit>
													<Container sx={{ padding: 2 }}>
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
																	<TableCell>{row.bloodPressure}</TableCell>
																</TableRow>
																<TableRow>
																	<TableCell>Skin Thickness</TableCell>
																	<TableCell>{row.skinThickness}</TableCell>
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
																	<TableCell>
																		Diabetes Pedigree Function
																	</TableCell>
																	<TableCell>
																		{row.diabetesPedigreeFunction}
																	</TableCell>
																</TableRow>
																<TableRow>
																	<TableCell>Age</TableCell>
																	<TableCell>{row.age}</TableCell>
																</TableRow>
																<TableRow>
																	<TableCell>Outcome</TableCell>
																	<TableCell>{row.outcome}</TableCell>
																</TableRow>
																<TableRow>
																	<TableCell>Probability</TableCell>
																	<TableCell>{(row.probability * 100).toFixed(2)}%</TableCell>
																</TableRow>
															</TableBody>
														</Table>
													</Container>
												</Collapse>
											</TableCell>
										</TableRow>
									</>
								);
							})}
						</TableBody>
					</Table>
				</TableContainer>
			)}

			{isSuccess && data && (
				<TablePagination
					component="div"
					count={data.totalElements}
					page={page}
					onPageChange={(_, p) => setPage(p)}
					rowsPerPage={data.size}
					rowsPerPageOptions={[data.size]}
				/>
			)}
		</Container>
	);
}
