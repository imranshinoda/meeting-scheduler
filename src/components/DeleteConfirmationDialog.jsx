import {

Dialog,

DialogTitle,

DialogContent,

DialogContentText,

DialogActions,

Button

}

from "@mui/material";

function DeleteConfirmationDialog({

open,

title,

message,

loading,

onCancel,

onConfirm

}){

    return(

        <Dialog

            open={open}

            maxWidth="xs"

            fullWidth

        >

            <DialogTitle>

                {title}

            </DialogTitle>

            <DialogContent>

                <DialogContentText>

                    {message}

                </DialogContentText>

            </DialogContent>

            <DialogActions>

                <Button

                    onClick={onCancel}

                >

                    Cancel

                </Button>

                <Button

                    variant="contained"

                    color="error"

                    disabled={loading}

                    onClick={onConfirm}

                >

                    Deactivate

                </Button>

            </DialogActions>

        </Dialog>

    );

}

export default DeleteConfirmationDialog;