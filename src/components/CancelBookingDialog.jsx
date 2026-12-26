/*
----------------------------------------------------

Cancel Booking Dialog

----------------------------------------------------
*/

import {

Dialog,
DialogTitle,
DialogContent,
DialogContentText,
DialogActions,
Button

}

from "@mui/material";

function CancelBookingDialog({

open,

booking,

loading,

onClose,

onConfirm

}){

    return(

        <Dialog

            open={open}

            maxWidth="xs"

            fullWidth

        >

            <DialogTitle>

                Cancel Booking

            </DialogTitle>

            <DialogContent>

                <DialogContentText>

                    Are you sure you want to cancel this booking?

                </DialogContentText>

                {

                    booking &&

                    <>

                        <br/>

                        <b>

                            {booking.title}

                        </b>

                        <br/>

                        {booking.bookingDate}

                        <br/>

                        {booking.startTime}

                        {" - "}

                        {booking.endTime}

                    </>

                }

            </DialogContent>

            <DialogActions>

                <Button

                    onClick={onClose}

                >

                    No

                </Button>

                <Button

                    color="error"

                    variant="contained"

                    onClick={onConfirm}

                    disabled={loading}

                >

                    {

                        loading

                        ?

                        "Cancelling..."

                        :

                        "Yes, Cancel"

                    }

                </Button>

            </DialogActions>

        </Dialog>

    );

}

export default CancelBookingDialog;