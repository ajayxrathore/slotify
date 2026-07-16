import { useEffect, useState } from "react";

import {
  Alert,
  Box,
  Button,
  Chip,
  MenuItem,
  Paper,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import EventAvailableIcon from "@mui/icons-material/EventAvailable";

import { useParams } from "react-router-dom";

import api from "../api/axios";
import { useAuth } from "../contexts/AuthContext";
import socket from "../socket/socket";
import AppError from "../components/AppError";
import EmptyState from "../components/EmptyState";
import PageShell from "../components/PageShell";
import { useApiFeedback } from "../hooks/useApiFeedback";
import { getAuthHeaders } from "../utils/errors";

function ShopBookingPage() {
  const { id } = useParams();
  const { token } = useAuth();
  const [services, setServices] = useState([]);
  const [serviceId, setServiceId] = useState("");
  const [date, setDate] = useState("");
  const [slots, setSlots] = useState([]);
  const { error, success, loading, runApi, setError } = useApiFeedback();

  const fetchServices = async () => {
    const res = await runApi(() => api.get(`/services/shop/${id}`), {
      fallbackMessage: "Could not load services.",
    });

    if (res) {
      setServices(res.data);
    }
  };

  const fetchSlots = async () => {
    if (!serviceId || !date) {
      return;
    }

    const res = await runApi(() => api.get(`/slots?serviceId=${serviceId}&date=${date}`), {
      fallbackMessage: "Could not load slots.",
    });

    if (res) {
      setSlots(res.data);
    }
  };

  useEffect(() => {
    fetchServices();

    socket.connect();

    return () => {
      socket.disconnect();
    };
  }, [id]);

  useEffect(() => {
    if (!id) return;

    socket.emit("join-shop", id);
  }, [id]);

  useEffect(() => {
    socket.on("slot-booked", fetchSlots);

    return () => {
      socket.off("slot-booked", fetchSlots);
    };
  }, [serviceId, date]);

  const bookSlot = async (slotId) => {
    const res = await runApi(
      () => api.post("/bookings", { slotId }, getAuthHeaders(token)),
      {
        successMessage: "Booking successful.",
        fallbackMessage: "Could not book this slot.",
      }
    );

    if (res) {
      fetchSlots();
    }
  };

  const generate = async () => {
    if (!serviceId || !date) {
      setError("Select a service and date before searching slots.");
      return;
    }

    const res = await runApi(() => api.post("/slots/generate", { serviceId, date }), {
      fallbackMessage: "Could not generate slots.",
    });

    if (res) {
      fetchSlots();
    }
  };

  return (
    <PageShell title="Select appointment" eyebrow="Booking" maxWidth="md">
      <Paper sx={{ p: { xs: 2.5, sm: 4 } }}>
        <AppError error={error} title="Booking action failed" compact />
        {success && <Alert severity="success" sx={{ mb: 2 }}>{success}</Alert>}

        <Box className="app-form">
          <TextField
            select
            fullWidth
            label="Service"
            value={serviceId}
            onChange={(e) => setServiceId(e.target.value)}
          >
            {services.map((service) => (
              <MenuItem key={service._id} value={service._id}>
                {service.title} - ₹{service.price}
              </MenuItem>
            ))}
          </TextField>

          <TextField
            fullWidth
            label="Date"
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            InputLabelProps={{ shrink: true }}
          />

          <Button variant="contained" onClick={generate} disabled={loading}>
            {loading ? "Checking..." : "Show Slots"}
          </Button>
        </Box>
      </Paper>

      {slots.length === 0 && serviceId && date && !loading && !error && (
        <Box sx={{ mt: 3 }}>
          <EmptyState
            title="No open slots"
            message="Try another date or check whether the shop schedule is open."
          />
        </Box>
      )}

      {slots.length > 0 && (
        <Box className="slot-grid">
          {slots.map((slot) => (
            <Paper key={slot._id} variant="outlined" sx={{ p: 2 }}>
              <Stack spacing={1.5}>
                <Chip icon={<EventAvailableIcon />} label="Available" color="primary" />
                <Typography variant="h6">
                  {slot.startTime} - {slot.endTime}
                </Typography>
                <Button variant="contained" onClick={() => bookSlot(slot._id)} disabled={loading}>
                  Book
                </Button>
              </Stack>
            </Paper>
          ))}
        </Box>
      )}
    </PageShell>
  );
}

export default ShopBookingPage;
