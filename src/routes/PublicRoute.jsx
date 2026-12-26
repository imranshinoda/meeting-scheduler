/*
-------------------------------------------------------

Public Route

If already logged in,
redirect to dashboard.

-------------------------------------------------------
*/

import { Navigate } from "react-router-dom";

import { useAuth } from "../hooks/useAuth";

function PublicRoute({

    children

}) {

    const auth = useAuth();

    if (

        auth.isAuthenticated

    ) {

        return (

            <Navigate

                to="/dashboard"

                replace

            />

        );

    }

    return children;

}

export default PublicRoute;