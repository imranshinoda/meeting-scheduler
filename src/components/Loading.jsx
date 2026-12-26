/*
-------------------------------------------------------

Reusable Loading Component

Use this component whenever data is
being fetched from backend.

Example

{
    loading && <Loading/>
}

-------------------------------------------------------
*/

import {

Box,

CircularProgress,

Typography

} from "@mui/material";

function Loading({

message="Loading..."

}){

    return(

        <Box

            sx={{

                display:"flex",

                flexDirection:"column",

                alignItems:"center",

                justifyContent:"center",

                minHeight:"250px",

                gap:2

            }}

        >

            <CircularProgress
                color="success"
            />

            <Typography>

                {message}

            </Typography>

        </Box>

    );

}

export default Loading;