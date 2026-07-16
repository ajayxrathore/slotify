import { Button, Card, CardContent, Grid, Typography } from "@mui/material";
import { Link } from "react-router-dom";
import PageShell from "../components/PageShell";
import { useAuth } from "../contexts/AuthContext";

function DashboardPage() {
  const { user } = useAuth();
  const isOwner = user?.role === "OWNER";

  const actions = isOwner
    ? [
        { title: "Create Shop", body: "Set up your storefront details.", to: "/create-shop" },
        { title: "Services", body: "Add services, durations, and prices.", to: "/owner/services" },
        { title: "Schedule", body: "Control weekly opening hours.", to: "/owner/schedule" },
      ]
    : [
        { title: "Find Shops", body: "Browse shops and book available slots.", to: "/shops" },
        { title: "My Bookings", body: "Review or cancel confirmed appointments.", to: "/my-bookings" },
      ];

  return (
    <PageShell title={`Hi ${user?.name || "there"}`} eyebrow="Dashboard">
      <Grid container spacing={3}>
        {actions.map((item) => (
          <Grid item xs={12} md={4} key={item.title}>
            <Card className="metric-card">
              <CardContent>
                <Typography variant="h6">{item.title}</Typography>
                <Typography color="text.secondary" sx={{ mt: 1, mb: 3 }}>
                  {item.body}
                </Typography>
                <Button component={Link} to={item.to} variant="contained">
                  Open
                </Button>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </PageShell>
  );
}

export default DashboardPage;
