/*
=====================================================================

Room Management Page

Administrator Module

Features

✓ View Rooms
✓ Create Room
✓ Edit Room
✓ Delete Room

=====================================================================
*/

import { useEffect, useState } from "react";

import {
  Typography,
  Card,
  CardContent,
  Grid,
  TextField,
  MenuItem,
  Button,
  Alert,
  Snackbar,
  IconButton,
  Box,
} from "@mui/material";

import AddIcon from "@mui/icons-material/Add";

import EditIcon from "@mui/icons-material/Edit";

import DeleteIcon from "@mui/icons-material/Delete";

import { DataGrid } from "@mui/x-data-grid";

import Loading from "../components/Loading";

import RoomDialog from "../components/RoomDialog";

import DeleteConfirmationDialog from "../components/DeleteConfirmationDialog";

import { getAllOffices } from "../services/officeService";

import {
  getRoomsByOffice,
  createRoom,
  updateRoom,
  deleteRoom,
} from "../services/roomService";

import "../styles/room-management.css";

function RoomManagementPage() {
  /*
    =====================================================

    Office List

    =====================================================
    */

  const [offices, setOffices] = useState([]);

  /*
    =====================================================

    Room List

    =====================================================
    */

  const [rooms, setRooms] = useState([]);

  /*
    =====================================================

    Selected Office

    =====================================================
    */

  const [selectedOffice, setSelectedOffice] = useState("");

  /*
    =====================================================

    Selected Room

    =====================================================
    */

  const [selectedRoom, setSelectedRoom] = useState(null);

  /*
    =====================================================

    Dialogs

    =====================================================
    */

  const [roomDialog, setRoomDialog] = useState(false);

  const [deleteDialog, setDeleteDialog] = useState(false);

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
    if (!selectedOffice) {
      setRooms([]);

      return;
    }

    loadRooms();
  }, [selectedOffice]);
  /*
    =====================================================

    Load Offices

    =====================================================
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
    =====================================================

    Load Rooms

    =====================================================
    */

  async function loadRooms() {
    try {
      setLoading(true);

      setError("");

      const response = await getRoomsByOffice(selectedOffice);

      setRooms(response);
    } catch (e) {
      setError("Unable to load rooms.");
    } finally {
      setLoading(false);
    }
  }

  /*
    =====================================================

    Snackbar Helper

    =====================================================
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
    =====================================================

    Create Room

    =====================================================
    */

  function createNewRoom() {
    if (!selectedOffice) {
      showSnackbar(
        "warning",

        "Please select an office first."
      );

      return;
    }

    setSelectedRoom(null);

    setRoomDialog(true);
  }

  /*
    =====================================================

    Edit Room

    =====================================================
    */

  function editRoom(room) {
    setSelectedRoom(room);

    setRoomDialog(true);
  }

  /*
    =====================================================

    Save Room

    =====================================================
    */

  async function saveRoom(request) {
    try {
      setLoading(true);

      /*
       * Ensure Office Id is present
       */

      request.officeId = selectedOffice;
      console.log("Data:" + JSON.stringify(request));

      if (request.id) {
        await updateRoom(request.id, request);

        showSnackbar(
          "success",

          "Room updated successfully."
        );
      } else {
        await createRoom(request);

        showSnackbar(
          "success",

          "Room created successfully."
        );
      }

      setRoomDialog(false);

      setSelectedRoom(null);

      await loadRooms();
    } catch (e) {
      showSnackbar(
        "error",

        "Unable to save room."
      );
    } finally {
      setLoading(false);
    }
  }

  /*
    =====================================================

    Confirm Delete

    =====================================================
    */

  async function confirmDelete() {
    try {
      setLoading(true);

      await deleteRoom(selectedRoom.id);

      setDeleteDialog(false);

      setSelectedRoom(null);

      showSnackbar(
        "success",

        "Room deactivated successfully."
      );

      await loadRooms();
    } catch (e) {
      showSnackbar(
        "error",

        "Unable to deactivate room."
      );
    } finally {
      setLoading(false);
    }
  }

  /*
    =====================================================

    Loading Screen

    =====================================================
    */

  if (loading) {
    return <Loading message="Loading Rooms..." />;
  }
  /*
    =====================================================

    DataGrid Columns

    =====================================================
    */

  const columns = [
    {
      field: "roomName",
      headerName: "Room Name",
      flex: 1,
      minWidth: 180,
    },

    {
      field: "roomCode",
      headerName: "Room Code",
      width: 160,
    },

    {
      field: "capacity",
      headerName: "Capacity",
      width: 120,
    },

    {
      field: "floorNumber",
      headerName: "Floor",
      width: 120,
    },

    {
      field: "active",
      headerName: "Active",
      width: 140,
    },

    {
      field: "actions",
      headerName: "Actions",
      width: 120,
      sortable: false,
      filterable: false,

      renderCell: (params) => (
        <>
          <IconButton color="primary" onClick={() => editRoom(params.row)}>
            <EditIcon />
          </IconButton>

          <IconButton
            color="error"
            onClick={() => {
              setSelectedRoom(params.row);

              setDeleteDialog(true);
            }}
          >
            <DeleteIcon />
          </IconButton>
        </>
      ),
    },
  ];
  /*
    =====================================================

    UI

    =====================================================
    */

  return (
    <div className="room-management-page">
      <Typography variant="h4" gutterBottom>
        Room Management
      </Typography>

      <Typography color="text.secondary" sx={{ mb: 3 }}>
        Create, update and manage meeting rooms within an office.
      </Typography>

      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}

      <Card>
        <CardContent>
          <Grid container spacing={2} alignItems="center">
            <Box
              sx={{
                display: "flex",
                gap: 2,
                flexWrap: "wrap",
                mb: 3,
              }}
            >
              <TextField
                select
                label="Office"
                value={selectedOffice}
                onChange={(event) => setSelectedOffice(event.target.value)}
                sx={{
                  flex: 1,
                  minWidth: 320,
                }}
              >
                {offices.map((office) => (
                  <MenuItem key={office.id} value={office.id}>
                    {office.officeName}
                  </MenuItem>
                ))}
              </TextField>

              {/* Room dropdown here */}
            </Box>

            <Grid
              item
              xs={12}
              md={6}
              sx={{
                textAlign: {
                  xs: "left",

                  md: "right",
                },
              }}
            >
              <Button
                variant="contained"
                color="success"
                startIcon={<AddIcon />}
                onClick={createNewRoom}
              >
                Add Room
              </Button>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      <Card sx={{ mt: 3 }}>
        <CardContent>
          <DataGrid
            rows={rooms}
            columns={columns}
            autoHeight
            disableRowSelectionOnClick
            getRowId={(row) => row.id}
            pageSizeOptions={[
              5,

              10,

              20,
            ]}
            initialState={{
              pagination: {
                paginationModel: {
                  pageSize: 10,
                },
              },
            }}
          />
        </CardContent>
      </Card>

      <RoomDialog
        open={roomDialog}
        room={selectedRoom}
        id={selectedOffice}
        onCancel={() => {
          setRoomDialog(false);

          setSelectedRoom(null);
        }}
        onSave={saveRoom}
      />

      <DeleteConfirmationDialog
        open={deleteDialog}
        title="Deactivate Room"
        message={selectedRoom ? `Deactivate room '${selectedRoom.roomName}'?` : ""}
        loading={loading}
        onCancel={() => {
          setDeleteDialog(false);

          setSelectedRoom(null);
        }}
        onConfirm={confirmDelete}
      />
      <Snackbar
        open={snackbar}
        autoHideDuration={3000}
        anchorOrigin={{
          vertical: "bottom",

          horizontal: "right",
        }}
        onClose={(
          event,

          reason
        ) => {
          if (reason === "clickaway") {
            return;
          }

          setSnackbar(false);

          setSnackbarMessage("");

          setSnackbarSeverity("success");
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

export default RoomManagementPage;
