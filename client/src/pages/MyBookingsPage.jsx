import { useEffect, useState } from "react";

import {
  Button,
  Card,
  CardContent,
  Chip,
  Grid,
  Stack,
  Typography,
} from "@mui/material";
import EventBusyIcon from "@mui/icons-material/EventBusy";

import api from "../api/axios";

import { useAuth } from "../contexts/AuthContext";
import AppError from "../components/AppError";
import EmptyState from "../components/EmptyState";
import PageShell from "../components/PageShell";
import { useApiFeedback } from "../hooks/useApiFeedback";
import { getAuthHeaders } from "../utils/errors";

function MyBookingsPage() {
  const { token } = useAuth();
  const [bookings, setBookings] = useState([]);
  const { error, loading, runApi } = useApiFeedback();

  const fetchBookings = async () => {
    const res = await runApi(
      () => api.get("/bookings/my", getAuthHeaders(token)),
      {
        fallbackMessage: "Could not load your bookings.",
      },
    );

    if (res) {
      setBookings(res.data);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const cancelBooking = async (id) => {
    const res = await runApi(
      () => api.put(`/bookings/cancel/${id}`, {}, getAuthHeaders(token)),
      { fallbackMessage: "Could not cancel this booking." },
    );

    if (res) {
      fetchBookings();
    }
  };

  return (
    <PageShell title="My bookings" eyebrow="Appointments">
      <AppError
        error={error}
        title="Booking action failed"
        onAction={fetchBookings}
      />

      {!loading && !error && bookings.length === 0 && (
        <EmptyState
          title="No bookings found"
          message="Your confirmed appointments will appear here after you book a slot."
        />
      )}

      <Grid container spacing={3}>
        {bookings.map((booking) => (
          <Grid item xs={12} md={6} key={booking._id}>
            <Card>
              <CardContent>
                <Stack direction="row" justifyContent="space-between" gap={2}>
                  <Typography variant="h6">
                    {booking.service?.title || "Service"}
                  </Typography>
                  <Chip
                    label={booking.status}
                    color={
                      booking.status === "CONFIRMED" ? "primary" : "default"
                    }
                    variant={
                      booking.status === "CONFIRMED" ? "filled" : "outlined"
                    }
                  />
                </Stack>
                <Typography color="text.secondary" sx={{ mt: 1 }}>
                  {booking.slot?.date} at {booking.slot?.startTime}
                </Typography>

                {booking.status === "CONFIRMED" && (
                  <Button
                    color="error"
                    startIcon={<EventBusyIcon />}
                    onClick={() => cancelBooking(booking._id)}
                    sx={{ mt: 2 }}
                    disabled={loading}
                  >
                    Cancel
                  </Button>
                )}
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </PageShell>
  );
}

export default MyBookingsPage;
