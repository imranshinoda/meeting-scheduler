/*
----------------------------------------------------

Reusable Admin Dashboard Card

----------------------------------------------------
*/

import {

Card,
CardActionArea,
CardContent,
Typography

}

from "@mui/material";

function AdminCard({

title,

description,

icon,

onClick

}){

    return(

        <Card
            sx={{
                height:"100%"
            }}
        >

            <CardActionArea

                onClick={onClick}

                sx={{
                    height:"100%"
                }}

            >

                <CardContent

                    sx={{
                        textAlign:"center",
                        padding:4
                    }}

                >

                    {icon}

                    <Typography

                        variant="h6"

                        sx={{
                            mt:2
                        }}

                    >

                        {title}

                    </Typography>

                    <Typography

                        variant="body2"

                        color="text.secondary"

                        sx={{
                            mt:1
                        }}

                    >

                        {description}

                    </Typography>

                </CardContent>

            </CardActionArea>

        </Card>

    );

}

export default AdminCard;