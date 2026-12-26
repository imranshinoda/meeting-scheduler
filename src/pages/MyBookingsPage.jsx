/*
----------------------------------------------------

My Bookings

Displays bookings of logged in user.

----------------------------------------------------
*/

import { useEffect, useState } from "react";

import { Typography, Card, CardContent, Alert, Snackbar } from "@mui/material";

import Loading from "../components/Loading";

import { getUserBookings } from "../services/bookingHistoryService";

import { useAuth } from "../hooks/useAuth";

import "../styles/my-bookings.css";

import BookingTable from "../components/BookingTable";

import CancelBookingDialog from "../components/CancelBookingDialog";

import { cancelBooking } from "../services/bookingService";

function MyBookingsPage() {
  const auth = useAuth();

  const [bookings, setBookings] = useState([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  const [selectedBooking, setSelectedBooking] = useState(null);

  const [dialogOpen, setDialogOpen] = useState(false);

  const [snackbar, setSnackbar] = useState(false);

  const [message, setMessage] = useState("");

  useEffect(() => {
    loadBookings();
  }, []);

  async function loadBookings() {
    try {
      setLoading(true);

      setError("");

      const response = await getUserBookings(auth.username);

      setBookings(response);
    } catch (e) {
      setError("Unable to load bookings.");
    } finally {
      setLoading(false);
    }
  }

  function cancelBookingClicked(booking) {
    setSelectedBooking(booking);

    setDialogOpen(true);
  }

  async function confirmCancellation() {
    try {
      setLoading(true);

      await cancelBooking(selectedBooking.bookingId);

      setDialogOpen(false);

      setSnackbar(true);

      setMessage("Booking cancelled successfully.");

      await loadBookings();
    } catch (e) {
      setDialogOpen(false);

      setSnackbar(true);

      setMessage("Unable to cancel booking.");
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return <Loading message="Loading Bookings..." />;
  }

  return (
    <div className="my-bookings-page">
      <Typography variant="h4" gutterBottom>
        My Bookings
      </Typography>

      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      <Card className="booking-table-card">
        <CardContent>
          <BookingTable bookings={bookings} onCancel={cancelBookingClicked} />
        </CardContent>
      </Card>

      <CancelBookingDialog
        open={dialogOpen}
        booking={selectedBooking}
        loading={loading}
        onClose={() => setDialogOpen(false)}
        onConfirm={confirmCancellation}
      />

      <Snackbar
        open={snackbar}
        autoHideDuration={3000}
        onClose={() => setSnackbar(false)}
      >
        <Alert severity="success">{message}</Alert>
      </Snackbar>
    </div>
  );
}

export default MyBookingsPage;
