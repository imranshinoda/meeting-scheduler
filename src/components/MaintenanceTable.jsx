/*
=====================================================================

Maintenance Table

Purpose
-------
Displays all blocked room slots.

Used in

RoomBlockingPage

Backend

GET /api/rooms/{roomId}/bookings

=====================================================================
*/

import { Chip, IconButton, Tooltip, Box, Typography } from "@mui/material";

import { DataGrid } from "@mui/x-data-grid";

import CancelIcon from "@mui/icons-material/Cancel";

import BuildIcon from "@mui/icons-material/Build";

function MaintenanceTable({
  bookings,

  onUnblock,
}) {
  /*
    ===============================================================

    DataGrid Columns

    ===============================================================
    */

  const columns = [
    {
      field: "bookingDate",

      headerName: "Date",

      width: 130,
    },

    {
      field: "startTime",

      headerName: "Start",

      width: 120,
    },

    {
      field: "endTime",

      headerName: "End",

      width: 120,
    },

    {
      field: "roomName",

      headerName: "Room",

      width: 180,
    },

    {
      field: "reason",

      headerName: "Reason",

      flex: 1,

      minWidth: 220,

      renderCell: (params) => (
        <Typography variant="body2">
          {params.row.description || params.row.reason || "-"}
        </Typography>
      ),
    },

    {
      field: "status",

      headerName: "Status",

      width: 160,

      renderCell: () => {
        return (
          <Chip
            icon={<BuildIcon />}
            label="BLOCKED"
            color="warning"
            size="small"
          />
        );
      },
    },

    {
      field: "actions",

      headerName: "Actions",

      width: 120,

      sortable: false,

      filterable: false,

      renderCell: (params) => (
        <Tooltip title="Remove Block">
          <IconButton
            color="error"
            onClick={() => {
              onUnblock(params.row);
            }}
          >
            <CancelIcon />
          </IconButton>
        </Tooltip>
      ),
    },
  ];

  /*
    ===============================================================

    Empty State

    ===============================================================
    */

  if (bookings.length === 0) {
    return (
      <Box
        sx={{
          padding: 5,

          textAlign: "center",
        }}
      >
        <BuildIcon
          sx={{
            fontSize: 60,

            color: "#9E9E9E",

            mb: 2,
          }}
        />

        <Typography variant="h6">No Maintenance Windows</Typography>

        <Typography color="text.secondary">
          There are currently no blocked slots for the selected room.
        </Typography>
      </Box>
    );
  }

  /*
    ===============================================================

    DataGrid

    ===============================================================
    */

  return (
    <DataGrid
      rows={bookings}
      columns={columns}
      autoHeight
      disableRowSelectionOnClick
      getRowId={(row) => row.bookingId}
      pageSizeOptions={[
        5,

        10,

        20,
      ]}
      initialState={{
        pagination: {
          paginationModel: {
            pageSize: 5,
          },
        },
      }}
    />
  );
}

export default MaintenanceTable;
