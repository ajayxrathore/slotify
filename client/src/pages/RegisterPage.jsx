import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  Box,
  Button,
  MenuItem,
  Paper,
  TextField,
  Typography,
} from "@mui/material";

import api from "../api/axios";
import AppError from "../components/AppError";
import PageShell from "../components/PageShell";
import { useApiFeedback } from "../hooks/useApiFeedback";

function RegisterPage() {
  const navigate = useNavigate();
  const { error, loading, runApi } = useApiFeedback();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "CUSTOMER",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    await runApi(
      async () => {
        await api.post("/auth/register", form);
        navigate("/login");
      },
      { fallbackMessage: "Registration failed" }
    );
  };

  return (
    <PageShell title="Create your account" eyebrow="Get started" maxWidth="sm">
      <Paper sx={{ p: { xs: 2.5, sm: 4 } }}>
        <Typography color="text.secondary" sx={{ mb: 3 }}>
          Choose customer access for booking or owner access for managing services.
        </Typography>
        <AppError error={error} title="Unable to register" compact />

        <form onSubmit={handleSubmit}>
          <Box className="app-form">
            <TextField
              fullWidth
              label="Name"
              name="name"
              value={form.name}
              onChange={handleChange}
              required
            />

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

            <TextField
              select
              fullWidth
              label="Role"
              name="role"
              value={form.role}
              onChange={handleChange}
            >
              <MenuItem value="CUSTOMER">Customer</MenuItem>
              <MenuItem value="OWNER">Shop Owner</MenuItem>
            </TextField>

            <Button fullWidth variant="contained" type="submit" disabled={loading}>
              {loading ? "Creating account..." : "Register"}
            </Button>
          </Box>
        </form>

        <Typography color="text.secondary" sx={{ mt: 3 }}>
          Already have an account?{" "}
          <Button component={Link} to="/login" size="small">
            Login
          </Button>
        </Typography>
      </Paper>
    </PageShell>
  );
}

export default RegisterPage;
