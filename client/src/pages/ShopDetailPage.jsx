import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  Box,
  Button,
  Chip,
  Grid,
  Paper,
  Stack,
  Typography,
} from "@mui/material";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import api from "../api/axios";
import AppError from "../components/AppError";
import EmptyState from "../components/EmptyState";
import PageShell from "../components/PageShell";
import { useApiFeedback } from "../hooks/useApiFeedback";

const days = ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"];

function ShopDetailPage() {
  const { id } = useParams();

  const [shop, setShop] = useState(null);
  const [services, setServices] = useState([]);
  const [schedule, setSchedule] = useState(null);
  const { error, loading, runApi } = useApiFeedback();

  const fetchShop = async () => {
    const res = await runApi(
      async () => {
        const [shopRes, serviceRes, scheduleRes] = await Promise.all([
          api.get(`/shops/${id}`),
          api.get(`/services/shop/${id}`),
          api.get(`/schedules/shop/${id}`),
        ]);

        return { shopRes, serviceRes, scheduleRes };
      },
      { fallbackMessage: "Could not load shop details." }
    );

    if (res) {
      setShop(res.shopRes.data);
      setServices(res.serviceRes.data);
      setSchedule(res.scheduleRes.data);
    }
  };

  useEffect(() => {
    fetchShop();
  }, [id]);

  if (loading && !shop) {
    return <PageShell title="Loading shop" eyebrow="Marketplace" />;
  }

  if (error && !shop) {
    return (
      <PageShell title="Shop details" eyebrow="Marketplace">
        <AppError error={error} title="Unable to load shop" onAction={fetchShop} />
      </PageShell>
    );
  }

  if (!shop) {
    return null;
  }

  return (
    <PageShell
      title={shop.name}
      eyebrow={shop.category}
      actions={
        <Button component={Link} to={`/shops/${id}/book`} variant="contained">
          Book Appointment
        </Button>
      }
    >
      <Paper sx={{ p: { xs: 2.5, sm: 4 }, mb: 3 }}>
        <Typography color="text.secondary">{shop.description}</Typography>
        <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5} sx={{ mt: 3 }}>
          <Chip icon={<LocationOnIcon />} label={`${shop.address}, ${shop.city}`} variant="outlined" />
          <Chip icon={<AccessTimeIcon />} label="Live booking slots" color="primary" />
        </Stack>
      </Paper>

      <Grid container spacing={3}>
        <Grid item xs={12} md={7}>
          <Typography variant="h5" sx={{ mb: 2 }}>Services</Typography>
          {services.length === 0 ? (
            <EmptyState title="No services listed" message="This shop has not added bookable services yet." />
          ) : (
            <Box sx={{ display: "grid", gap: 2 }}>
              {services.map((service) => (
                <Paper key={service._id} variant="outlined" sx={{ p: 2 }}>
                  <Stack direction="row" justifyContent="space-between" gap={2}>
                    <Typography variant="h6">{service.title}</Typography>
                    <Chip label={`₹${service.price}`} color="primary" />
                  </Stack>
                  <Typography color="text.secondary" sx={{ mt: 1 }}>
                    {service.description}
                  </Typography>
                  <Typography sx={{ mt: 1 }}>{service.durationMinutes} min</Typography>
                </Paper>
              ))}
            </Box>
          )}
        </Grid>

        <Grid item xs={12} md={5}>
          <Typography variant="h5" sx={{ mb: 2 }}>Working hours</Typography>
          <Box sx={{ display: "grid", gap: 1.25 }}>
            {days.map((day) => (
              <Paper key={day} variant="outlined" sx={{ p: 1.5 }}>
                <Stack direction="row" justifyContent="space-between" gap={2}>
                  <Typography sx={{ textTransform: "capitalize", fontWeight: 700 }}>{day}</Typography>
                  <Typography color="text.secondary">
                    {schedule?.[day]?.isOpen
                      ? `${schedule[day].open} - ${schedule[day].close}`
                      : "Closed"}
                  </Typography>
                </Stack>
              </Paper>
            ))}
          </Box>
        </Grid>
      </Grid>
    </PageShell>
  );
}

export default ShopDetailPage;
