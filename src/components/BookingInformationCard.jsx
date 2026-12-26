/*
--------------------------------------------------

Booking Information Card

Reusable component for

Booking Details

Admin View

--------------------------------------------------
*/

import {
  Card,
  CardContent,
  Grid,
  Typography,
  Box,
} from "@mui/material";

function BookingInformationCard({ booking }) {
  const rightBorder = {
    borderRight: {
      xs: "none",
      md: "1px solid #E0E0E0",
    },
    pr: 3,
  };

  return (
    <Card>
      <CardContent>
        <Grid container spacing={3}>
          {/* Row 1 */}

          <Grid item xs={12} md={4}>
            <Box sx={rightBorder}>
              <Typography variant="subtitle2" fontWeight={700} gutterBottom>
                Booking Id
              </Typography>

              <Typography color="text.secondary">
                {booking.bookingId}
              </Typography>
            </Box>
          </Grid>

          <Grid item xs={12} md={4}>
            <Box sx={rightBorder}>
              <Typography variant="subtitle2" fontWeight={700} gutterBottom>
                Room
              </Typography>

              <Typography color="text.secondary">
                {booking.roomName}
              </Typography>
            </Box>
          </Grid>

          <Grid item xs={12} md={4}>
            <Box sx={rightBorder}>
            <Typography variant="subtitle2" fontWeight={700} gutterBottom>
              Status
            </Typography>

            <Typography color="text.secondary">
              {booking.status}
            </Typography>
            </Box>
          </Grid>

          {/* Row 2 */}

          <Grid item xs={12} md={4}>
            <Box sx={rightBorder}>
              <Typography variant="subtitle2" fontWeight={700} gutterBottom>
                Date
              </Typography>

              <Typography color="text.secondary">
                {booking.bookingDate}
              </Typography>
            </Box>
          </Grid>

          <Grid item xs={12} md={4}>
            <Box sx={rightBorder}>
              <Typography variant="subtitle2" fontWeight={700} gutterBottom>
                Start Time
              </Typography>

              <Typography color="text.secondary">
                {booking.startTime}
              </Typography>
            </Box>
          </Grid>

          <Grid item xs={12} md={4}>
            <Box sx={rightBorder}>
            <Typography variant="subtitle2" fontWeight={700} gutterBottom>
              End Time
            </Typography>

            <Typography color="text.secondary">
              {booking.endTime}
            </Typography>
            </Box>
          </Grid>

          {/* Row 3 */}

          <Grid item xs={12} md={6}>
            <Box sx={rightBorder}>
              <Typography variant="subtitle2" fontWeight={700} gutterBottom>
                Meeting Title
              </Typography>

              <Typography color="text.secondary">
                {booking.title}
              </Typography>
            </Box>
          </Grid>

          <Grid item xs={12} md={6}>
            <Typography variant="subtitle2" fontWeight={700} gutterBottom>
              Description
            </Typography>

            <Typography color="text.secondary">
              {booking.description}
            </Typography>
          </Grid>

          {/* Row 4 */}

          <Grid item xs={12} md={4}>
            <Box sx={rightBorder}>
              <Typography variant="subtitle2" fontWeight={700} gutterBottom>
                Organizer
              </Typography>

              <Typography color="text.secondary">
                {booking.organizerName}
              </Typography>
            </Box>
          </Grid>

          <Grid item xs={12} md={4}>
            <Box sx={rightBorder}>
              <Typography variant="subtitle2" fontWeight={700} gutterBottom>
                Email
              </Typography>

              <Typography color="text.secondary">
                {booking.organizerEmail}
              </Typography>
            </Box>
          </Grid>

          <Grid item xs={12} md={4}>
            <Typography variant="subtitle2" fontWeight={700} gutterBottom>
              LDAP User
            </Typography>

            <Typography color="text.secondary">
              {booking.ldapUserId}
            </Typography>
          </Grid>
        </Grid>
      </CardContent>
    </Card>
  );
}

export default BookingInformationCard;