/*
----------------------------------------------------

Administrator Dashboard

Landing page for all admin functions.

----------------------------------------------------
*/

import {

Typography,

Grid

}

from "@mui/material";

import {

useNavigate

}

from "react-router-dom";

import BusinessIcon
from "@mui/icons-material/Business";

import MeetingRoomIcon
from "@mui/icons-material/MeetingRoom";

import BlockIcon
from "@mui/icons-material/Block";

import AdminPanelSettingsIcon
from "@mui/icons-material/AdminPanelSettings";

import AdminCard
from "../components/AdminCard";

import "../styles/admin.css";

function AdminDashboard(){

    const navigate = useNavigate();

    return(

        <div className="admin-page">

            <Typography

                variant="h4"

                className="admin-title"

            >

                Administrator Portal

            </Typography>

            <Typography

                className="admin-subtitle"

            >

                Configure offices, meeting rooms and manage bookings.

            </Typography>

            <Grid

                container

                spacing={3}

                sx={{mt:2}}

            >

                <Grid item xs={12} md={6}>

                    <AdminCard

                        title="Office Management"

                        description="Create, update and delete offices."

                        icon={

                            <BusinessIcon

                                color="success"

                                sx={{fontSize:60}}

                            />

                        }

                        onClick={()=>

                            navigate("/admin/offices")

                        }

                    />

                </Grid>

                <Grid item xs={12} md={6}>

                    <AdminCard

                        title="Room Management"

                        description="Manage meeting rooms."

                        icon={

                            <MeetingRoomIcon

                                color="success"

                                sx={{fontSize:60}}

                            />

                        }

                        onClick={()=>

                            navigate("/admin/rooms")

                        }

                    />

                </Grid>

                <Grid item xs={12} md={6}>

                    <AdminCard

                        title="Room Blocking"

                        description="Temporarily block meeting rooms."

                        icon={

                            <BlockIcon

                                color="warning"

                                sx={{fontSize:60}}

                            />

                        }

                        onClick={()=>

                            navigate("/admin/block-room")

                        }

                    />

                </Grid>

                <Grid item xs={12} md={6}>

                    <AdminCard

                        title="Booking Management"

                        description="Override or cancel bookings."

                        icon={

                            <AdminPanelSettingsIcon

                                color="error"

                                sx={{fontSize:60}}

                            />

                        }

                        onClick={()=>

                            navigate("/admin/bookings")

                        }

                    />

                </Grid>

            </Grid>

        </div>

    );

}

export default AdminDashboard;