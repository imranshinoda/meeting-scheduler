import { AppBar, Toolbar, Typography, Box } from "@mui/material";

import { useAuth } from "../hooks/useAuth";

import LogoutButton from "./LogoutButton";

function Header() {
  const auth = useAuth();

  return (
    <AppBar
      position="fixed"
      color="success"
      sx={{
        zIndex: (theme) => theme.zIndex.drawer + 1,
      }}
    >
      <Toolbar>
        <Typography
          variant="h5"
          sx={{
            flexGrow: 1,

            fontWeight: 600,
          }}
        >
          🏦 Meeting Room Booking System
        </Typography>

        {auth.isAuthenticated && (
          <Box
            sx={{
              display: "flex",

              alignItems: "center",

              gap: 3,
            }}
          >
            <Typography>
              Welcome
              <b> {auth.username}</b>
            </Typography>

            <LogoutButton />
          </Box>
        )}
      </Toolbar>
    </AppBar>
  );
}

export default Header;