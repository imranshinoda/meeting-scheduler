/*
=====================================================================

Office Management Page

Administrator Module

Features

✓ View Offices
✓ Create Office
✓ Edit Office
✓ Delete Office

=====================================================================
*/

import {

    useEffect,
    useState

}

from "react";

import {

    Typography,
    Card,
    CardContent,
    Button,
    Alert,
    Snackbar

}

from "@mui/material";

import AddIcon

from "@mui/icons-material/Add";

import EditIcon

from "@mui/icons-material/Edit";

import DeleteIcon

from "@mui/icons-material/Delete";

import {

    DataGrid

}

from "@mui/x-data-grid";

import Loading

from "../components/Loading";

import OfficeDialog

from "../components/OfficeDialog";

import ActionConfirmationDialog

from "../components/ActionConfirmationDialog";

import {

    getAllOffices,
    createOffice,
    updateOffice,
    deleteOffice

}

from "../services/officeService";

function OfficeManagementPage(){

    /*
    =====================================================

    Offices

    =====================================================
    */

    const [

        offices,

        setOffices

    ]

    =

    useState([]);

    /*
    =====================================================

    Selected Office

    =====================================================
    */

    const [

        selectedOffice,

        setSelectedOffice

    ]

    =

    useState(null);

    /*
    =====================================================

    Dialogs

    =====================================================
    */

    const [

        officeDialog,

        setOfficeDialog

    ]

    =

    useState(false);

    const [

        deleteDialog,

        setDeleteDialog

    ]

    =

    useState(false);

    /*
    =====================================================

    Loading

    =====================================================
    */

    const [

        loading,

        setLoading

    ]

    =

    useState(false);

    /*
    =====================================================

    Error

    =====================================================
    */

    const [

        error,

        setError

    ]

    =

    useState("");

    /*
    =====================================================

    Snackbar

    =====================================================
    */

    const [

        snackbar,

        setSnackbar

    ]

    =

    useState(false);

    const [

        snackbarSeverity,

        setSnackbarSeverity

    ]

    =

    useState("success");

    const [

        snackbarMessage,

        setSnackbarMessage

    ]

    =

    useState("");

    /*
    =====================================================

    Initial Load

    =====================================================
    */

    useEffect(()=>{

        loadOffices();

    },[]);

    /*
    =====================================================

    Snackbar Helper

    =====================================================
    */

    function showSnackbar(

        severity,

        message

    ){

        setSnackbarSeverity(

            severity

        );

        setSnackbarMessage(

            message

        );

        setSnackbar(

            true

        );

    }

    /*
    =====================================================

    Load Offices

    =====================================================
    */

    async function loadOffices(){

        try{

            setLoading(true);

            setError("");

            const response =

                await getAllOffices();

            setOffices(

                response

            );

        }

        catch(e){

            setError(

                "Unable to load offices."

            );

        }

        finally{

            setLoading(false);

        }

    }

    /*
    =====================================================

    Create Office

    =====================================================
    */

    function createNewOffice(){

        setSelectedOffice(

            null

        );

        setOfficeDialog(

            true

        );

    }

    /*
    =====================================================

    Edit Office

    =====================================================
    */

    function editOffice(

        office

    ){

        setSelectedOffice(

            office

        );

        setOfficeDialog(

            true

        );

    }

    /*
    =====================================================

    Delete Office

    =====================================================
    */

    function deleteSelectedOffice(

        office

    ){

        setSelectedOffice(

            office

        );

        setDeleteDialog(

            true

        );

    }

    /*
    =====================================================

    Save Office

    =====================================================
    */

    async function saveOffice(

        request

    ){

        try{

            setLoading(true);
            console.log("AAA:" + request.officeId);

            if(

                request.officeId

            ){
                await updateOffice(request.officeId, request);

                showSnackbar(

                    "success",

                    "Office updated successfully."

                );

            }

            else{

                await createOffice(

                    request

                );

                showSnackbar(

                    "success",

                    "Office created successfully."

                );

            }

            setOfficeDialog(

                false

            );

            setSelectedOffice(

                null

            );

            await loadOffices();

        }

        catch(e){

            showSnackbar(

                "error",

                "Unable to save office."

            );

        }

        finally{

            setLoading(false);

        }

    }

    /*
    =====================================================

    Confirm Delete

    =====================================================
    */

    async function confirmDelete(){

        try{

            setLoading(true);

            await deleteOffice(

                selectedOffice.id

            );

            setDeleteDialog(

                false

            );

            setSelectedOffice(

                null

            );

            showSnackbar(

                "success",

                "Office deactivated successfully."

            );

            await loadOffices();

        }

        catch(e){

            showSnackbar(

                "error",

                "Unable to deactivate office."

            );

        }

        finally{

            setLoading(false);

        }

    }

    /*
    =====================================================

    Loading

    =====================================================
    */

    if(

        loading

    ){

        return(

            <Loading

                message="Loading Offices..."

            />

        );

    }

        /*
    =====================================================

    DataGrid Columns

    =====================================================
    */

    const columns = [

        {
            field: "officeCode",
            headerName: "Office Code",
            width: 110
        },

        {
            field: "officeName",
            headerName: "Office Name",
            flex: 1,
            minWidth: 140
        },

        {
            field: "state",
            headerName: "State",
            width: 130
        },

        {
            field: "city",
            headerName: "City",
            width: 130
        },

        {
            field: "address",
            headerName: "Address",
            flex: 1,
            minWidth: 230
        },

        {
            field: "active",
            headerName: "Active",
            flex: 1,
            minWidth: 70
        },

        {
            field: "actions",
            headerName: "Actions",
            width: 180,
            sortable: false,
            filterable: false,

            renderCell: (params) => (

                <>

                    <Button

                        size="small"

                        color="primary"

                        startIcon={<EditIcon/>}

                        onClick={() => {

                            editOffice(params.row);

                        }}

                    >

                        Edit

                    </Button>

                    <Button

                        size="small"

                        color="error"

                        startIcon={<DeleteIcon/>}

                        onClick={() => {

                            deleteSelectedOffice(

                                params.row

                            );

                        }}

                    >

                        Deactivate

                    </Button>

                </>

            )

        }

    ];

    /*
    =====================================================

    UI

    =====================================================
    */

    return(

        <div className="office-management-page">

            <Typography

                variant="h4"

                gutterBottom

            >

                Office Management

            </Typography>

            <Typography

                color="text.secondary"

                sx={{mb:3}}

            >

                Create, update and manage office
                locations.

            </Typography>

            {

                error &&

                <Alert

                    severity="error"

                    sx={{mb:3}}

                >

                    {error}

                </Alert>

            }

            <Card>

                <CardContent>

                    <Button

                        variant="contained"

                        color="success"

                        startIcon={<AddIcon/>}

                        sx={{mb:3}}

                        onClick={createNewOffice}

                    >

                        Add Office

                    </Button>

                    <DataGrid

                        rows={offices}

                        columns={columns}

                        autoHeight

                        disableRowSelectionOnClick

                        pageSizeOptions={[

                            5,

                            10,

                            20

                        ]}

                        initialState={{

                            pagination:{

                                paginationModel:{

                                    pageSize:10

                                }

                            }

                        }}

                        getRowId={(row)=>

                            row.id

                        }

                    />

                </CardContent>

            </Card>

            <OfficeDialog

                open={officeDialog}

                office={selectedOffice}

                onCancel={()=>{

                    setOfficeDialog(false);

                    setSelectedOffice(null);

                }}

                onSave={saveOffice}

            />

            <ActionConfirmationDialog

                open={deleteDialog}

                title="Deactivate Office"

                message="Are you sure you want to deactivate this office?"

                details={

                    selectedOffice

                    ?

`Office Name : ${selectedOffice.officeName}

Office Code : ${selectedOffice.officeCode}

Address : ${selectedOffice.address}`

                    :

                    ""

                }

                confirmText="Deactivate"

                cancelText="Cancel"

                confirmColor="error"

                loading={loading}

                onCancel={()=>{

                    setDeleteDialog(false);

                    setSelectedOffice(null);

                }}

                onConfirm={confirmDelete}

            />

            <Snackbar

                open={snackbar}

                autoHideDuration={3000}

                anchorOrigin={{

                    vertical:"bottom",

                    horizontal:"right"

                }}

                onClose={(

                    event,

                    reason

                )=>{

                    if(

                        reason==="clickaway"

                    ){

                        return;

                    }

                    setSnackbar(false);

                    setSnackbarMessage("");

                    setSnackbarSeverity("success");

                }}

            >

                <Alert

                    severity={

                        snackbarSeverity

                    }

                    variant="filled"

                    sx={{

                        width:"100%"

                    }}

                >

                    {

                        snackbarMessage

                    }

                </Alert>

            </Snackbar>

        </div>

    );

}

export default OfficeManagementPage;