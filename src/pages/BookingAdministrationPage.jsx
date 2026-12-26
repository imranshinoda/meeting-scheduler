/*
=====================================================================

Booking Administration

Administrator Module

Features

✓ Office Selection
✓ Date Selection
✓ Search
✓ Booking Grid
✓ Override Booking
✓ Cancel Booking

=====================================================================
*/

import { useEffect, useState } from "react";

import {
  Typography,
  Card,
  CardContent,
  Box,
  TextField,
  MenuItem,
  Alert,
  Snackbar,
} from "@mui/material";

import SearchIcon from "@mui/icons-material/Search";

import { DatePicker } from "@mui/x-date-pickers";

import dayjs from "dayjs";

import Loading from "../components/Loading";

import { getAllOffices } from "../services/officeService";

import {
  getOfficeBookings,
  adminCancelBooking,
  overrideBooking,
} from "../services/adminService";

import "../styles/admin-bookings.css";

import { useNavigate } from "react-router-dom";

import BookingAdministrationTable from "../components/BookingAdministrationTable";

import OverrideBookingDialog from "../components/OverrideBookingDialog";

import CancelBookingDialog from "../components/CancelBookingDialog";

function BookingAdministrationPage() {

  /*
    =====================================================
    Office List
    =====================================================
    */

  const [offices, setOffices] = useState([]);

  /*
    =====================================================
    Booking List
    =====================================================
    */

  const [bookings, setBookings] = useState([]);

  /*
    =====================================================
    Office
    =====================================================
    */

  const [selectedOffice, setSelectedOffice] = useState("");

  /*
    =====================================================
    Date
    =====================================================
    */

  const [bookingDate, setBookingDate] = useState(dayjs());

  /*
    =====================================================
    Search
    =====================================================
    */

  const [search, setSearch] = useState("");

  /*
    =====================================================
    Loading
    =====================================================
    */

  const [loading, setLoading] = useState(false);

  /*
    =====================================================
    Error
    =====================================================
    */

  const [error, setError] = useState("");

  /*
    =====================================================
    Selected Booking
    =====================================================
    */

  const [selectedBooking, setSelectedBooking] = useState(null);

  /*
    =====================================================
    Dialogs
    =====================================================
    */

  const [overrideDialog, setOverrideDialog] = useState(false);

  const [cancelDialog, setCancelDialog] = useState(false);

  /*
    =====================================================
    Snackbar
    =====================================================
    */

  const [snackbar, setSnackbar] = useState(false);

  const [snackbarSeverity, setSnackbarSeverity] = useState("success");

  const [snackbarMessage, setSnackbarMessage] = useState("");

  /*
    =====================================================
    Initial Load
    =====================================================
    */

  useEffect(() => {
    loadOffices();
  }, []);

  /*
    =====================================================
    Office Changed
    =====================================================
    */

  useEffect(() => {
    if (selectedOffice === "") {
      return;
    }

    loadBookings();
  }, [selectedOffice, bookingDate]);

  /*
    =====================================================
    Search
    =====================================================
    */

  function updateSearch(event) {
    setSearch(event.target.value);
  }

  /*
    =====================================================
    Snackbar
    =====================================================
    */

  function showSnackbar(severity, message) {
    setSnackbarSeverity(severity);
    setSnackbarMessage(message);
    setSnackbar(true);
  }

  /*
    =====================================================
    Override Booking
    =====================================================
    */

  function overrideSelectedBooking(booking) {
    setSelectedBooking(booking);
    setOverrideDialog(true);
  }


  /*
    =====================================================
    Load Offices
    =====================================================
    */

  async function loadOffices() {
    try {
      setLoading(true);

      const response = await getAllOffices();

      setOffices(response);
    } catch (e) {
      setError("Unable to load offices.");
    } finally {
      setLoading(false);
    }
  }

  /*
    =====================================================
    Load Bookings
    =====================================================
    */

  async function loadBookings() {
    try {
      setLoading(true);

      setError("");
      const formattedDate = dayjs(bookingDate).format("YYYY-MM-DD");
      const response = await getOfficeBookings(selectedOffice, formattedDate);

      setBookings(response);
    } catch (e) {
      setError("Unable to load bookings.");
    } finally {
      setLoading(false);
    }
  }

  /*
    =====================================================
    Confirm Cancellation
    =====================================================
    */

  async function confirmCancellation(remarks) {
    try {
      setLoading(true);

      await adminCancelBooking({
        bookingId: selectedBooking.bookingId,
        adminUserId: "ADMIN",
        remarks,
      });

      setCancelDialog(false);

      showSnackbar("success", "Booking cancelled successfully.");

      await loadBookings();
    } catch (error) {
      showSnackbar("error", "Unable to cancel booking.");
    } finally {
      setLoading(false);
    }
  }

  /*
    =====================================================
    Confirm Override
    =====================================================
    */

  async function confirmOverride(request) {
    try {
      setLoading(true);

      await overrideBooking(request);

      setOverrideDialog(false);

      showSnackbar("success", "Booking overridden successfully.");

      await loadBookings();
    } catch (error) {
      showSnackbar("error", "Unable to override booking.");
    } finally {
      setLoading(false);
    }
  }


  if (loading) {
    return <Loading message="Loading Bookings..." />;
  }

  /*
    =====================================================
    UI
    =====================================================
    */

  return (
    <div className="admin-bookings-page">
      <Typography variant="h4" gutterBottom>
        Booking Administration
      </Typography>

      <Typography color="text.secondary" sx={{ mb: 3 }}>
        View, override and cancel bookings across the selected office.
      </Typography>

      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}

      <Card>
        <CardContent>
          <Box
            sx={{
              display: "flex",
              gap: 2,
              flexWrap: "wrap",
              alignItems: "center",
            }}
          >
            {/* Office */}
            <TextField
              select
              label="Office"
              value={selectedOffice}
              onChange={(event) => {
                setSelectedOffice(event.target.value);
              }}
              sx={{
                flex: "1 1 250px",
                minWidth: 250,
              }}
            >
              {offices.map((office) => (
                <MenuItem
                  key={office.officeId ?? office.id}
                  value={office.officeId ?? office.id}
                >
                  {office.officeName}
                </MenuItem>
              ))}
            </TextField>

            {/* Booking Date */}
            <DatePicker
              label="Booking Date"
              value={bookingDate}
              onChange={(value) => {
                setBookingDate(value);
              }}
              slotProps={{
                textField: {
                  sx: {
                    flex: "1 1 220px",
                    minWidth: 220,
                  },
                },
              }}
            />

            {/* Search */}
            <TextField
              label="Search"
              placeholder="Search by room, meeting, organizer..."
              value={search}
              onChange={updateSearch}
              InputProps={{
                startAdornment: (
                  <SearchIcon
                    sx={{
                      mr: 1,
                      color: "action.active",
                    }}
                  />
                ),
              }}
              sx={{
                flex: "2 1 400px",
                minWidth: 350,
              }}
            />
          </Box>
        </CardContent>
      </Card>

      <Card sx={{ mt: 4 }}>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            Office Bookings
          </Typography>

          <BookingAdministrationTable
            bookings={bookings}
            searchText={search}
            onOverride={overrideSelectedBooking}
          />
        </CardContent>
      </Card>
      <OverrideBookingDialog
        open={overrideDialog}
        booking={selectedBooking}
        onClose={() => {
          setOverrideDialog(false);
          setSelectedBooking(null);
        }}
        onConfirm={confirmOverride}
      />

      <CancelBookingDialog
        open={cancelDialog}
        booking={selectedBooking}
        onClose={() => {
          setCancelDialog(false);
          setSelectedBooking(null);
        }}
        onConfirm={confirmCancellation}
      />

      <Snackbar
        open={snackbar}
        autoHideDuration={3000}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "right",
        }}
        onClose={(event, reason) => {
          if (reason === "clickaway") {
            return;
          }

          setSnackbar(false);
        }}
      >
        <Alert
          severity={snackbarSeverity}
          variant="filled"
          sx={{
            width: "100%",
          }}
        >
          {snackbarMessage}
        </Alert>
      </Snackbar>
    </div>
  );
}

export default BookingAdministrationPage;
