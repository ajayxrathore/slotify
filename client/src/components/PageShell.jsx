import { Box, Container, Typography } from "@mui/material";

function PageShell({ title, eyebrow, actions, children, maxWidth = "lg" }) {
  return (
    <Container maxWidth={maxWidth} className="app-page">
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: { xs: "flex-start", sm: "center" },
          flexDirection: { xs: "column", sm: "row" },
          gap: 2,
          mb: 3,
        }}
      >
        <Box>
          {eyebrow && (
            <Typography
              variant="overline"
              color="primary.dark"
              sx={{ fontWeight: 800 }}
            >
              {eyebrow}
            </Typography>
          )}
          <Typography variant="h4">{title}</Typography>
        </Box>
        {actions}
      </Box>
      {children}
    </Container>
  );
}

export default PageShell;
