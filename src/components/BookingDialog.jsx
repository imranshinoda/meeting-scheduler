/*
----------------------------------------------------

Booking Confirmation Dialog

Shown before booking API is invoked.

----------------------------------------------------
*/

import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Typography,
  Button,
  Box,
} from "@mui/material";

function BookingDialog({ open, booking, onCancel, onConfirm, loading }) {
  if (!booking) {
    return null;
  }

  return (
    <Dialog open={open} maxWidth="sm" fullWidth>
      <DialogTitle>Confirm Booking</DialogTitle>

      <DialogContent>
        <Typography sx={{ mb: 3 }}>
          Please verify the booking details.
        </Typography>

        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: 2,
          }}
        >
          <Box sx={{ display: "flex" }}>
            <Typography
              sx={{
                width: 170,
                fontWeight: 600,
                color: "text.secondary",
              }}
            >
              Office
            </Typography>

            <Typography>{booking.office.officeName}</Typography>
          </Box>

          <Box sx={{ display: "flex" }}>
            <Typography
              sx={{
                width: 170,
                fontWeight: 600,
                color: "text.secondary",
              }}
            >
              Room
            </Typography>

            <Typography>{booking.room.roomName}</Typography>
          </Box>

          <Box sx={{ display: "flex" }}>
            <Typography
              sx={{
                width: 170,
                fontWeight: 600,
                color: "text.secondary",
              }}
            >
              Date
            </Typography>

            <Typography>{booking.bookingDate}</Typography>
          </Box>

          <Box sx={{ display: "flex" }}>
            <Typography
              sx={{
                width: 170,
                fontWeight: 600,
                color: "text.secondary",
              }}
            >
              Time
            </Typography>

            <Typography>
              {booking.startTime} - {booking.endTime}
            </Typography>
          </Box>

          <Box sx={{ display: "flex" }}>
            <Typography
              sx={{
                width: 170,
                fontWeight: 600,
                color: "text.secondary",
              }}
            >
              Duration
            </Typography>

            <Typography>{booking.duration}</Typography>
          </Box>

          <Box sx={{ display: "flex" }}>
            <Typography
              sx={{
                width: 170,
                fontWeight: 600,
                color: "text.secondary",
              }}
            >
              Meeting Title
            </Typography>

            <Typography>{booking.meetingTitle}</Typography>
          </Box>

          <Box sx={{ display: "flex" }}>
            <Typography
              sx={{
                width: 170,
                fontWeight: 600,
                color: "text.secondary",
              }}
            >
              Participants
            </Typography>

            <Typography>{booking.participants}</Typography>
          </Box>
        </Box>
      </DialogContent>

      <DialogActions>
        <Button onClick={onCancel} color="inherit">
          Cancel
        </Button>

        <Button
          variant="contained"
          color="success"
          onClick={onConfirm}
          disabled={loading}
        >
          {loading ? "Booking..." : "Confirm Booking"}
        </Button>
      </DialogActions>
    </Dialog>
  );
}

export default BookingDialog;
