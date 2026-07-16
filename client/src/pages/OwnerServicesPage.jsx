import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
  Button,
  Card,
  CardContent,
  Chip,
  Grid,
  Stack,
  Typography,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import DeleteOutlinedIcon from "@mui/icons-material/DeleteOutlined";

import api from "../api/axios";
import AppError from "../components/AppError";
import EmptyState from "../components/EmptyState";
import PageShell from "../components/PageShell";
import { useAuth } from "../contexts/AuthContext";
import { useApiFeedback } from "../hooks/useApiFeedback";
import { getAuthHeaders } from "../utils/errors";

function OwnerServicesPage() {
  const { token } = useAuth();
  const [services, setServices] = useState([]);
  const { error, loading, runApi } = useApiFeedback();

  const fetchServices = async () => {
    const res = await runApi(() => api.get("/services/owner", getAuthHeaders(token)), {
      fallbackMessage: "Could not load your services.",
    });

    if (res) {
      setServices(res.data);
    }
  };

  useEffect(() => {
    fetchServices();
  }, []);

  const handleDelete = async (id) => {
    const res = await runApi(() => api.delete(`/services/${id}`, getAuthHeaders(token)), {
      fallbackMessage: "Could not delete this service.",
    });

    if (res) {
      fetchServices();
    }
  };

  return (
    <PageShell
      title="My services"
      eyebrow="Owner tools"
      actions={
        <Button component={Link} to="/services/create" variant="contained" startIcon={<AddIcon />}>
          New service
        </Button>
      }
    >
      <AppError error={error} title="Service action failed" onAction={fetchServices} />

      {!loading && !error && services.length === 0 && (
        <EmptyState
          title="No services yet"
          message="Create your first service so customers can book a slot."
          actionLabel="Create service"
          actionTo="/services/create"
          actionComponent={Link}
        />
      )}

      <Grid container spacing={3}>
        {services.map((service) => (
          <Grid item xs={12} md={6} key={service._id}>
            <Card>
              <CardContent>
                <Stack direction="row" justifyContent="space-between" gap={2}>
                  <Typography variant="h6">{service.title}</Typography>
                  <Chip label={`₹${service.price}`} color="primary" />
                </Stack>
                <Typography color="text.secondary" sx={{ mt: 1 }}>
                  {service.description || "No description added."}
                </Typography>
                <Typography sx={{ mt: 2 }}>{service.durationMinutes} min appointment</Typography>

                <Button
                  color="error"
                  startIcon={<DeleteOutlinedIcon />}
                  onClick={() => handleDelete(service._id)}
                  sx={{ mt: 2 }}
                  disabled={loading}
                >
                  Delete
                </Button>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </PageShell>
  );
}

export default OwnerServicesPage;
