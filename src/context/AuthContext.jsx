/*
------------------------------------------------------------

AuthContext

Purpose
-------
Stores the logged-in user's session
for the entire application.

Instead of passing username, role,
token through props, every component
can access them using useAuth().

Java Equivalent
---------------
Singleton Session Bean

------------------------------------------------------------
*/

import { createContext, useState } from "react";

/*
 * Create Context
 */
export const AuthContext = createContext();

/*
 * Provider Component
 */
export function AuthProvider({ children }) {

    /*
     * Read existing session from browser.
     */

    const [token, setToken] =
        useState(
            localStorage.getItem("token")
        );

    const [username, setUsername] =
        useState(
            localStorage.getItem("username")
        );

    const [displayName, setDisplayName] =
        useState(
        localStorage.getItem("displayName")
    );

    const [email, setEmail] =
        useState(
        localStorage.getItem("email")
    );

    const [role, setRole] =
        useState(
            localStorage.getItem("role")
        );

    /*
     * Login
     */
    const login = (

        jwtToken,

        user,

        userRole,

        displayName,

        email

    ) => {

        localStorage.setItem(
            "token",
            jwtToken
        );

        localStorage.setItem(
            "username",
            user
        );

        localStorage.setItem(
            "role",
            userRole
        );

        localStorage.setItem(
            "displayName",
            displayName
        );

        localStorage.setItem(
            "email",
            email
        );

        setToken(jwtToken);

        setUsername(user);

        setRole(userRole);

        setDisplayName(displayName);

        setEmail(email);

    };

    /*
     * Logout
     */
    const logout = () => {

        localStorage.clear();

        setToken(null);

        setUsername(null);

        setRole(null);

        setDisplayName(null);

        setEmail(null);

    };

    /*
     * Context Value
     */

    const value = {

        token,

        username,

        role,

        displayName,

        email,

        login,

        logout,

        /*
         * Helper flag
         */
        isAuthenticated:
            token !== null

    };

    return (

        <AuthContext.Provider value={value}>

            {children}

        </AuthContext.Provider>

    );

}