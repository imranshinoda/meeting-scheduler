import { Box, Typography } from "@mui/material";

function Footer() {
  return (
    <Box
      sx={{
        height: 45,
        background: "#1B5E20",
        color: "white",

        display: "flex",
        justifyContent: "center",
        alignItems: "center"
      }}
    >
      <Typography>© 2026 Punjab & Sind Bank</Typography>
    </Box>
  );
}

export default Footer;