"use client";

import SearchOutlinedIcon from "@mui/icons-material/SearchOutlined";
import {
  Box,
  Button,
  Card,
  CardContent,
  InputAdornment,
  Stack,
  TablePagination,
  TextField,
  Typography,
} from "@mui/material";
import { ChangeEvent, FormEvent, useCallback, useEffect, useMemo, useState } from "react";

import { ErrorView, LoadingView } from "@/components/status-view";
import { UserTable } from "@/components/user-table";
import { useUsersStore } from "@/store/users-store";

export default function UsersPage() {
  const users = useUsersStore((state) => state.users);
  const total = useUsersStore((state) => state.total);
  const loading = useUsersStore((state) => state.loading);
  const error = useUsersStore((state) => state.error);
  const loadUsers = useUsersStore((state) => state.loadUsers);

  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [searchValue, setSearchValue] = useState("");
  const [query, setQuery] = useState("");

  const skip = useMemo(() => page * rowsPerPage, [page, rowsPerPage]);

  useEffect(() => {
    void loadUsers({ limit: rowsPerPage, skip, query });
  }, [loadUsers, query, rowsPerPage, skip]);

  const handleSearch = useCallback(
    (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      setPage(0);
      setQuery(searchValue.trim());
    },
    [searchValue],
  );

  const handlePageChange = useCallback((_: unknown, nextPage: number) => {
    setPage(nextPage);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const handleRowsPerPageChange = useCallback((event: ChangeEvent<HTMLInputElement>) => {
    setRowsPerPage(Number(event.target.value));
    setPage(0);
  }, []);

  return (
    <Stack spacing={3}>
      <Box>
        <Typography variant="h4" fontWeight={900}>
          Users
        </Typography>
        <Typography color="text.secondary" sx={{ mt: 1 }}>
          {total.toLocaleString()} records from DummyJSON
        </Typography>
      </Box>

      <Card>
        <CardContent>
          <Stack
            component="form"
            onSubmit={handleSearch}
            direction={{ xs: "column", sm: "row" }}
            spacing={2}
          >
            <TextField
              value={searchValue}
              onChange={(event) => setSearchValue(event.target.value)}
              placeholder="Search users"
              fullWidth
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchOutlinedIcon />
                  </InputAdornment>
                ),
              }}
            />
            <Button type="submit" variant="contained" sx={{ minWidth: 120 }}>
              Search
            </Button>
          </Stack>
        </CardContent>
      </Card>

      {error ? <ErrorView message={error} /> : null}
      
      {loading && users.length === 0 ? (
        <LoadingView label="Loading users" />
      ) : (
        <Box 
          sx={{ 
            opacity: loading ? 0.5 : 1, 
            transition: "opacity 0.2s",
            pointerEvents: loading ? "none" : "auto" 
          }}
        >
          <UserTable users={users} />
        </Box>
      )}

      <TablePagination
        component="div"
        count={total}
        page={page}
        onPageChange={handlePageChange}
        rowsPerPage={rowsPerPage}
        onRowsPerPageChange={handleRowsPerPageChange}
        rowsPerPageOptions={[5, 10, 20]}
      />
    </Stack>
  );
}
