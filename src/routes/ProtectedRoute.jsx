/*
--------------------------------------------------------

Protected Route

Blocks access to authenticated pages.

--------------------------------------------------------
*/

import { Navigate } from "react-router-dom";

import { useAuth } from "../hooks/useAuth";

function ProtectedRoute({

    children,

    requiredRole

}) {

    const auth = useAuth();

    /*
     * User not logged in.
     */

    if (!auth.isAuthenticated) {

        return (

            <Navigate

                to="/"

                replace

            />

        );

    }

    /*
     * Role validation.
     */

    if (

        requiredRole &&

        auth.role !== requiredRole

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

export default ProtectedRoute;