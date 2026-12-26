/*
=====================================================================

Office Dialog

Purpose
-------
Create / Edit Office

Used By
-------
OfficeManagementPage

Supports

✓ Add Office
✓ Edit Office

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
  Alert,
  FormControl,
  InputLabel,
  Select,
  MenuItem
} from "@mui/material";

function OfficeDialog({
  open,

  office,

  onCancel,

  onSave,
}) {
  /*
    =====================================================

    Form State

    =====================================================
    */

  const [officeName, setOfficeName] = useState("");

  const [officeCode, setOfficeCode] = useState("");

  const [city, setCity] = useState("");

  const [state, setState] = useState("");

  const [address, setAddress] = useState("");

  const [active, setActive] = useState(true);

  const [error, setError] = useState("");

  /*
    =====================================================

    Load Existing Office

    =====================================================
    */

  useEffect(() => {
    if (!open) {
      return;
    }

    if (office) {

      setOfficeName(office.officeName || "");

      setOfficeCode(office.officeCode || "");

      setCity(office.city || "");

      setState(office.state || "");

      setAddress(office.address || "");

      setActive(office.active ?? true);
    } else {

      setOfficeName("");

      setOfficeCode("");

      setCity("");

      setState("");

      setAddress("");

      setActive(true);
    }

    setError("");
  }, [open, office]);

  /*
    =====================================================

    Validation

    =====================================================
    */

  function validate() {
    if (officeName.trim() === "") {
      setError("Office Name is required.");

      return false;
    }

    if (officeCode.trim() === "") {
      setError("Office Code is required.");

      return false;
    }

    if (city.trim() === "") {
      setError("City is required.");

      return false;
    }

    if (state.trim() === "") {
      setError("State is required.");

      return false;
    }

    return true;
  }

  /*
    =====================================================

    Save

    =====================================================
    */

  function saveOffice() {
    if (!validate()) {
      return;
    }

    const request = {
      officeId: office?.id,

      officeName: officeName.trim(),

      officeCode: officeCode.trim(),

      city: city.trim(),
      state: state.trim(),

      address: address.trim(),

      active: active
    };

    onSave(request);
  }

  /*
    =====================================================

    UI

    =====================================================
    */

  return (
    <Dialog open={open} maxWidth="sm" fullWidth>
      <DialogTitle>{office ? "Edit Office" : "Add Office"}</DialogTitle>

      <DialogContent>
        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}

        <Grid container spacing={3} sx={{ mt: 1 }}>
          <Grid item xs={12}>
            <TextField
              fullWidth
              label="Office Name"
              value={officeName}
              onChange={(e) => {
                setOfficeName(e.target.value);
              }}
            />
          </Grid>

          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              label="Office Code"
              value={officeCode}
              onChange={(e) => {
                setOfficeCode(e.target.value);
              }}
            />
          </Grid>

          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              label="City"
              value={city}
              onChange={(e) => {
                setCity(e.target.value);
              }}
            />
          </Grid>

          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              label="State"
              value={state}
              onChange={(e) => {
                setState(e.target.value);
              }}
            />
          </Grid>

          <Grid item xs={12}>
            <TextField
              fullWidth
              multiline
              rows={3}
              label="Address"
              value={address}
              onChange={(e) => {
                setAddress(e.target.value);
              }}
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

        <Button variant="contained" color="success" onClick={saveOffice}>
          {office ? "Update Office" : "Create Office"}
        </Button>
      </DialogActions>
    </Dialog>
  );
}

export default OfficeDialog;
