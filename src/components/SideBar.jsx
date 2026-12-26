import {
  Drawer,
  Toolbar,
  List,
  ListItemButton,
  ListItemText,
} from "@mui/material";

import DashboardIcon from "@mui/icons-material/Dashboard";

import MeetingRoomIcon from "@mui/icons-material/MeetingRoom";

import EventIcon from "@mui/icons-material/Event";

import AdminPanelSettingsIcon from "@mui/icons-material/AdminPanelSettings";

import { ListItemIcon } from "@mui/material";

import { useNavigate } from "react-router-dom";

import { useAuth } from "../hooks/useAuth";

const drawerWidth = 240;

function Sidebar() {
  const navigate = useNavigate();

  const auth = useAuth();

  return (
    <Drawer
    variant="permanent"
    sx={{
        width: drawerWidth,
        flexShrink: 0,

        "& .MuiDrawer-paper": {
            position: "relative",
            width: drawerWidth,
            top: 0,
            height: "100%",
            boxSizing: "border-box"
        }
    }}
>

      <List>
        <ListItemButton onClick={() => navigate("/dashboard")}>
          <ListItemIcon>
            <DashboardIcon />
          </ListItemIcon>

          <ListItemText primary="Dashboard" />
        </ListItemButton>

        <ListItemButton onClick={() => navigate("/my-bookings")}>
          <ListItemIcon>
            <EventIcon />
          </ListItemIcon>

          <ListItemText primary="My Bookings" />
        </ListItemButton>

        {auth.role === "ADMIN" && (
          <ListItemButton onClick={() => navigate("/admin")}>
            <ListItemIcon>
              <AdminPanelSettingsIcon />
            </ListItemIcon>

            <ListItemText primary="Admin" />
          </ListItemButton>
        )}
      </List>
    </Drawer>
  );
}

export default Sidebar;