import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import DashboardPage from "./pages/DashboardPage";
import CreateShopPage from "./pages/CreateShopPage";
import MarketplacePage from "./pages/MarketplacePage";
import ShopDetailPage from "./pages/ShopDetailPage";
import ProtectedRoute from "./routes/ProtectedRoute";
import CreateServicePage from "./pages/CreateServicePage";
import OwnerServicesPage from "./pages/OwnerServicesPage";
import ManageSchedulePage from "./pages/ManageSchedulePage";
import ShopBookingPage from "./pages/ShopBookingPage";
import MyBookingsPage from "./pages/MyBookingsPage";
function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/login" element={<LoginPage />} />

        <Route path="/register" element={<RegisterPage />} />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <DashboardPage />
            </ProtectedRoute>
          }
        />
        <Route path="/" element={<MarketplacePage />} />

        <Route path="/shops" element={<MarketplacePage />} />

        <Route path="/shops/:id" element={<ShopDetailPage />} />
        <Route
          path="/create-shop"
          element={
            <ProtectedRoute>
              <CreateShopPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/services/create"
          element={
            <ProtectedRoute>
              <CreateServicePage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/owner/services"
          element={
            <ProtectedRoute>
              <OwnerServicesPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/owner/schedule"
          element={
            <ProtectedRoute>
              <ManageSchedulePage />
            </ProtectedRoute>
          }
        />
        <Route path="/shops/:id/book" element={
          <ProtectedRoute>
          <ShopBookingPage />
          </ProtectedRoute> 
          } />
        <Route
          path="/my-bookings"
          element={
            <ProtectedRoute>
              <MyBookingsPage />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
