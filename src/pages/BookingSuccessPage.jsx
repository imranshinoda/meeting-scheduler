/*
----------------------------------------------------

Booking Success Page

Displayed after successful booking.

----------------------------------------------------
*/

import {
    useLocation,
    Navigate,
    useNavigate,
    useParams
} from "react-router-dom";

import {
    useState,
    useEffect
} from "react";

import {
    Card,
    CardContent,
    Typography,
    Button,
    Stack,
    Alert
} from "@mui/material";

import CheckCircleOutlineRoundedIcon
from "@mui/icons-material/CheckCircleOutlineRounded";

import BookingSummary
from "../components/BookingSummary";

import Loading
from "../components/Loading";

import {
    getBookingById
}
from "../services/bookingService";

import "../styles/booking-success.css";

function BookingSuccessPage(){

    const location = useLocation();

    const navigate = useNavigate();

    const {

        bookingId

    }

    = useParams();

    const [

        booking,

        setBooking

    ]

    = useState(null);

    const [

        loading,

        setLoading

    ]

    = useState(true);

    const [

        error,

        setError

    ]

    = useState("");

    useEffect(()=>{

        loadBooking();

    },[]);

    async function loadBooking(){

        try{

            const response=

                await getBookingById(

                    bookingId

                );

            setBooking(response);

        }

        catch(e){

            setError(

                "Unable to load booking."

            );

        }

        finally{

            setLoading(false);

        }

    }

    if(!location.state){

        return(

            <Navigate

                to="/dashboard"

                replace

            />

        );

    }

    if(loading){

        return(

            <Loading

                message="Loading booking..."

            />

        );

    }

    if(error){

        return(

            <Alert

                severity="error"

            >

                {error}

            </Alert>

        );

    }

    const {

        office,

        room,

        bookingDate,

        slot

    } = location.state;

    return(

        <div className="booking-success-page">

            <Card>

                <CardContent>

                    <Stack

                        spacing={3}

                        alignItems="center"

                    >

                        <CheckCircleOutlineRoundedIcon

                            color="success"

                            sx={{

                                fontSize:80

                            }}

                        />

                        <Typography

                            variant="h4"

                        >

                            Booking Successful

                        </Typography>

                        <Typography>

                            Your meeting room has been booked successfully.

                        </Typography>

                    </Stack>

                </CardContent>

            </Card>

            <BookingSummary

                office={office}

                room={room}

                bookingDate={bookingDate}

                slot={slot}

            />

            <Card

                sx={{mt:3}}

            >

                <CardContent>

                    <Typography>

                        <b>Booking ID :</b>

                        {" "}

                        {bookingId ?? "-"}

                    </Typography>

                    <Typography

                        sx={{mt:1}}

                    >

                        <b>Status :</b>

                        {

                            booking?.status ??

                            "Confirmed"

                        }

                    </Typography>

                </CardContent>

            </Card>

            <div

                className="booking-success-buttons"

            >

                <Button

                    variant="contained"

                    color="success"

                    onClick={()=>

                        navigate(

                            "/dashboard"

                        )

                    }

                >

                    Back to Dashboard

                </Button>

                <Button

                    variant="outlined"

                    onClick={()=>

                        navigate(

                            "/my-bookings"

                        )

                    }

                >

                    My Bookings

                </Button>

            </div>

        </div>

    );

}

export default BookingSuccessPage;