import { useState } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";

import { Alert, Box, Button, Paper, TextField, Typography } from "@mui/material";

import { useAuth } from "../contexts/AuthContext";
import AppError from "../components/AppError";
import PageShell from "../components/PageShell";
import { useApiFeedback } from "../hooks/useApiFeedback";

function LoginPage() {
  const navigate = useNavigate();

  const { login } = useAuth();
  const { error, loading, runApi } = useApiFeedback();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    await runApi(async () => {
      const res = await api.post("/auth/login", form);

      login(res.data.token, res.data.user);

      navigate("/dashboard");
    }, { fallbackMessage: "Login failed" });
  };

  return (
    <PageShell title="Welcome back" eyebrow="Sign in" maxWidth="sm">
      <Paper sx={{ p: { xs: 2.5, sm: 4 } }}>
        <Typography color="text.secondary" sx={{ mb: 3 }}>
          Access your appointments, services, and shop schedule.
        </Typography>
        <AppError error={error} title="Unable to sign in" compact />
        <form onSubmit={handleSubmit}>
          <Box className="app-form">
            <TextField
              fullWidth
              label="Email"
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              required
            />

            <TextField
              fullWidth
              label="Password"
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              required
            />

            <Button fullWidth variant="contained" type="submit" disabled={loading}>
              {loading ? "Signing in..." : "Login"}
            </Button>
          </Box>
        </form>
        
      </Paper>
    </PageShell>
  );
}

export default LoginPage;
