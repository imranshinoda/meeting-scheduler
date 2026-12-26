/*
=====================================================================

Override Booking Dialog

Purpose
-------
Allows an administrator to forcefully override
an existing booking.

Backend

POST /admin/booking/override

Request

{
    bookingId,
    adminUserId,
    remarks
}

=====================================================================
*/

import {

    useEffect,
    useState

}

from "react";

import {

    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,

    Typography,

    TextField,

    Button,

    Alert,

    Grid

}

from "@mui/material";

import {

    useAuth

}

from "../hooks/useAuth";

function OverrideBookingDialog({

    open,

    booking,

    onClose,

    onConfirm

}){

    /*
    =====================================================

    Logged-in Administrator

    =====================================================
    */

    const auth = useAuth();

    /*
    =====================================================

    Form State

    =====================================================
    */

    const [

        remarks,

        setRemarks

    ]

    =

    useState("");

    const [

        error,

        setError

    ]

    =

    useState("");

    /*
    =====================================================

    Reset Form

    =====================================================
    */

    useEffect(()=>{

        if(open){

            setRemarks("");

            setError("");

        }

    },[open]);

    /*
    =====================================================

    Validation

    =====================================================
    */

    function validate(){

        if(

            remarks.trim().length===0

        ){

            setError(

                "Remarks are mandatory."

            );

            return false;

        }

        return true;

    }

    /*
    =====================================================

    Confirm Override

    =====================================================
    */

    function confirm(){

        if(

            !validate()

        ){

            return;

        }

        onConfirm({

            bookingId:

                booking.bookingId,

            adminUserId:

                auth.ldapUserId ||

                auth.username,

            remarks:

                remarks.trim()

        });

    }

    return(

        <Dialog

            open={open}

            maxWidth="sm"

            fullWidth

        >

            <DialogTitle>

                Override Booking

            </DialogTitle>

            <DialogContent>

                {

                    error &&

                    <Alert

                        severity="error"

                        sx={{mb:2}}

                    >

                        {error}

                    </Alert>

                }

                {

                    booking &&

                    <Grid

                        container

                        spacing={2}

                        sx={{mb:3}}

                    >

                        <Grid item xs={12}>

                            <Typography>

                                <b>

                                    Meeting

                                </b>

                            </Typography>

                            <Typography>

                                {

                                    booking.title

                                }

                            </Typography>

                        </Grid>

                        <Grid item xs={6}>

                            <Typography>

                                <b>

                                    Room

                                </b>

                            </Typography>

                            <Typography>

                                {

                                    booking.roomName

                                }

                            </Typography>

                        </Grid>

                        <Grid item xs={6}>

                            <Typography>

                                <b>

                                    Date

                                </b>

                            </Typography>

                            <Typography>

                                {

                                    booking.bookingDate

                                }

                            </Typography>

                        </Grid>

                        <Grid item xs={6}>

                            <Typography>

                                <b>

                                    Start

                                </b>

                            </Typography>

                            <Typography>

                                {

                                    booking.startTime

                                }

                            </Typography>

                        </Grid>

                        <Grid item xs={6}>

                            <Typography>

                                <b>

                                    End

                                </b>

                            </Typography>

                            <Typography>

                                {

                                    booking.endTime

                                }

                            </Typography>

                        </Grid>

                        <Grid item xs={12}>

                            <Typography>

                                <b>

                                    Organizer

                                </b>

                            </Typography>

                            <Typography>

                                {

                                    booking.organizerName

                                }

                            </Typography>

                        </Grid>

                    </Grid>

                }

                <TextField

                    fullWidth

                    multiline

                    rows={4}

                    label="Override Remarks"

                    placeholder="Reason for overriding this booking"

                    value={remarks}

                    onChange={(event)=>{

                        setRemarks(

                            event.target.value

                        );

                    }}

                />

            </DialogContent>

            <DialogActions>

                <Button

                    onClick={onClose}

                >

                    Cancel

                </Button>

                <Button

                    color="warning"

                    variant="contained"

                    onClick={confirm}

                >

                    Override Booking

                </Button>

            </DialogActions>

        </Dialog>

    );

}

export default OverrideBookingDialog;