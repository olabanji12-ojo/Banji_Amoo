import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import Dashboard from "./pages/Dashboard";
import CarwashDetails from "./pages/CarwashDetails";
import Booking from "./pages/Booking";
import Vehicles from "./pages/Vehicles";
import Profile from "./pages/Profile";
import PostOnboarding from "./Carwash/PostOnboarding";
import BusinessProfileSettings from "./Carwash/BusinessProfileSettings";
import BookingSidebar from "./components/BookingSidebar";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import MainLayout from "./Layouts/MainLayout";
import BusinessDashboard from "./Carwash/BusinessDashboard";
import BookingsManagement from "./Carwash/BookingsManagement";
import { AuthProvider } from "./Contexts/AuthContext";


const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AuthProvider>
          <Routes>
            {/* ✅ All routes that should use Header + Footer */}
            <Route element={<MainLayout />}>
              <Route path="/carwash/:id" element={<CarwashDetails />} />
              <Route path="/booking" element={<Booking />} />
              <Route path="/vehicles" element={<Vehicles />} />
              <Route path="/post-onboarding" element={<PostOnboarding />} />
              <Route path="/bookings-management" element={<BookingsManagement />} />
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
            </Route>

            {/* ✅ Routes that should NOT use Header/Footer */}
            <Route path="/business-dashboard" element={<BusinessDashboard />} />
            <Route path="/post-onboarding" element={<PostOnboarding />} />
            <Route path="/" element={<Index />} />
            <Route path="/dashboard/*" element={<Dashboard />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/business-profile-settings" element={<BusinessProfileSettings />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </AuthProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;