/*
------------------------------------------------------------

Availability Service

Backend API

GET /api/rooms/{roomId}/available-slots

------------------------------------------------------------
*/

import api from "../api/axiosInstance";

export async function getAvailableSlots(

    roomId,

    bookingDate

){

    const response = await api.get(

        `/api/rooms/${roomId}/available-slots`,

        {

            params:{

                date:bookingDate

            }

        }

    );
    return response.data.slots;

    /*return response.data.slots.map(

        slot=>({

            start:slot.startTime,

            end:slot.endTime

        })

    );*/

}