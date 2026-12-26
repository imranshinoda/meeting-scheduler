import { useEffect, useState } from "react";

import {
  Typography,
  Card,
  CardContent,
  Box,
  TextField,
  MenuItem,
  Button,
  Alert,
  Snackbar,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
} from "@mui/material";

import AddCircleIcon from "@mui/icons-material/AddCircle";

import Loading from "../components/Loading";
import RoomBlockDialog from "../components/RoomBlockDialog";
import MaintenanceTable from "../components/MaintenanceTable";

import { getAllOffices } from "../services/officeService";
import { getRoomsByOffice } from "../services/roomService";
import {
  blockRoom,
  adminCancelBooking,
} from "../services/adminService";
import { getRoomBookings } from "../services/bookingService";

import { useAuth } from "../hooks/useAuth";

import "../styles/room-blocking.css";

function RoomBlockingPage() {
  const auth = useAuth();

  const [offices, setOffices] = useState([]);

  const [rooms, setRooms] = useState([]);

  const [selectedOffice, setSelectedOffice] = useState("");

  const [selectedRoom, setSelectedRoom] = useState("");

  const [blockedSlots, setBlockedSlots] = useState([]);

  /*
  =======================================================

  Selected Maintenance Booking

  Used while unblocking.

  =======================================================
  */

  const [selectedBooking, setSelectedBooking] =
    useState(null);

  /*
  =======================================================

  Confirmation Dialog

  =======================================================
  */

  const [confirmDialog, setConfirmDialog] =
    useState(false);

  const [dialogOpen, setDialogOpen] = useState(false);

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");

  const [snackbar, setSnackbar] = useState(false);

  const [snackbarMessage, setSnackbarMessage] =
    useState("");

  const [snackbarSeverity, setSnackbarSeverity] =
    useState("success");

  useEffect(() => {
    loadOffices();
  }, []);

  useEffect(() => {
    if (selectedOffice === "") {
      return;
    }

    loadRooms();
  }, [selectedOffice]);

  useEffect(() => {
    if (selectedRoom === "") {
      return;
    }

    loadBlockedSlots();
  }, [selectedRoom]);

  /*
  =======================================================

  Load Offices

  =======================================================
  */

  async function loadOffices() {
    try {
      setLoading(true);

      setError("");

      const response = await getAllOffices();

      setOffices(response);
    } catch (e) {
      setError("Unable to load offices.");
    } finally {
      setLoading(false);
    }
  }

  /*
  =======================================================

  Load Rooms

  =======================================================
  */

  async function loadRooms() {
    try {
      setLoading(true);

      setError("");

      const response =
        await getRoomsByOffice(selectedOffice);

      setRooms(response);

      setSelectedRoom("");

      setBlockedSlots([]);
    } catch (e) {
      setError("Unable to load meeting rooms.");
    } finally {
      setLoading(false);
    }
  }

  /*
  =======================================================

  Maintenance Booking Filter

  =======================================================
  */

  function isMaintenanceBooking(booking) {
    return (
      booking.status === "BLOCKED" ||
      booking.status === "MAINTENANCE"
    );
  }

  /*
  =======================================================

  Load Blocked Slots

  =======================================================
  */

  async function loadBlockedSlots() {
    try {
      setLoading(true);

      setError("");

      const today = new Date()
        .toISOString()
        .substring(0, 10);

      const response = await getRoomBookings(
        selectedRoom,
        today
      );

      const blocked = response.filter((booking) =>
        isMaintenanceBooking(booking)
      );

      setBlockedSlots(blocked);
    } catch (e) {
      setError("Unable to load room blocks.");
    } finally {
      setLoading(false);
    }
  }

  /*
  =======================================================

  Reusable Snackbar

  =======================================================
  */

  function showSnackbar(
    severity,
    message
  ) {
    setSnackbarSeverity(severity);

    setSnackbarMessage(message);

    setSnackbar(true);
  }

  /*
  =======================================================

  Open Block Dialog

  =======================================================
  */

  function openBlockDialog() {
    if (!selectedRoom) {
      showSnackbar(
        "warning",
        "Please select a meeting room."
      );

      return;
    }

    setDialogOpen(true);
  }

  /*
  =======================================================

  Save Room Block

  =======================================================
  */

  async function saveRoomBlock(request) {
    try {
      setLoading(true);

      setDialogOpen(false);

      await blockRoom(request);

      showSnackbar(
        "success",
        "Room blocked successfully."
      );

      await refreshCurrentRoom();
    } catch (e) {
      showSnackbar(
        "error",
        "Unable to block room."
      );
    } finally {
      setLoading(false);
    }
  }

  /*
  =======================================================

  Refresh Current Room

  =======================================================
  */

  async function refreshCurrentRoom() {
    if (selectedRoom) {
      await loadBlockedSlots();
    }
  }

  /*
  =======================================================

  Close Confirmation Dialog

  =======================================================
  */

  function closeConfirmationDialog() {
    setConfirmDialog(false);

    setSelectedBooking(null);
  }

  /*
  =======================================================

  Open Confirmation Dialog

  =======================================================
  */

  function cancelBlockedSlot(booking) {
    setSelectedBooking(booking);

    setConfirmDialog(true);
  }

  /*
  =======================================================

  Confirm Unblock

  POST /admin/booking/cancel

  =======================================================
  */

  async function confirmUnblock() {
    if (!selectedBooking) {
      return;
    }

    try {
      setLoading(true);

      setError("");

      await adminCancelBooking({
        bookingId: selectedBooking.bookingId,

        adminUserId:
          auth.ldapUserId || auth.username,

        remarks:
          "Room maintenance completed.",
      });
            setConfirmDialog(false);

      setSelectedBooking(null);

      showSnackbar(
        "success",
        "Room successfully unblocked."
      );

      await refreshCurrentRoom();
    } catch (error) {
      console.error(error);

      setConfirmDialog(false);

      showSnackbar(
        "error",
        "Unable to unblock room."
      );
    } finally {
      setLoading(false);
    }
  }

  /*
  =======================================================

  Loading Screen

  =======================================================
  */

  if (loading) {
    return <Loading message="Loading..." />;
  }

  /*
  =======================================================

  UI

  =======================================================
  */

  return (
    <div className="room-blocking-page">
      <Typography variant="h4" gutterBottom>
        Room Maintenance Scheduler
      </Typography>

      <Typography color="text.secondary" sx={{ mb: 3 }}>
        Create temporary maintenance windows and manage
        existing room blocks.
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
      onChange={(e) => setSelectedOffice(e.target.value)}
      sx={{
        flex: "1 1 320px",
        minWidth: 300,
      }}
    >
      {offices.map((office) => (
        <MenuItem
          key={office.id}
          value={office.id}
        >
          {office.officeName}
        </MenuItem>
      ))}
    </TextField>

    {/* Meeting Room */}
    <TextField
      select
      label="Meeting Room"
      value={selectedRoom}
      onChange={(e) => setSelectedRoom(e.target.value)}
      disabled={rooms.length === 0}
      sx={{
        flex: "1 1 320px",
        minWidth: 300,
      }}
    >
      {rooms.map((room) => (
        <MenuItem
          key={room.id}
          value={room.id}
        >
          {room.roomName}
        </MenuItem>
      ))}
    </TextField>

    {/* Block Button */}
    <Button
      variant="contained"
      color="warning"
      startIcon={<AddCircleIcon />}
      onClick={openBlockDialog}
      sx={{
        minWidth: 140,
        height: 56,
        flexShrink: 0,
      }}
    >
      Block
    </Button>
  </Box>
</CardContent>
      </Card>

      <Card sx={{ mt: 4 }}>
        <CardContent>
          <Typography
            variant="h6"
            gutterBottom
          >
            Existing Maintenance Windows
          </Typography>

          <MaintenanceTable
            bookings={blockedSlots}
            onUnblock={cancelBlockedSlot}
          />
        </CardContent>
      </Card>

      <Dialog
        open={confirmDialog}
        maxWidth="xs"
        fullWidth
      >
        <DialogTitle>
          Remove Maintenance Window
        </DialogTitle>

        <DialogContent>
          <DialogContentText>
            Are you sure you want to remove this
            maintenance window?
          </DialogContentText>

          {selectedBooking && (
            <>
              <Typography sx={{ mt: 2 }}>
                <b>Room :</b>{" "}
                {selectedBooking.roomName}
              </Typography>

              <Typography>
                <b>Date :</b>{" "}
                {selectedBooking.bookingDate}
              </Typography>

              <Typography>
                <b>Time :</b>{" "}
                {selectedBooking.startTime}
                {" - "}
                {selectedBooking.endTime}
              </Typography>
            </>
          )}
        </DialogContent>

        <DialogActions>
          <Button
            onClick={closeConfirmationDialog}
          >
            Cancel
          </Button>

          <Button
            color="error"
            variant="contained"
            onClick={confirmUnblock}
          >
            Remove Block
          </Button>
        </DialogActions>
      </Dialog>

      <RoomBlockDialog
        open={dialogOpen}
        room={rooms.find(
          (room) =>
            room.id === selectedRoom
        )}
        onCancel={() => {
          setDialogOpen(false);
        }}
        onSave={saveRoomBlock}
      />

      <Snackbar
        open={snackbar}
        autoHideDuration={3000}
        onClose={(event, reason) => {
          if (reason === "clickaway") {
            return;
          }

          setSnackbar(false);
        }}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "right",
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

export default RoomBlockingPage;