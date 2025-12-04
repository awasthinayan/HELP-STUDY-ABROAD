import React, { useState, useEffect } from "react";
import { Box, TextField, Button, Paper, Typography, Alert } from "@mui/material";
import { signIn, useSession } from "next-auth/react";
import { useRouter } from "next/router";

export default function LoginPage() {
  const [username, setUsername] = useState("kminchelle");
  const [password, setPassword] = useState("0lelplR");
  const [error, setError] = useState("");
  const { data: session } = useSession();
  const router = useRouter();

  // Redirect if already logged in
  useEffect(() => {
    if (session) {
      router.push("/users");
    }
  }, [session, router]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    const res = await signIn("credentials", { redirect: false, username, password });
    if (res?.error) {
      setError("Login failed. Check credentials.");
    } else {
      router.push("/users");
    }
  };

  return (
    <Box display="flex" justifyContent="center" alignItems="center" height="70vh">
      <Paper sx={{ p: 4, width: 420 }}>
        <Typography variant="h5" mb={2}>
          Admin Login
        </Typography>

        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}

        <form onSubmit={handleSubmit}>
          <TextField
            label="Username"
            fullWidth
            margin="normal"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            inputProps={{ fdprocessedid: undefined }} // removes the warning
          />
          <TextField
            label="Password"
            type="password"
            fullWidth
            margin="normal"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            inputProps={{ fdprocessedid: undefined }} // removes the warning
          />
          <Button type="submit" variant="contained" fullWidth sx={{ mt: 2 }}>
            Login
          </Button>
        </form>

        <Typography variant="body2" mt={2}>
          Hint: use DummyJSON sample credentials.
        </Typography>
      </Paper>
    </Box>
  );
}
