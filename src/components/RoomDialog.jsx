/*
----------------------------------------------------

Room Dialog

Used for

✔ Add Room

✔ Edit Room

----------------------------------------------------
*/

import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Grid,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem
} from "@mui/material";

import { useEffect, useState } from "react";

function RoomDialog({
  open,

  title,

  room,

  officeId,

  onCancel,

  onSave,
}) {
  const [roomName, setRoomName] = useState("");

  const [capacity, setCapacity] = useState("");

  const [roomCode, setRoomCode] = useState("");

  const [floorNumber, setFloorNumber] = useState("");

  const [active, setActive] = useState(true);

  useEffect(() => {
    if (room) {
      setRoomName(room.roomName);

      setCapacity(room.capacity);

      setRoomCode(room.roomCode);

      setFloorNumber(room.floorNumber);

      setActive(room.active ?? true);

    } else {
      setRoomName("");

      setCapacity("");

      setRoomCode("");

      setFloorNumber("");

      setActive(true);

    }
  }, [room]);

  function save() {
    onSave({
      officeId,

      id: room?.id,

      roomName,

      capacity: Number(capacity),

      roomCode, 

      floorNumber,

      active
    });
  }

  return (
    <Dialog open={open} fullWidth maxWidth="sm">
      <DialogTitle>{title}</DialogTitle>

      <DialogContent>
        <Grid container spacing={3} sx={{ mt: 1 }}>
          <Grid item xs={12}>
            <TextField
              label="Room Name"
              value={roomName}
              fullWidth
              onChange={(e) => setRoomName(e.target.value)}
            />
          </Grid>

          <Grid item xs={12}>
            <TextField
              label="Room Code"
              fullWidth
              value={roomCode}
              onChange={(e) => setRoomCode(e.target.value)}
            />
          </Grid>

          <Grid item xs={12}>
            <TextField
              label="Capacity"
              type="number"
              fullWidth
              value={capacity}
              onChange={(e) => setCapacity(e.target.value)}
            />
          </Grid>

          <Grid item xs={12}>
            <TextField
              label="Floor"
              type="number"
              fullWidth
              value={floorNumber}
              onChange={(e) => setFloorNumber(e.target.value)}
            />
          </Grid>

                    <Grid item xs={12} md={6}>
                      <FormControl fullWidth>
                        <InputLabel>Active</InputLabel>
          
                      <Select
                        value={active}
                        label="Active"
                        onChange={(e) => setActive(e.target.value)}
                      >
                      <MenuItem value={true}>Active</MenuItem>
          
                      <MenuItem value={false}>Inactive</MenuItem>
                      </Select>
                      </FormControl>
                    </Grid>

        </Grid>
      </DialogContent>

      <DialogActions>
        <Button onClick={onCancel}>Cancel</Button>

        <Button variant="contained" onClick={save}>
          Save
        </Button>
      </DialogActions>
    </Dialog>
  );
}

export default RoomDialog;
