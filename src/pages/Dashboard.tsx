import { Routes, Route } from "react-router-dom";
import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { DashboardStats } from "@/components/dashboard/DashboardStats";
import { QuickActions } from "@/components/dashboard/QuickActions";
import { CarwashList } from "@/components/dashboard/CarwashList";
import MyBookingsPage from "./MyBookings";
import Vehicles from "./Vehicles";

const DashboardHome = () => (
  <div className="space-y-8">
    <QuickActions />
    <DashboardStats />
    <CarwashList />
  </div>
);

const Dashboard = () => {
  return (
    <DashboardLayout>
      <Routes>
        <Route index element={<DashboardHome />} />
        <Route path="bookings" element={<MyBookingsPage />} />
        <Route path="vehicles" element={<Vehicles />} />
      </Routes>
    </DashboardLayout>
  );
};

export default Dashboard;