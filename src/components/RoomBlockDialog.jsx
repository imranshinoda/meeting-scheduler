/*
=====================================================================

Room Block Dialog

Purpose
-------
Allows an Administrator to create a Room Blocking window.

Backend API

POST /admin/room/block

Request

{
    roomId,
    blockDate,
    startTime,
    endTime,
    reason,
    adminUserId
}

This dialog is reused from the Room Blocking page.

=====================================================================
*/

import { useEffect, useState } from "react";

import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Grid,
  TextField,
  Button,
  Typography,
  Alert,
} from "@mui/material";

import { DatePicker, TimePicker } from "@mui/x-date-pickers";

import dayjs from "dayjs";

import { useAuth } from "../hooks/useAuth";

function RoomBlockDialog({
  open,

  room,

  onCancel,

  onSave,
}) {
  /*
    =========================================================

    Logged in Administrator

    =========================================================
    */

  const auth = useAuth();

  /*
    =========================================================

    Form State

    =========================================================
    */

  const [blockDate, setBlockDate] = useState(dayjs());

  const [startTime, setStartTime] = useState(
    dayjs()
      .hour(9)

      .minute(0)
  );

  const [endTime, setEndTime] = useState(
    dayjs()
      .hour(9)

      .minute(30)
  );

  const [reason, setReason] = useState("");

  const [error, setError] = useState("");

  /*
    =========================================================

    Reset dialog whenever opened

    =========================================================
    */

  useEffect(() => {
    if (!open) {
      return;
    }

    setBlockDate(dayjs());

    setStartTime(
      dayjs()
        .hour(9)

        .minute(0)
    );

    setEndTime(
      dayjs()
        .hour(9)

        .minute(30)
    );

    setReason("");

    setError("");
  }, [open]);

  /*
    =========================================================

    Validation

    =========================================================
    */

  function validate() {
    if (!room) {
      setError("Please select a room.");

      return false;
    }

    if (!blockDate) {
      setError("Please select block date.");

      return false;
    }

    if (!startTime) {
      setError("Please select start time.");

      return false;
    }

    if (!endTime) {
      setError("Please select end time.");

      return false;
    }

    if (endTime.isBefore(startTime) || endTime.isSame(startTime)) {
      setError("End time must be after Start time.");

      return false;
    }

    if (reason.trim().length === 0) {
      setError("Reason is required.");

      return false;
    }

    return true;
  }

  /*
    =========================================================

    Save

    =========================================================
    */

  function save() {
    if (!validate()) {
      return;
    }

    /*
     * Build Request DTO
     */

    const request = {
      roomId: room.id,

      blockDate: blockDate.format("YYYY-MM-DD"),

      startTime: startTime.format("HH:mm"),

      endTime: endTime.format("HH:mm"),

      reason: reason.trim(),

      /*
       * NOTE
       *
       * Later, after REAL LDAP/JWT,
       * backend should derive this
       * automatically.
       */

      adminUserId: auth.ldapUserId || auth.username,
    };

    onSave(request);
  }

  /*
    =========================================================

    UI

    =========================================================
    */

  return (
    <Dialog open={open} maxWidth="sm" fullWidth>
      <DialogTitle>Block Meeting Room</DialogTitle>

      <DialogContent>
        <Typography
          sx={{
            mb: 3,
          }}
        >
          Create a temporary maintenance / blocking window.
        </Typography>

        {error && (
          <Alert
            severity="error"
            sx={{
              mb: 3,
            }}
          >
            {error}
          </Alert>
        )}

        <Grid container spacing={3}>
          <Grid item xs={12}>
            <TextField
              fullWidth
              label="Meeting Room"
              value={room ? room.roomName : ""}
              InputProps={{
                readOnly: true,
              }}
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <DatePicker
              label="Block Date"
              value={blockDate}
              onChange={(value) => {
                setBlockDate(value);
              }}
              slotProps={{
                textField: {
                  fullWidth: true,
                },
              }}
            />
          </Grid>

          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              label="Administrator"
              value={auth.ldapUserId || auth.username}
              InputProps={{
                readOnly: true,
              }}
            />
          </Grid>

          <Grid item xs={12} md={6}>
            <TimePicker
              label="Start Time"
              value={startTime}
              onChange={(value) => {
                setStartTime(value);
              }}
              slotProps={{
                textField: {
                  fullWidth: true,
                },
              }}
            />
          </Grid>

          <Grid item xs={12} md={6}>
            <TimePicker
              label="End Time"
              value={endTime}
              onChange={(value) => {
                setEndTime(value);
              }}
              slotProps={{
                textField: {
                  fullWidth: true,
                },
              }}
            />
          </Grid>

          <Grid item xs={12}>
            <TextField
              fullWidth
              multiline
              rows={4}
              label="Reason"
              placeholder="Example: Projector Maintenance"
              value={reason}
              onChange={(e) => {
                setReason(e.target.value);
              }}
            />
          </Grid>
        </Grid>
      </DialogContent>

      <DialogActions>
        <Button color="inherit" onClick={onCancel}>
          Cancel
        </Button>

        <Button variant="contained" color="warning" onClick={save}>
          Block Room
        </Button>
      </DialogActions>
    </Dialog>
  );
}

export default RoomBlockDialog;
