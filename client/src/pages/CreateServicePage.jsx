import { Alert, Box, Button, Paper, TextField, Typography } from "@mui/material";

import { useState } from "react";

import api from "../api/axios";

import { useAuth } from "../contexts/AuthContext";
import AppError from "../components/AppError";
import PageShell from "../components/PageShell";
import { useApiFeedback } from "../hooks/useApiFeedback";
import { getAuthHeaders } from "../utils/errors";

function CreateServicePage() {
  const { token } = useAuth();
  const { error, success, loading, runApi } = useApiFeedback();

  const [form, setForm] = useState({
    title: "",
    description: "",
    durationMinutes: "",
    price: "",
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
        await api.post("/services", form, getAuthHeaders(token));
        setForm({ title: "", description: "", durationMinutes: "", price: "" });
      },
      {
        successMessage: "Service created successfully.",
        fallbackMessage: "Could not create service.",
      }
    );
  };

  return (
    <PageShell title="Create service" eyebrow="Owner tools" maxWidth="sm">
      <Paper sx={{ p: { xs: 2.5, sm: 4 } }}>
        <Typography color="text.secondary" sx={{ mb: 3 }}>
          Define what customers can book, how long it takes, and what it costs.
        </Typography>
        <AppError error={error} title="Service could not be saved" compact />
        {success && <Alert severity="success" sx={{ mb: 2 }}>{success}</Alert>}

        <form onSubmit={handleSubmit}>
          <Box className="app-form">
            <TextField fullWidth label="Title" name="title" value={form.title} onChange={handleChange} required />
            <TextField fullWidth label="Description" name="description" value={form.description} onChange={handleChange} required />
            <TextField fullWidth label="Duration Minutes" name="durationMinutes" type="number" value={form.durationMinutes} onChange={handleChange} required />
            <TextField fullWidth label="Price" name="price" type="number" value={form.price} onChange={handleChange} required />

            <Button type="submit" variant="contained" disabled={loading}>
              {loading ? "Creating..." : "Create Service"}
            </Button>
          </Box>
        </form>
      </Paper>
    </PageShell>
  );
}

export default CreateServicePage;
