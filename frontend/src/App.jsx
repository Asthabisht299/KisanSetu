import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Booking from "./pages/Booking";
import Centres from "./pages/Centres";
import Register from "./pages/Register";
import Login from "./pages/Login";
import MyBookings from "./pages/MyBookings";
import FarmerProfile from "./pages/FarmerProfile";
import Notifications from "./pages/Notifications";
import PaymentHistory from "./pages/PaymentHistory";
import HelpCentre from "./pages/HelpCentre";
import FarmerDigitalPass from "./pages/FarmerDigitalPass";

import StaffLogin from "./StaffLogin";
import StaffDashboard from "./StaffDashboard";
import ManagerDashboard from "./pages/ManagerDashboard";

import { LanguageProvider } from "./context/LanguageContext";

import "./index.css";
import "./styles/ui-refinement.css";

export default function App() {
  return (
    <LanguageProvider>
      <div className="app">
        <Navbar />

        <main>
          <Routes>
            {/* Farmer pages */}
            <Route path="/" element={<Home />} />
            <Route path="/booking" element={<Booking />} />
            <Route path="/my-bookings" element={<MyBookings />} />
            <Route path="/profile" element={<FarmerProfile />} />
            <Route path="/notifications" element={<Notifications />} />
            <Route path="/payments" element={<PaymentHistory />} />
            <Route path="/help-centre" element={<HelpCentre />} />
            <Route path="/farmer-pass" element={<FarmerDigitalPass />} />
            <Route path="/centres" element={<Centres />} />
            <Route path="/register" element={<Register />} />
            <Route path="/login" element={<Login />} />

            {/* Manager/admin pages */}
            <Route path="/manager-dashboard" element={<ManagerDashboard />} />
            <Route path="/admin" element={<ManagerDashboard />} />
            <Route path="/admin-dashboard" element={<ManagerDashboard />} />

            {/* Staff and shared admin login */}
            <Route path="/staff-login" element={<StaffLogin />} />
            <Route path="/admin-login" element={<StaffLogin />} />
            <Route path="/staff-dashboard" element={<StaffDashboard />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </LanguageProvider>
  );
}
