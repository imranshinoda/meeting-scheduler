/*
------------------------------------------------------------

Custom Hook

Purpose
-------

Instead of writing

useContext(AuthContext)

everywhere,

simply write

const auth = useAuth();

------------------------------------------------------------
*/

import { useContext } from "react";

import { AuthContext } from "../context/AuthContext";

export function useAuth(){

    return useContext(

        AuthContext

    );

}