import React, { useEffect, useState, useCallback } from "react";
import Layout from "../../components/Layout";
import { useUserStore } from "../../stores/useStore";
import { Box, TextField, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, TablePagination, CircularProgress, Button } from "@mui/material";
import Link from "next/link";

export default function UsersPage() {
  const { users, total, page, limit, loading, fetchUsers } = useUserStore();
  const [query, setQuery] = useState("");
  const [localPage, setLocalPage] = useState(page);

  useEffect(() => {
    fetchUsers({ limit, skip: localPage * limit });
  }, [fetchUsers, localPage, limit]);

  const handleSearch = useCallback((e) => {
    e.preventDefault();
    setLocalPage(0);
    fetchUsers({ limit, skip: 0, q: query });
  }, [fetchUsers, limit, query]);

  const handleChangePage = (e, newPage) => {
    setLocalPage(newPage);
    fetchUsers({ limit, skip: newPage * limit, q: query });
  };

  return (
    <Layout>
      <Paper sx={{ p:2 }}>
        <Box display="flex" gap={2} mb={2}>
          <form onSubmit={handleSearch} style={{ flex: 1 }}>
            <TextField value={query} onChange={(e)=>setQuery(e.target.value)} fullWidth placeholder="Search users by name or email" />
          </form>
          <Button variant="contained" onClick={()=>{ setQuery(''); setLocalPage(0); fetchUsers({ limit, skip:0 }); }}>Reset</Button>
        </Box>

        {loading ? <Box display="flex" justifyContent="center" p={4}><CircularProgress /></Box> : (
          <>
            <TableContainer component={Paper}>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>Name</TableCell>
                    <TableCell>Email</TableCell>
                    <TableCell>Gender</TableCell>
                    <TableCell>Phone</TableCell>
                    <TableCell>Company</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {users && users.map(u => (
                    <TableRow key={u.id}>
                      <TableCell
                        component={Link}
                        href={`/users/${u.id}`}
                        sx={{ cursor: "pointer", color: "primary.main", textDecoration: "none" }}
                      >
                        {u.firstName} {u.lastName}
                      </TableCell>
                      <TableCell>{u.email}</TableCell>
                      <TableCell>{u.gender}</TableCell>
                      <TableCell>{u.phone}</TableCell>
                      <TableCell>{u.company?.name || '-'}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
            <TablePagination
              component="div"
              count={total || 0}
              page={localPage}
              onPageChange={handleChangePage}
              rowsPerPage={limit}
              rowsPerPageOptions={[limit]}
            />
          </>
        )}
      </Paper>
    </Layout>
  );
}
