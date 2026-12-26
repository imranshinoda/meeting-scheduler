import { Card, CardContent, Grid, Box, Typography } from "@mui/material";

function BookingSummary({
  office,

  room,

  bookingDate,

  slots,

  officeName,

  roomName,

  startTime,

  endTime,

  duration,
}) {
  const officeDisplay = office?.officeName ?? officeName;

  const roomDisplay = room?.roomName ?? roomName;

  const start = slots?.length ? slots[0].startTime : startTime;

  const end = slots?.length ? slots[slots.length - 1].endTime : endTime;

  return (
    <Card className="summary-card">
      <CardContent>
        <Grid container alignItems="center">
          <Grid
            item
            xs={12}
            md={3}
            sx={{
              pr: 2, // 16px right padding
            }}
          >
            <Typography
              variant="subtitle2"
              fontWeight={700}
              color="text.primary"
              gutterBottom
            >
              Office
            </Typography>

            <Typography variant="body1" color="text.secondary">
              {officeDisplay}
            </Typography>
          </Grid>

          <Grid item xs={12} md={2.4}>
            <Box
              sx={{
                borderLeft: {
                  xs: "none",
                  md: "1px solid #E0E0E0",
                },
                px: 3,
                pl: {
                  xs: 0,
                  md: 3,
                },
              }}
            >
              <Typography
                variant="subtitle2"
                fontWeight={700}
                color="text.primary"
                gutterBottom
              >
                Room
              </Typography>

              <Typography variant="body1" color="text.secondary">
                {roomDisplay}
              </Typography>
            </Box>
          </Grid>

          <Grid item xs={12} md={2.4}>
            <Box
              sx={{
                borderLeft: {
                  xs: "none",
                  md: "1px solid #E0E0E0",
                },
                px: 3,
                pl: {
                  xs: 0,
                  md: 3,
                },
              }}
            >
              <Typography
                variant="subtitle2"
                fontWeight={700}
                color="text.primary"
                gutterBottom
              >
                Date
              </Typography>

              <Typography variant="body1" color="text.secondary">
                {bookingDate}
              </Typography>
            </Box>
          </Grid>

          {start && end && (
            <Grid item xs={12} md={2.4}>
              <Box
                sx={{
                  borderLeft: {
                    xs: "none",
                    md: "1px solid #E0E0E0",
                  },
                  px: 3,
                  pl: {
                    xs: 0,
                    md: 3,
                  },
                }}
              >
                <Typography
                  variant="subtitle2"
                  fontWeight={700}
                  color="text.primary"
                  gutterBottom
                >
                  Time
                </Typography>

                <Typography variant="body1" color="text.secondary">
                  {start} - {end}
                </Typography>
              </Box>
            </Grid>
          )}

          {duration && (
            <Grid item xs={12} md={2.4}>
              <Box
                sx={{
                  borderLeft: {
                    xs: "none",
                    md: "1px solid #E0E0E0",
                  },
                  px: 3,
                  pl: {
                    xs: 0,
                    md: 3,
                  },
                }}
              >
                <Typography
                  variant="subtitle2"
                  fontWeight={700}
                  color="text.primary"
                  gutterBottom
                >
                  Duration
                </Typography>

                <Typography variant="body1" color="text.secondary">
                  {duration}
                </Typography>
              </Box>
            </Grid>
          )}
        </Grid>
      </CardContent>
    </Card>
  );
}

export default BookingSummary;
