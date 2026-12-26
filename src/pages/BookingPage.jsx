/*
----------------------------------------------------

Booking Page

Receives

Office
Room
Booking Date
Slot

Allows user to enter

Meeting Title
Purpose
Participants

Calls

POST /api/bookings

----------------------------------------------------
*/

import { useLocation, Navigate } from "react-router-dom";

import { useState } from "react";

import {
  Card,
  CardContent,
  Typography,
  Box,
  TextField,
  Button,
  Alert,
} from "@mui/material";

import BookingSummary from "../components/BookingSummary";

import { createBooking } from "../services/bookingService";

import "../styles/booking.css";

import BookingDialog from "../components/BookingDialog";

import { useNavigate } from "react-router-dom";

function BookingPage() {
  const location = useLocation();

  if (!location.state) {
    return <Navigate to="/dashboard" replace />;
  }

  const {
    office,

    room,

    bookingDate,

    slots,
  } = location.state;

  /*
---------------------------------------

Meeting Time Range

---------------------------------------
*/

  const startTime = slots[0].startTime;

  const endTime = slots[slots.length - 1].endTime;

  /*
---------------------------------------

Meeting Duration

---------------------------------------
*/

  const durationMinutes = slots.length * 30;

  const durationText =
    durationMinutes >= 60
      ? `${Math.floor(durationMinutes / 60)} Hour${
          Math.floor(durationMinutes / 60) > 1 ? "s" : ""
        }

        ${durationMinutes % 60 > 0 ? (durationMinutes % 60) + " Minutes" : ""}`
      : `   ${durationMinutes} Minutes`;

  const [meetingTitle, setMeetingTitle] = useState("");

  const [purpose, setPurpose] = useState("");

  const [participants, setParticipants] = useState("");

  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const [dialogOpen, setDialogOpen] = useState(false);

  const [error, setError] = useState("");

  function openConfirmation() {
    setError("");

    if (!meetingTitle.trim()) {
      setError("Meeting Title is required.");

      return;
    }

    if (!purpose.trim()) {
      setError("Purpose is required.");

      return;
    }

    if (participants === "" || Number(participants) <= 0) {
      setError("Participants should be greater than zero.");

      return;
    }

    setDialogOpen(true);
  }

  async function confirmBooking() {
    try {
      setLoading(true);

      const request = {
        roomId: room.id,

        bookingDate,

        startTime: startTime,

        endTime: endTime,

        title: meetingTitle,

        description: purpose,

        organizerName: localStorage.getItem("displayName"),
        organizerEmail: localStorage.getItem("email"),
        ldapUserId: localStorage.getItem("username"),
      };

      const response = await createBooking(request);

      navigate(`/booking-success/${response.bookingId}`);
    } catch (e) {
      setDialogOpen(false);

      setError("Unable to create booking.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="booking-page">
      <Typography variant="h4" gutterBottom>
        Book Meeting Room
      </Typography>

      <BookingSummary
        office={office}
        room={room}
        bookingDate={bookingDate}
        slots={slots}
        duration={durationText}
      />

      <Card className="booking-form-card">
        <CardContent>
          {error && (
            <Alert severity="error" sx={{ mb: 3 }}>
              {error}
            </Alert>
          )}

          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              gap: 3,
            }}
          >
            <Box
              sx={{
                display: "flex",
                gap: 3,
                flexWrap: "wrap",
              }}
            >
              <Box sx={{ flex: 2, minWidth: 300 }}>
                <TextField
                  fullWidth
                  label="Meeting Title"
                  value={meetingTitle}
                  onChange={(e) => setMeetingTitle(e.target.value)}
                />
              </Box>

              <Box sx={{ flex: 1, minWidth: 180 }}>
                <TextField
                  fullWidth
                  type="number"
                  label="Participants"
                  value={participants}
                  onChange={(e) => setParticipants(e.target.value)}
                />
              </Box>
            </Box>

            <TextField
              fullWidth
              multiline
              rows={4}
              label="Purpose"
              value={purpose}
              onChange={(e) => setPurpose(e.target.value)}
            />
          </Box>

          <div className="booking-buttons">
            <Button
              variant="contained"
              color="success"
              disabled={loading}
              onClick={openConfirmation}
            >
              {loading ? "Booking..." : "Book Meeting"}
            </Button>
          </div>
        </CardContent>
      </Card>

      <BookingDialog
        open={dialogOpen}
        loading={loading}
        booking={{
          office,

          room,

          bookingDate,

          startTime,

          endTime,

          duration: durationText,

          meetingTitle,

          participants,
        }}
        onCancel={() => setDialogOpen(false)}
        onConfirm={confirmBooking}
      />
    </div>
  );
}

export default BookingPage;
