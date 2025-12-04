import React, { useEffect, useState } from "react";
import Layout from "../../components/Layout";
import { useRouter } from "next/router";
import API from "../../lib/api";
import { Paper, Typography, Box, Button, CircularProgress } from "@mui/material";
import Link from "next/link";

export default function UserDetail() {
  const router = useRouter();
  const { id } = router.query;
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    API.get(`/users/${id}`).then(res => {
      setUser(res.data);
      setLoading(false);
    }).catch(err => {
      console.error(err);
      setLoading(false);
    });
  }, [id]);

  return (
    <Layout>
      <Paper sx={{ p:2 }}>
        <Box mb={2}>
          <Link href="/users"><a><Button variant="outlined">Back to Users</Button></a></Link>
        </Box>
        {loading ? <CircularProgress /> : user ? (
          <>
            <Typography variant="h5">{user.firstName} {user.lastName}</Typography>
            <Typography>Email: {user.email}</Typography>
            <Typography>Phone: {user.phone}</Typography>
            <Typography>Gender: {user.gender}</Typography>
            <Typography>Company: {user.company?.name}</Typography>
            <Typography mt={2}>Address: {user.address?.address}, {user.address?.city}, {user.address?.postalCode}</Typography>
          </>
        ) : <Typography>No user data</Typography>}
      </Paper>
    </Layout>
  );
}
