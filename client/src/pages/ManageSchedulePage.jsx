import { useEffect, useState } from "react";

import {
  Alert,
  Box,
  Button,
  Checkbox,
  FormControlLabel,
  Grid,
  TextField,
  Typography,
} from "@mui/material";

import api from "../api/axios";

import AppError from "../components/AppError";
import PageShell from "../components/PageShell";
import { useAuth } from "../contexts/AuthContext";
import { useApiFeedback } from "../hooks/useApiFeedback";
import { getAuthHeaders } from "../utils/errors";

const days = [
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
  "saturday",
  "sunday",
];

const labelForDay = (day) => day.charAt(0).toUpperCase() + day.slice(1);

function ManageSchedulePage() {
  const { token } = useAuth();
  const { error, success, loading, runApi } = useApiFeedback();

  const createDay = () => ({
    isOpen: false,
    open: "",
    close: "",
  });

  const [schedule, setSchedule] = useState({
    monday: createDay(),
    tuesday: createDay(),
    wednesday: createDay(),
    thursday: createDay(),
    friday: createDay(),
    saturday: createDay(),
    sunday: createDay(),
  });

  const fetchSchedule = async () => {
    const res = await runApi(() => api.get("/schedules/owner", getAuthHeaders(token)), {
      fallbackMessage: "Could not load your schedule.",
    });

    if (res?.data) {
      setSchedule(res.data);
    }
  };

  useEffect(() => {
    fetchSchedule();
  }, []);

  const handleChange = (day, field, value) => {
    setSchedule((prev) => ({
      ...prev,
      [day]: {
        ...prev[day],
        [field]: value,
      },
    }));
  };

  const handleSubmit = async () => {
    await runApi(() => api.post("/schedules/owner", schedule, getAuthHeaders(token)), {
      successMessage: "Schedule saved.",
      fallbackMessage: "Could not save your schedule.",
    });
  };

  return (
    <PageShell title="Manage schedule" eyebrow="Owner tools" maxWidth="md">
      <AppError error={error} title="Schedule action failed" compact />
      {success && <Alert severity="success" sx={{ mb: 2 }}>{success}</Alert>}

      <Box sx={{ display: "grid", gap: 2 }}>
        {days.map((day) => (
          <Grid container spacing={2} key={day} className="schedule-row">
            <Grid item xs={12} sm={3}>
              <Typography variant="h6">{labelForDay(day)}</Typography>
            </Grid>

            <Grid item xs={12} sm={3}>
              <FormControlLabel
                control={
                  <Checkbox
                    checked={!!schedule[day]?.isOpen}
                    onChange={(e) => handleChange(day, "isOpen", e.target.checked)}
                  />
                }
                label={schedule[day]?.isOpen ? "Open" : "Closed"}
              />
            </Grid>

            <Grid item xs={6} sm={3}>
              <TextField
                fullWidth
                label="Opens"
                type="time"
                value={schedule[day]?.open || ""}
                onChange={(e) => handleChange(day, "open", e.target.value)}
                InputLabelProps={{ shrink: true }}
                disabled={!schedule[day]?.isOpen}
              />
            </Grid>

            <Grid item xs={6} sm={3}>
              <TextField
                fullWidth
                label="Closes"
                type="time"
                value={schedule[day]?.close || ""}
                onChange={(e) => handleChange(day, "close", e.target.value)}
                InputLabelProps={{ shrink: true }}
                disabled={!schedule[day]?.isOpen}
              />
            </Grid>
          </Grid>
        ))}
      </Box>

      <Button sx={{ mt: 3 }} variant="contained" onClick={handleSubmit} disabled={loading}>
        {loading ? "Saving..." : "Save Schedule"}
      </Button>
    </PageShell>
  );
}

export default ManageSchedulePage;
