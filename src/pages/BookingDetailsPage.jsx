import {

useEffect,
useState

}

from "react";

import {

useNavigate,
useParams

}

from "react-router-dom";

import {

Typography,
Button,
Alert

}

from "@mui/material";

import Loading

from "../components/Loading";

import BookingInformationCard

from "../components/BookingInformationCard";

import {

getBookingById

}

from "../services/bookingService";

import "../styles/booking-details.css";

function BookingDetailsPage(){

    const {

        bookingId

    }

    = useParams();

    const navigate=

        useNavigate();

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

    if(loading){

        return(

            <Loading

                message="Loading Booking..."

            />

        );

    }

    if(error){

        return(

            <Alert severity="error">

                {error}

            </Alert>

        );

    }

    return(

        <div className="booking-details-page">

            <Typography

                variant="h4"

                gutterBottom

            >

                Booking Details

            </Typography>

            <BookingInformationCard

                booking={booking}

            />

            <div className="details-buttons">

                <Button

                    variant="outlined"

                    onClick={()=>

                        navigate(

                            "/my-bookings"

                        )

                    }

                >

                    Back

                </Button>

            </div>

        </div>

    );

}

export default BookingDetailsPage;