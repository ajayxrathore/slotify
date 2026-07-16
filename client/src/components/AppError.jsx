import ErrorOutlinedIcon from "@mui/icons-material/ErrorOutlined";
import RefreshIcon from "@mui/icons-material/Refresh";
import { Alert, AlertTitle, Box, Button, Paper, Typography } from "@mui/material";
import { getErrorMessage } from "../utils/errors";

function AppError({
  error,
  title = "Something went wrong",
  actionLabel,
  onAction,
  compact = false,
}) {
  if (!error) {
    return null;
  }

  const message = getErrorMessage(error);

  if (compact) {
    return (
      <Alert severity="error" sx={{ mb: 2 }}>
        <AlertTitle>{title}</AlertTitle>
        {message}
      </Alert>
    );
  }

  return (
    <Paper
      variant="outlined"
      sx={{
        p: { xs: 2, sm: 3 },
        borderColor: "rgba(190, 18, 60, 0.22)",
        backgroundColor: "#fff7f7",
      }}
    >
      <Box sx={{ display: "flex", gap: 2, alignItems: "flex-start" }}>
        <ErrorOutlinedIcon color="error" />
        <Box sx={{ flex: 1 }}>
          <Typography variant="h6">{title}</Typography>
          <Typography color="text.secondary" sx={{ mt: 0.5 }}>
            {message}
          </Typography>
          {onAction && (
            <Button
              startIcon={<RefreshIcon />}
              onClick={onAction}
              variant="outlined"
              color="error"
              sx={{ mt: 2 }}
            >
              {actionLabel || "Try again"}
            </Button>
          )}
        </Box>
      </Box>
    </Paper>
  );
}

export default AppError;
