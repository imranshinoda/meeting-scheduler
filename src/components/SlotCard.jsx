/*
-------------------------------------------------------

Slot Card

Displays one available 30-minute slot.

Used in Availability Page.

-------------------------------------------------------
*/

import {
    Card,
    CardActionArea,
    CardContent,
    Typography
} from "@mui/material";

function SlotCard({

    slot,

    selected,

    onClick

}) {

    return (

        <Card

            elevation={selected ? 8 : 2}

            sx={{

                border: selected
                    ? "2px solid #2E7D32"
                    : "1px solid #E0E0E0",

                backgroundColor:
                    selected
                        ? "#E8F5E9"
                        : "#FFFFFF",

                transition: "all 0.2s ease",

                "&:hover": {

                    transform: "translateY(-3px)",

                    boxShadow: 6

                }

            }}

        >

            <CardActionArea
                onClick={onClick}
            >

                <CardContent>

                    <Typography
                        variant="h6"
                        align="center"
                    >

                        {slot.startTime}

                    </Typography>

                    <Typography
                        align="center"
                        color="text.secondary"
                    >

                        to

                    </Typography>

                    <Typography
                        variant="h6"
                        align="center"
                    >

                        {slot.endTime}

                    </Typography>

                </CardContent>

            </CardActionArea>

        </Card>

    );

}

export default SlotCard;