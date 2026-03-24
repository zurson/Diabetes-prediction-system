import {
	Alert,
	Button,
	CircularProgress,
	Container,
	Stack,
	Table,
	TableBody,
	TableCell,
	TableContainer,
	TableHead,
	TablePagination,
	TableRow,
	TextField,
	Typography
} from "@mui/material";
import { useState, useEffect } from "react";
import { NavLink } from "react-router";
import { useAdminUsersQuery } from "~/api/queries/admin/useAdminUsersQuery.query";
import { useAdminSearchUsersQuery } from "~/api/queries/admin/useAdminSearchUsersQuery.query";

export default function AdminUsersTable() {
	const [page, setPage] = useState(0);
	const [size, setSize] = useState(10);
	const [search, setSearch] = useState("");

	// normal users list
	const usersQuery = useAdminUsersQuery(page, size);

	// search users list
	const searchQuery = useAdminSearchUsersQuery(search, page, size);

	// auto-trigger search when typing
	useEffect(() => {
		if (search.trim().length > 0) {
			searchQuery.refetch();
		}
	}, [search]);

	const isSearching = search.trim().length > 0;
	const data = isSearching ? searchQuery.data : usersQuery.data;
	const isLoading = isSearching ? searchQuery.isLoading : usersQuery.isLoading;
	const isError = isSearching ? searchQuery.isError : usersQuery.isError;

	return (
		<Container sx={{ border: "1px solid lightgray", padding: 2, borderRadius: 4 }}>
			<Stack direction="row" justifyContent="space-between" alignItems="center">
				<Typography variant="h6">Users</Typography>

				<TextField
					label="Find user"
					variant="outlined"
					size="small"
					value={search}
					onChange={(e) => setSearch(e.target.value)}
				/>
			</Stack>

			{isLoading && <CircularProgress sx={{ mt: 2 }} />}

			{isError && (
				<Alert severity="error" sx={{ mt: 2 }}>
					Something went wrong.
				</Alert>
			)}

			{data && (
				<TableContainer sx={{ mt: 2 }}>
					<Table>
						<TableHead>
							<TableRow>
								<TableCell>#</TableCell>
								<TableCell>First Name</TableCell>
								<TableCell>Last Name</TableCell>
								<TableCell>Email</TableCell>
								<TableCell>Role</TableCell>
								<TableCell align="right">Actions</TableCell>
							</TableRow>
						</TableHead>

						<TableBody>
							{data.content === undefined ? (
								<TableRow>
									<TableCell colSpan={6} align="center">
										<Alert severity="info">
											No users found
										</Alert>
									</TableCell>
								</TableRow>
							) : (
								data.content.map((user, index) => (
									<TableRow key={user.email}>
										<TableCell>{page * size + index + 1}</TableCell>
										<TableCell>{user.firstName}</TableCell>
										<TableCell>{user.lastName}</TableCell>
										<TableCell>{user.email}</TableCell>
										<TableCell>{user.role}</TableCell>
										<TableCell align="right">
											<Button variant="contained" size="small">
												<NavLink
													to={`/history?email=${encodeURIComponent(user.email)}`}
													style={{ color: "white", textDecoration: "none" }}
												>
													History
												</NavLink>
											</Button>
										</TableCell>
									</TableRow>
								))
							)}
						</TableBody>

					</Table>
				</TableContainer>
			)}

			<TablePagination
				component="div"
				count={data?.totalElements ?? 0}
				page={page}
				rowsPerPage={size}
				rowsPerPageOptions={[10, 25, 50]}
				onPageChange={(_, newPage) => setPage(newPage)}
				onRowsPerPageChange={(e) => {
					setSize(parseInt(e.target.value));
					setPage(0);
				}}
			/>
		</Container>
	);
}
