/*
----------------------------------------------------

Booking Table

Reusable table for displaying bookings.

----------------------------------------------------
*/

import { useMemo, useState } from "react";

import {
  Box,
  Chip,
  IconButton,
  Stack,
  TextField,
  MenuItem,
} from "@mui/material";

import VisibilityIcon from "@mui/icons-material/Visibility";

import CancelIcon from "@mui/icons-material/Cancel";

import { DataGrid } from "@mui/x-data-grid";

import { useNavigate } from "react-router-dom";

function BookingTable({
  bookings,

  onCancel,
}) {
  const navigate = useNavigate();

  const [search, setSearch] = useState("");

  const [status, setStatus] = useState("ALL");

  const filteredRows = useMemo(() => {
    return bookings.filter((booking) => {
      const matchesSearch =
        booking.title

          .toLowerCase()

          .includes(search.toLowerCase()) ||
        booking.roomName

          .toLowerCase()

          .includes(search.toLowerCase());

      const matchesStatus = status === "ALL" || booking.status === status;

      return matchesSearch && matchesStatus;
    });
  }, [bookings, search, status]);

  const columns = [
    {
      field: "bookingDate",

      headerName: "Date",

      width: 120,
    },

    {
      field: "roomName",

      headerName: "Room",

      width: 170,
    },

    {
      field: "startTime",

      headerName: "Start",

      width: 110,
    },

    {
      field: "endTime",

      headerName: "End",

      width: 110,
    },

    {
      field: "title",

      headerName: "Meeting",

      width: 240,
    },

    {
    field: "status",
    headerName: "Status",
    width: 150,
    renderCell: (params) => {
    let color;

    switch (params.value) {
      case "ACTIVE":
        color = "success";
        break;

      case "OVERRIDDEN":
        color = "warning";
        break;

      case "CANCELLED":
        color = "error";
        break;

      default:
        color = "default";
    }

    return (
      <Chip
        label={params.value}
        color={color}
        size="small"
      />
    );
    },
    },

    {
      field: "actions",

      headerName: "Actions",

      sortable: false,

      width: 140,

      renderCell: (params) => {
        return (
          <>
            <IconButton
              color="primary"
              onClick={() => {
                navigate(`/booking/${params.row.bookingId}`);
              }}
            >
              <VisibilityIcon />
            </IconButton>

            <IconButton
              color="error"
              disabled={params.row.status === "CANCELLED" 
                || params.row.status === "OVERRIDDEN"}
              onClick={() => onCancel(params.row)}
            >
              <CancelIcon />
            </IconButton>
          </>
        );
      },
    },
  ];

  return (
    <>
      <Stack direction="row" spacing={2} sx={{ mb: 2 }}>
        <TextField
          label="Search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <TextField
          select
          label="Status"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          sx={{
            width: 200,
          }}
        >
          <MenuItem value="ALL">All</MenuItem>

          <MenuItem value="ACTIVE">Active</MenuItem>

          <MenuItem value="CANCELLED">Cancelled</MenuItem>
        </TextField>
      </Stack>

      <Box>
        <DataGrid
          rows={filteredRows}
          columns={columns}
          getRowId={(row) => row.bookingId}
          autoHeight
          pageSizeOptions={[5, 10, 20]}
          initialState={{
            pagination: {
              paginationModel: {
                pageSize: 10,
              },
            },
          }}
        />
      </Box>
    </>
  );
}

export default BookingTable;
