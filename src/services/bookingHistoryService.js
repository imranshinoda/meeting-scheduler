/*
----------------------------------------------------

Booking History Service

----------------------------------------------------
*/

import api from "../api/axiosInstance";

export async function getUserBookings(ldapUserId){

    const response = await api.get(

        `/api/bookings/user/${ldapUserId}`

    );

    return response.data;

}