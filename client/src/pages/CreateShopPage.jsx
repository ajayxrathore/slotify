import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { Alert, Box, Button, Paper, TextField, Typography } from "@mui/material";

import api from "../api/axios";
import { useAuth } from "../contexts/AuthContext";
import AppError from "../components/AppError";
import PageShell from "../components/PageShell";
import { useApiFeedback } from "../hooks/useApiFeedback";
import { getAuthHeaders } from "../utils/errors";

function CreateShopPage() {
  const navigate = useNavigate();
  const { token } = useAuth();
  const { error, success, loading, runApi } = useApiFeedback();

  const [form, setForm] = useState({
    name: "",
    description: "",
    category: "",
    address: "",
    city: "",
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
        await api.post("/shops", form, getAuthHeaders(token));
        navigate("/shops");
      },
      {
        successMessage: "Shop created.",
        fallbackMessage: "Failed to create shop.",
      }
    );
  };

  return (
    <PageShell title="Create shop" eyebrow="Owner setup" maxWidth="md">
      <Paper sx={{ p: { xs: 2.5, sm: 4 } }}>
        <Typography color="text.secondary" sx={{ mb: 3 }}>
          Add the details customers need before they book an appointment.
        </Typography>
        <AppError error={error} title="Shop could not be saved" compact />
        {success && <Alert severity="success" sx={{ mb: 2 }}>{success}</Alert>}

        <form onSubmit={handleSubmit}>
          <Box className="app-form">
            <TextField fullWidth label="Shop Name" name="name" value={form.name} onChange={handleChange} required />
            <TextField fullWidth label="Description" name="description" multiline rows={4} value={form.description} onChange={handleChange} required />
            <TextField fullWidth label="Category" name="category" value={form.category} onChange={handleChange} required />
            <TextField fullWidth label="Address" name="address" value={form.address} onChange={handleChange} required />
            <TextField fullWidth label="City" name="city" value={form.city} onChange={handleChange} required />

            <Button variant="contained" type="submit" disabled={loading}>
              {loading ? "Creating..." : "Create Shop"}
            </Button>
          </Box>
        </form>
      </Paper>
    </PageShell>
  );
}

export default CreateShopPage;
