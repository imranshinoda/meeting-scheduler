/*
------------------------------------------------------------

Availability Page

Receives

Office

Room

Booking Date

from Dashboard

Calls

GET /api/rooms/{roomId}/available-slots

------------------------------------------------------------
*/

import { useLocation, Navigate } from "react-router-dom";

import { useEffect, useState } from "react";

import {
  Card,
  CardContent,
  Typography,
  Alert,
  Grid,
  Box,
  Button,
} from "@mui/material";

import Loading from "../components/Loading";

import { getAvailableSlots } from "../services/availabilityService";

import "../styles/availability.css";

import BookingSummary from "../components/BookingSummary";

import SlotCard from "../components/SlotCard";

import { useNavigate } from "react-router-dom";

function AvailabilityPage() {
  /*
  ---------------------------------------

  Receive Dashboard Data

  ---------------------------------------
  */

  const location = useLocation();

  const navigate = useNavigate();

  /*
  User directly opened URL

  without Dashboard.

  */

  if (!location.state) {
    return <Navigate to="/dashboard" replace />;
  }

  const { office, room, bookingDate } = location.state;

  /*
  ---------------------------------------
  */

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");

  const [slots, setSlots] = useState([]);

  const [selectedSlots, setSelectedSlots] = useState([]);

  /*
  ---------------------------------------

  Load Slots

  ---------------------------------------
  */

  useEffect(() => {
    loadSlots();
  }, []);

  async function loadSlots() {
    try {
      setLoading(true);

      setError("");

      const response = await getAvailableSlots(room.id, bookingDate);

      setSlots(response);
    } catch (e) {
      setError("Unable to load available slots.");
    } finally {
      setLoading(false);
    }
  }

  /*
---------------------------------------

Slot Helpers

---------------------------------------
*/

  function getSlotIndex(slot) {
    return slots.findIndex(
      (s) => s.startTime === slot.startTime && s.endTime === slot.endTime
    );
  }

  function isSelected(slot) {
    return selectedSlots.some(
      (s) => s.startTime === slot.startTime && s.endTime === slot.endTime
    );
  }

  function areContinuous(firstSlot, secondSlot) {
    return firstSlot.endTime === secondSlot.startTime;
  }

  /*
---------------------------------------

Slot Selection

---------------------------------------
*/

  function selectSlot(slot) {
    setError("");

    /*
    ------------------------
    First Selection
    ------------------------
    */

    if (selectedSlots.length === 0) {
      setSelectedSlots([slot]);

      return;
    }

    /*
    ------------------------
    Already Selected
    ------------------------
    */

    if (isSelected(slot)) {
      /*
        Clicking an already selected slot
        clears the entire selection.
        */

      setSelectedSlots([]);

      return;
    }

    const firstIndex = getSlotIndex(selectedSlots[0]);

    const lastIndex = getSlotIndex(selectedSlots[selectedSlots.length - 1]);

    const clickedIndex = getSlotIndex(slot);

    /*
    ------------------------

    Extend Forward

    ------------------------
    */

    if (clickedIndex === lastIndex + 1 &&
      areContinuous(selectedSlots[selectedSlots.length - 1], slot)
    ) {
      setSelectedSlots([...selectedSlots, slot]);
      return;
    }

    /*
    ------------------------

    Extend Backward

    ------------------------
    */

    if (clickedIndex === firstIndex - 1 &&
      areContinuous(slot, selectedSlots[0])
    ) {
      setSelectedSlots([slot, ...selectedSlots]);
      return;
    }

    /*
    ------------------------

    Invalid Selection

    ------------------------
    */

    setError("Please select continuous slots only.");
  }

  /*
  ---------------------------------------

  Continue Booking

  ---------------------------------------
  */

  function continueBooking() {
    if (selectedSlots.length === 0) {
      setError("Please select a meeting slot.");
      return;
    }

    navigate("/booking", {
      state: {
        office,
        room,
        bookingDate,
        slots: selectedSlots,
      },
    });
  }

  /*
  ---------------------------------------
  */

  if (loading) {
    return <Loading message="Loading available slots..." />;
  }

  return (
    <div className="availability-page">
      <Typography variant="h4" gutterBottom>
        Room Availability
      </Typography>

      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}

      {/* Summary */}

      <BookingSummary office={office} room={room} bookingDate={bookingDate} />

      {/* Slots */}

      <Card className="slot-card">
        <CardContent>
          <Typography variant="h6" gutterBottom>
            Available Slots
          </Typography>

          <Grid container spacing={2}>
            {slots.map((slot, index) => {
              const key = `${slot.startTime}-${slot.endTime}`;

              return (
                <Grid item xs={12} sm={6} md={4} lg={3} key={key}>
                  <SlotCard
                    slot={slot}
                    selected={isSelected(slot)}
                    onClick={() => {
                      selectSlot(slot);
                    }}
                  />
                </Grid>
              );
            })}
          </Grid>
        </CardContent>
      </Card>

      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
        }}
      >
        <Button
          variant="contained"
          color="success"
          size="large"
          onClick={continueBooking}
          disabled={selectedSlots.length === 0}
          sx={{
            mt: 4,
            width: 220,
            height: 48,
          }}
        >
          Continue Booking
        </Button>
      </Box>
    </div>
  );
}

export default AvailabilityPage;
