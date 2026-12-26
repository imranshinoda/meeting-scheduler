import Button from "@mui/material/Button";

import { useNavigate } from "react-router-dom";

import { useAuth } from "../hooks/useAuth";

function LogoutButton(){

    const auth = useAuth();

    const navigate =
        useNavigate();

    function logout(){

        auth.logout();

        navigate("/");

    }

    return(

        <Button

            variant="contained"

            color="error"

            onClick={logout}

        >

            Logout

        </Button>

    );

}

export default LogoutButton;