import { useEffect, useState } from "react";

import {
  Card,
  CardContent,
  Typography,
  Grid,
  Box,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Alert,
  Button,
} from "@mui/material";

import BusinessIcon from "@mui/icons-material/Business";
import MeetingRoomIcon from "@mui/icons-material/MeetingRoom";
import EventIcon from "@mui/icons-material/Event";

import { DatePicker } from "@mui/x-date-pickers";

import dayjs from "dayjs";

import { useNavigate } from "react-router-dom";

import { useAuth } from "../hooks/useAuth";

import Loading from "../components/Loading";

import { getAllOffices } from "../services/officeService";
import { getRoomsByOffice } from "../services/roomService";
import { getUserBookings } from "../services/bookingHistoryService";

import "../styles/dashboard.css";

function Dashboard() {
  const auth = useAuth();

  const navigate = useNavigate();

  const [offices, setOffices] = useState([]);
  const [rooms, setRooms] = useState([]);
  /*
 * Today's bookings
 */
  const [todayBookings, setTodayBookings] = useState([]);

  /*
   * Selected Office Object
   */
  const [selectedOffice, setSelectedOffice] = useState(null);

  /*
   * Selected Room Object
   */
  const [selectedRoom, setSelectedRoom] = useState(null);

  /*
   * Booking Date
   */
  const [bookingDate, setBookingDate] = useState(dayjs());

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");

  /*
   * Load offices when page loads.
   */
  useEffect(() => {
    loadDashboard();
  }, []);

 async function loadDashboard() {

    setLoading(true);

    try {

        await Promise.all([

            loadOffices(),

            loadTodayBookings()

        ]);

    }
    finally {

        setLoading(false);

    }

}

async function loadTodayBookings() {

    try {

        const bookings =
            await getUserBookings(
                auth.username
            );

        const today =
            dayjs().format("YYYY-MM-DD");

        const filtered =
            bookings.filter(

                booking =>

                    booking.bookingDate === today &&
                    booking.status === "ACTIVE"

            );

        filtered.sort(

            (a,b)=>

                a.startTime.localeCompare(

                    b.startTime

                )

        );

        setTodayBookings(filtered);

    }
    catch(e){

        console.error(e);

    }

}

  async function loadOffices() {
    try {
      setLoading(true);

      const response = await getAllOffices();

      setOffices(
        response.filter(office => office.active === true)
      );
    } catch (e) {
      setError("Unable to load offices.");
    } finally {
      setLoading(false);
    }
  }

  async function officeChanged(event) {
    const officeId = event.target.value;

    /*
     * Entire Office Object
     */
    const office = offices.find((item) => item.id === officeId);

    setSelectedOffice(office);

    setSelectedRoom(null);

    setRooms([]);

    try {
      setLoading(true);

      const response = await getRoomsByOffice(officeId);
      setRooms(
        response.filter(room => room.active === true)
      );

    } catch (e) {
      setError("Unable to load rooms.");
    } finally {
      setLoading(false);
    }
  }

  function handleContinue() {
    setError("");

    if (!selectedOffice) {
      setError("Please select an Office.");
      return;
    }

    if (!selectedRoom) {
      setError("Please select a Meeting Room.");
      return;
    }

    if (!bookingDate) {
      setError("Please select booking date.");
      return;
    }

    navigate("/availability", {
      state: {
        office: selectedOffice,
        room: selectedRoom,
        bookingDate: bookingDate.format("YYYY-MM-DD"),
      },
    });
  }

  if (loading) {
    return <Loading message="Loading Offices..." />;
  }

  return (
    <div className="dashboard-page">
      <Typography variant="h4" className="dashboard-title">
        Dashboard
      </Typography>

      {/* Statistics */}

      <Grid container spacing={3} className="stats-container">
        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Box className="stats-box">
                <div>
                  <Typography variant="h6">Offices</Typography>

                  <Typography variant="h4">{offices.length}</Typography>
                </div>

                <BusinessIcon color="success" fontSize="large" />
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Box className="stats-box">
                <div>
                  <Typography variant="h6">Rooms</Typography>

                  <Typography variant="h4">{rooms.length}</Typography>
                </div>

                <MeetingRoomIcon color="success" fontSize="large" />
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Box className="stats-box">
                <div>
                  <Typography variant="h6">Today's Booking</Typography>

                  <Typography variant="h4">{todayBookings.length}</Typography>
                </div>

                <EventIcon color="success" fontSize="large" />
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <Card className="booking-card">
        <CardContent>
          <Typography variant="h5">Welcome {auth.username}</Typography>

          <Typography sx={{ mb: 3 }}>Book a meeting room</Typography>

          {error && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {error}
            </Alert>
          )}

          <Box sx={{
                display:"flex",
                gap:3,
                flexWrap:"wrap",
                mt:4
              }}
          >
            {/* Office */}
            <Box
              sx={{
                flex: "1 1 300px",
                minWidth: 300
              }}
            >
              <FormControl fullWidth size="medium">
                <InputLabel>Office</InputLabel>

                <Select
                  value={selectedOffice ? selectedOffice.id : ""}
                  label="Office"
                  onChange={officeChanged}
                >
                  {offices.map((office) => (
                    <MenuItem key={office.id} value={office.id}>
                      {office.officeName}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Box>

            {/* Meeting Room */}
            <Box
              sx={{
                flex: "1 1 300px",
                minWidth: 300
              }}
            >
              <FormControl fullWidth size="medium">
                <InputLabel>Meeting Room</InputLabel>

                <Select
                  value={selectedRoom ? selectedRoom.id : ""}
                  label="Meeting Room"
                  disabled={!selectedOffice}
                  onChange={(event) => {
                    const room = rooms.find(
                      (item) => item.id === event.target.value
                    );

                    setSelectedRoom(room);
                  }}
                >
                  {rooms.map((room) => (
                    <MenuItem key={room.id} value={room.id}>
                      {room.roomName} ({room.capacity} Seats)
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Box>

            {/* Booking Date */}
            <Grid item xs={12} md={6}>
              <DatePicker
                label="Booking Date"
                value={bookingDate}
                disablePast
                onChange={setBookingDate}
                slotProps={{
                  textField: {
                    fullWidth: true,
                  },
                }}
              />
            </Grid>
          </Box>

          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              mt: 4,
            }}
          >
            <Button
              variant="contained"
              color="success"
              size="large"
              onClick={handleContinue}
            >
              Continue
            </Button>
          </Box>
        </CardContent>
      </Card>
    </div>
  );
}

export default Dashboard;