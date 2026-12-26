/*
=====================================================================

Action Confirmation Dialog

Reusable confirmation dialog.

Used For

✔ Delete Office

✔ Delete Room

✔ Cancel Booking

✔ Remove Room Maintenance

✔ Future Admin Actions

=====================================================================
*/

import {

    Dialog,
    DialogTitle,
    DialogContent,
    DialogContentText,
    DialogActions,

    Button,

    CircularProgress,

    Typography

}

from "@mui/material";

function ActionConfirmationDialog({

    open,

    title,

    message,

    details,

    confirmText="Confirm",

    cancelText="Cancel",

    confirmColor="primary",

    loading=false,

    onCancel,

    onConfirm

}){

    return(

        <Dialog

            open={open}

            maxWidth="sm"

            fullWidth

        >

            <DialogTitle>

                {title}

            </DialogTitle>

            <DialogContent>

                <DialogContentText>

                    {message}

                </DialogContentText>

                {

                    details &&

                    <Typography

                        sx={{

                            mt:2,

                            whiteSpace:"pre-line",

                            color:"text.secondary"

                        }}

                    >

                        {details}

                    </Typography>

                }

            </DialogContent>

            <DialogActions>

                <Button

                    disabled={loading}

                    onClick={onCancel}

                >

                    {cancelText}

                </Button>

                <Button

                    variant="contained"

                    color={confirmColor}

                    disabled={loading}

                    onClick={onConfirm}

                    startIcon={

                        loading

                        ?

                        <CircularProgress

                            size={18}

                            color="inherit"

                        />

                        :

                        null

                    }

                >

                    {

                        loading

                        ?

                        "Processing..."

                        :

                        confirmText

                    }

                </Button>

            </DialogActions>

        </Dialog>

    );

}

export default ActionConfirmationDialog;