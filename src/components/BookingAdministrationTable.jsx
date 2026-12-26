/*
=====================================================================

Booking Administration Table

Purpose
-------
Displays all bookings for the selected office.

Features

✔ Search
✔ View Booking
✔ Override Booking
✔ Cancel Booking

=====================================================================
*/

import { DataGrid } from "@mui/x-data-grid";

import { Box, Chip, IconButton, Tooltip, Typography } from "@mui/material";

import VisibilityIcon from "@mui/icons-material/Visibility";

import EditIcon from "@mui/icons-material/Edit";

import CancelIcon from "@mui/icons-material/Cancel";

function BookingAdministrationTable({
  bookings,

  searchText,

  onOverride,

}) {
  /*
    =====================================================

    Search Filter

    =====================================================
    */

  const filteredBookings = bookings.filter((booking) => {
    if (!searchText) {
      return true;
    }

    const search = searchText.toLowerCase();

    return (
      booking.roomName

        ?.toLowerCase()

        .includes(search) ||
      booking.title

        ?.toLowerCase()

        .includes(search) ||
      booking.organizerName

        ?.toLowerCase()

        .includes(search) ||
      booking.organizerEmail

        ?.toLowerCase()

        .includes(search) ||
      booking.status

        ?.toLowerCase()

        .includes(search)
    );
  });

  /*
    =====================================================

    Status Chip

    =====================================================
    */

  function renderStatus(status) {
    switch (status) {
      case "ACTIVE":
        return <Chip label="ACTIVE" color="success" size="small" />;

      case "CANCELLED":
        return <Chip label="CANCELLED" color="error" size="small" />;

      case "BLOCKED":
        return <Chip label="BLOCKED" color="warning" size="small" />;

      default:
        return <Chip label={status} size="small" />;
    }
  }

  /*
    =====================================================

    DataGrid Columns

    =====================================================
    */

  const columns = [
    {
      field: "roomName",

      headerName: "Room",

      width: 90,
    },

    {
      field: "title",

      headerName: "Meeting",

      flex: 1,

      minWidth: 180,
    },

    {
      field: "organizerName",

      headerName: "Organizer",

      width: 160,
    },

    {
      field: "bookingDate",

      headerName: "Date",

      width: 110,
    },

    {
      field: "startTime",

      headerName: "Start",

      width: 90,
    },

    {
      field: "endTime",

      headerName: "End",

      width: 90,
    },

    {
      field: "status",

      headerName: "Status",

      width: 120,

      renderCell: (params) => {
        return renderStatus(params.value);
      },
    },

    {
      field: "actions",

      headerName: "Actions",

      width: 150,

      sortable: false,

      filterable: false,

      renderCell: (params) => (
        <>
          <Tooltip title="Override Booking">
            <IconButton
              color="warning"
              onClick={() => {
                onOverride(params.row);
              }}
            >
              <EditIcon />
            </IconButton>
          </Tooltip>
        </>
      ),
    },
  ];

  /*
    =====================================================

    Empty State

    =====================================================
    */

  if (filteredBookings.length === 0) {
    return (
      <Box
        sx={{
          padding: 5,

          textAlign: "center",
        }}
      >
        <Typography variant="h6">No Bookings Found</Typography>

        <Typography color="text.secondary">
          No bookings match the selected filters.
        </Typography>
      </Box>
    );
  }

  /*
    =====================================================

    DataGrid

    =====================================================
    */

  return (
    <DataGrid
      rows={filteredBookings}
      columns={columns}
      autoHeight
      disableRowSelectionOnClick
      getRowId={(row) => row.bookingId}
      pageSizeOptions={[
        5,

        10,

        20,

        50,
      ]}
      initialState={{
        pagination: {
          paginationModel: {
            pageSize: 10,
          },
        },
      }}
    />
  );
}

export default BookingAdministrationTable;
