import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import DashboardIcon from "@mui/icons-material/Dashboard";
import StorefrontIcon from "@mui/icons-material/Storefront";
import { AppBar, Box, Button, Toolbar, Typography } from "@mui/material";
import { Link } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

function Navbar() {
  const { logout, isAuthenticated, user } = useAuth();

  return (
    <AppBar position="sticky">
      <Toolbar sx={{ gap: 1.5, minHeight: 68 }}>
        <Box
          component={Link}
          to="/shops"
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1,
            flexGrow: 1,
          }}
        >
          <Box
            sx={{
              display: "grid",
              placeItems: "center",
              width: 38,
              height: 38,
              borderRadius: 2,
              color: "primary.contrastText",
              bgcolor: "primary.main",
            }}
          >
            <CalendarMonthIcon fontSize="small" />
          </Box>
          <Typography variant="h6">Appointly</Typography>
        </Box>

        <Button component={Link} to="/shops" startIcon={<StorefrontIcon />}>
          Shops
        </Button>

        {!isAuthenticated && (
          <>
            <Button component={Link} to="/login">
              Login
            </Button>

            <Button variant="contained" component={Link} to="/register">
              Register
            </Button>
          </>
        )}

        {isAuthenticated && (
          <>
            <Button component={Link} to="/dashboard" startIcon={<DashboardIcon />}>
              Dashboard
            </Button>
            {user?.role === "OWNER" && (
              <Button component={Link} to="/owner/services">
                Services
              </Button>
            )}
            <Button component={Link} to="/my-bookings">Bookings</Button>
            <Button variant="outlined" onClick={logout}>
              Logout
            </Button>
          </>
        )}
      </Toolbar>
    </AppBar>
  );
}

export default Navbar;
