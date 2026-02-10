import { BrowserRouter, Routes, Route } from "react-router-dom";
import DashboardLayout from "./layouts/DashboardLayout";

/* Public */
import Home from "./pages/Home";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";

/* Admin */
import AdminDashboard from "./pages/admin/AdminDashboard";
import ManageUsers from "./pages/admin/ManageUsers";
import AddCrop from "./pages/admin/AddCrop";
import ViewOrders from "./pages/admin/ViewOrders";
import Reports from "./pages/admin/Reports";

/* Farmer */
import FarmerDashboard from "./pages/farmer/FarmerDashboard";
import Crops from "./pages/farmer/CropsPage";
import Orders from "./pages/farmer/OrdersPage";
import ReportsPage from "./pages/farmer/ReportsPage";
import SettingsPage from "./pages/farmer/SettingsPage";

/* Broker */
import BrokerDashboard from "./pages/broker/BrokerDashboard";
import BrokerListings from "./pages/broker/BrokerListings";

/* Client */
import ClientDashboard from "./pages/client/ClientDashboard";
import ClientCrops from "./pages/client/ClientCrops";

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* ADMIN */}
        <Route
          path="/admin"
          element={<DashboardLayout role="admin" user="Admin User" />}
        >
          <Route index element={<AdminDashboard />} />
          <Route path="users" element={<ManageUsers />} />
          <Route path="orders" element={<ViewOrders />} />
          <Route path="reports" element={<Reports />} />
          <Route path="add-crop" element={<AddCrop />} />
        </Route>

        {/* FARMER */}
        <Route
          path="/farmer"
          element={<DashboardLayout role="farmer" user="Farmer User" />}
        >
          <Route index element={<FarmerDashboard />} />
          <Route path="crops" element={<Crops />} />
          <Route path="orders" element={<Orders />} />
          <Route path="reports" element={<ReportsPage />} />
          <Route path="settings" element={<SettingsPage />} />
        </Route>

        {/* BROKER */}
        <Route
          path="/broker"
          element={<DashboardLayout role="broker" user="Broker User" />}
        >
          <Route index element={<BrokerDashboard />} />
          <Route path="listings" element={<BrokerListings />} />
        </Route>

        {/* CLIENT */}
        <Route
          path="/client"
          element={<DashboardLayout role="client" user="Client User" />}
        >
          <Route index element={<ClientDashboard />} />
          <Route path="crops" element={<ClientCrops />} />
        </Route>

      </Routes>
    </BrowserRouter>
  );
}
