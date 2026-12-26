/*
----------------------------------------------------

Booking Service

Backend API

POST /api/bookings

----------------------------------------------------
*/

import api from "../api/axiosInstance";

export async function createBooking(request){

    const response = await api.post(

        "/api/bookings",

        request

    );

    return response.data;

}

export async function getBookingById(

    bookingId

){

    const response=

        await api.get(

            `/api/bookings/${bookingId}`

        );

    return response.data;

}

/*
----------------------------------------------------

Delete Booking

DELETE /api/bookings/{bookingId}

----------------------------------------------------
*/

export async function cancelBooking(bookingId){

    const response = await api.delete(

        `/api/bookings/${bookingId}`

    );

    return response.data;

}

export async function getRoomBookings(roomId){

    const response = await api.get(

        `/api/rooms/${roomId}/bookingsonly`

    );

    return response.data;

}