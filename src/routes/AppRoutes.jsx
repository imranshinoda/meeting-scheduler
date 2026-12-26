import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import LoginPage from "../pages/LoginPage";

import Dashboard from "../pages/Dashboard";

import ProtectedRoute from "./ProtectedRoute";

import PublicRoute from "./PublicRoute";

import AppLayout from "../layouts/AppLayout";

import AvailabilityPage from "../pages/AvailabilityPage";

import BookingPage from "../pages/BookingPage";

import BookingSuccessPage from "../pages/BookingSuccessPage";

import MyBookingsPage from "../pages/MyBookingsPage";

import BookingDetailsPage from "../pages/BookingDetailsPage";

import AdminDashboard from "../pages/AdminDashboard";

import OfficeManagementPage from "../pages/OfficeManagementPage";

import RoomManagementPage from "../pages/RoomManagementPage";

import RoomBlockingPage from "../pages/RoomBlockingPage";

import BookingAdministrationPage from "../pages/BookingAdministrationPage";

function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <PublicRoute>
              <AppLayout>
                <LoginPage />
              </AppLayout>
            </PublicRoute>
          }
        />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <AppLayout>
                <Dashboard />
              </AppLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/availability"
          element={
            <ProtectedRoute>
              <AppLayout>
                <AvailabilityPage />
              </AppLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/booking"
          element={
            <ProtectedRoute>
              <AppLayout>
                <BookingPage />
              </AppLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/booking-success/:bookingId"
          element={
            <ProtectedRoute>
              <AppLayout>
                <BookingSuccessPage />
              </AppLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/my-bookings"
          element={
            <ProtectedRoute>
              <AppLayout>
                <MyBookingsPage />
              </AppLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/booking/:bookingId"
          element={
            <ProtectedRoute>
              <AppLayout>
                <BookingDetailsPage />
              </AppLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin"
          element={
            <ProtectedRoute requiredRole="ADMIN">
              <AppLayout>
                <AdminDashboard/>
              </AppLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/offices"
          element={
            <ProtectedRoute requiredRole="ADMIN">
              <AppLayout>
                <OfficeManagementPage/>
              </AppLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/rooms"
          element={
            <ProtectedRoute requiredRole="ADMIN">
              <AppLayout>
                <RoomManagementPage/>
              </AppLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/block-room"
          element={
            <ProtectedRoute requiredRole="ADMIN">
              <AppLayout>
                <RoomBlockingPage/>
              </AppLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/bookings"
          element={
            <ProtectedRoute requiredRole="ADMIN">
              <AppLayout>
                <BookingAdministrationPage/>
              </AppLayout>
            </ProtectedRoute>
          }
        />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;