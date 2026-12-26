/*
====================================================================

Admin Service

Purpose
-------
Contains all Admin related REST API calls.

Current APIs

1. Room Blocking
2. Booking Cancellation (Admin)
3. Booking Override (Future)

This file should be the ONLY place from where
Admin REST APIs are invoked.

====================================================================
*/

import api from "../api/axiosInstance";

/*
====================================================================

ROOM BLOCKING

POST /admin/room/block

Request

{
    roomId,
    blockDate,
    startTime,
    endTime,
    reason,
    adminUserId
}

====================================================================
*/

export async function blockRoom(request) {

    const response = await api.post(

        "/admin/room/block",

        request

    );

    return response.data;

}

/*
====================================================================

ADMIN CANCEL BOOKING

POST /admin/booking/cancel

Request

{
    bookingId,
    adminUserId,
    remarks
}

====================================================================
*/

export async function adminCancelBooking(request) {

    const response = await api.post(

        "/admin/booking/cancel",

        request

    );

    return response.data;

}

/*
====================================================================

BOOKING OVERRIDE

Currently backend already supports this.

Frontend implementation will be done
in Part 8E.

====================================================================
*/

export async function overrideBooking(request) {

    const response = await api.post(

        "/admin/booking/override",

        request

    );

    return response.data;

}

/*
====================================================================

Future Dashboard APIs

Keeping placeholders makes future
development easier.

====================================================================
*/

export async function getAdminStatistics() {

    const response = await api.get(

        "/admin/statistics"

    );

    return response.data;

}

export async function getAdminAuditLogs() {

    const response = await api.get(

        "/admin/audit"

    );

    return response.data;

}


/*
=====================================================================

Booking Administration

=====================================================================
*/

/*
----------------------------------------------------------

Get Office Bookings

GET /api/offices/{officeId}/bookings

----------------------------------------------------------
*/

export async function getOfficeBookings(

    officeId,
    bookingDate

){

    const response = await api.get(

        `/api/offices/${officeId}/bookings`,
        {

            params:{

                date:bookingDate

            }

        }


    );

    return response.data;

}

/*
----------------------------------------------------------

Get Booking Details

GET /api/bookings/{bookingId}

----------------------------------------------------------
*/

export async function getBookingDetails(

    bookingId

){

    const response = await api.get(

        `/api/bookings/${bookingId}`

    );

    return response.data;

}