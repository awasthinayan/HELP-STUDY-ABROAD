import React from "react";
import { AppBar, Toolbar, Typography, Container, Button } from "@mui/material";
import Link from "next/link";
import { useSession, signOut } from "next-auth/react";

export default function Layout({ children }) {
  const { data: session } = useSession();

  return (
    <>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            DummyJSON App
          </Typography>

          {/* Navigation Buttons */}
          <Button
            color="inherit"
            component={Link}
            href="/users"
          >
            Users
          </Button>

          <Button
            color="inherit"
            component={Link}
            href="/products"
          >
            Products
          </Button>

          {/* Login / Logout */}
          {session ? (
            <Button color="inherit" onClick={() => signOut({ callbackUrl: "/" })}>
              Logout
            </Button>
          ) : (
            <Button
              color="inherit"
              component={Link}
              href="/"
            >
              Login
            </Button>
          )}
        </Toolbar>
      </AppBar>

      {/* Page content */}
      <Container sx={{ mt: 3 }}>
        {children}
      </Container>
    </>
  );
}
