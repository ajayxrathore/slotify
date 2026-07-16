import EventAvailableIcon from "@mui/icons-material/EventAvailable";
import { Box, Button, Paper, Typography } from "@mui/material";

function EmptyState({ title, message, actionLabel, onAction, actionTo, actionComponent }) {
  return (
    <Paper
      variant="outlined"
      sx={{
        p: { xs: 3, sm: 4 },
        textAlign: "center",
        borderStyle: "dashed",
        backgroundColor: "rgba(236, 253, 245, 0.72)",
      }}
    >
      <EventAvailableIcon color="primary" sx={{ fontSize: 38, mb: 1 }} />
      <Typography variant="h6">{title}</Typography>
      <Typography color="text.secondary" sx={{ mt: 0.5, mb: actionLabel ? 2 : 0 }}>
        {message}
      </Typography>
      {actionLabel && (
        <Box>
          <Button
            variant="contained"
            to={actionTo}
            component={actionComponent}
            onClick={onAction}
          >
            {actionLabel}
          </Button>
        </Box>
      )}
    </Paper>
  );
}

export default EmptyState;
