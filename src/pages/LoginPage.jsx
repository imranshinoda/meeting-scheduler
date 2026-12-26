/*
------------------------------------------------------------

Login Page

Purpose
-------
Allows user to authenticate using
Spring Boot Login API.

Concepts

✔ useState

✔ Event Handling

✔ API Calls

✔ Navigation

✔ Material UI

------------------------------------------------------------
*/

import { useState } from "react";

import { useNavigate } from "react-router-dom";

import {
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
  Alert,
  CircularProgress,
  Stack,
} from "@mui/material";

import { login } from "../services/authService";

import { useAuth } from "../hooks/useAuth";

import "../styles/login.css";

function LoginPage() {
  const navigate = useNavigate();

  const auth = useAuth();

  /*
   * State Variables
   */

  const [username, setUsername] = useState("");

  const [password, setPassword] = useState("");

  const [error, setError] = useState("");

  const [loading, setLoading] = useState(false);

  /*
   * Login Button
   */

  async function handleLogin() {
    if (!username.trim()) {
      setError("Username is required");

      return;
    }

    if (!password.trim()) {
      setError("Password is required");

      return;
    }

    try {
      setLoading(true);

      setError("");

      const response = await login(
        username,

        password,
      );

      auth.login(
        response.token,

        response.username,

        response.role,

        response.displayName,

        response.email,
      );

      if (response.role === "ADMIN") {
        navigate("/dashboard");
      } else {
        navigate("/dashboard");
      }
    } catch (err) {
      setError("Invalid Username or Password");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="login-container">
      <Card className="login-card">
        <CardContent>
          <Typography
            variant="h4"

            className="login-title"
          >
            Meeting Room Booking System
          </Typography>

          <Typography className="login-subtitle">
            Login using LDAP Credentials
          </Typography>

          {error && (
            <Alert
              severity="error"

              sx={{
                mt: 2,

                mb: 2,
              }}
            >
              {error}
            </Alert>
          )}

          <Stack
            spacing={3}

            sx={{
              mt: 3,
            }}
          >
            <TextField
              label="Username"

              value={username}

              onChange={(e) => setUsername(e.target.value)}
            />

            <TextField
              label="Password"

              type="password"

              value={password}

              onChange={(e) => setPassword(e.target.value)}
            />

            <Button
              variant="contained"

              color="success"

              size="large"

              onClick={handleLogin}

              disabled={loading}
            >
              {loading ? (
                <CircularProgress
                  size={24}

                  color="inherit"
                />
              ) : (
                "LOGIN"
              )}
            </Button>
          </Stack>
        </CardContent>
      </Card>
    </div>
  );
}

export default LoginPage;
