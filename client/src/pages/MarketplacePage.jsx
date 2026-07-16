import { useEffect, useState } from "react";

import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Grid,
  Skeleton,
  Stack,
  Typography,
} from "@mui/material";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import StorefrontIcon from "@mui/icons-material/Storefront";

import { Link } from "react-router-dom";

import api from "../api/axios";
import AppError from "../components/AppError";
import EmptyState from "../components/EmptyState";
import PageShell from "../components/PageShell";
import { useApiFeedback } from "../hooks/useApiFeedback";

function MarketplacePage() {
  const [shops, setShops] = useState([]);
  const { error, loading, runApi } = useApiFeedback();

  const fetchShops = async () => {
    const res = await runApi(() => api.get("/shops"), {
      fallbackMessage: "Could not load shops.",
    });

    if (res) {
      setShops(res.data);
    }
  };

  useEffect(() => {
    fetchShops();
  }, []);

  return (
    <PageShell
      title="Book a trusted local slot"
      eyebrow="Marketplace"
      actions={
        <Button component={Link} to="/create-shop" variant="outlined">
          Open a shop
        </Button>
      }
    >
      <AppError error={error} title="Marketplace unavailable" onAction={fetchShops} />

      {loading && (
        <Grid container spacing={3}>
          {[1, 2, 3].map((item) => (
            <Grid item xs={12} md={6} lg={4} key={item}>
              <Skeleton variant="rounded" height={190} />
            </Grid>
          ))}
        </Grid>
      )}

      {!loading && !error && shops.length === 0 && (
        <EmptyState
          title="No shops yet"
          message="Once owners create shops, they will appear here for customers to book."
          actionLabel="Create shop"
          actionTo="/create-shop"
          actionComponent={Link}
        />
      )}

      {!loading && shops.length > 0 && (
        <Grid container spacing={3}>
          {shops.map((shop) => (
            <Grid item xs={12} md={6} lg={4} key={shop._id}>
              <Card className="metric-card">
                <CardContent>
                  <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 2 }}>
                    <StorefrontIcon color="primary" />
                    <Chip label={shop.category || "Service"} color="primary" variant="outlined" />
                  </Stack>

                  <Typography variant="h6">{shop.name}</Typography>

                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 0.75,
                      color: "text.secondary",
                      mt: 1,
                    }}
                  >
                    <LocationOnIcon fontSize="small" />
                    <Typography>{shop.city || "Location not added"}</Typography>
                  </Box>

                  <Typography color="text.secondary" sx={{ mt: 2, minHeight: 48 }}>
                    {shop.description || "Explore services and available appointment times."}
                  </Typography>

                  <Button
                    component={Link}
                    to={`/shops/${shop._id}`}
                    variant="contained"
                    sx={{ mt: 3 }}
                    fullWidth
                  >
                    View Shop
                  </Button>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}
    </PageShell>
  );
}

export default MarketplacePage;
