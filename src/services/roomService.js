/*
----------------------------------------------------

Room Service

----------------------------------------------------
*/

import api from "../api/axiosInstance";

export async function getRoomsByOffice(
    officeId
) {

    const response = await api.get(

        `/api/offices/${officeId}/rooms`

    );

    return response.data;
}

/*
----------------------------------------------------

Create Room

POST /api/rooms

----------------------------------------------------
*/

export async function createRoom(request){

    const response = await api.post(

        "/admin/rooms",

        request

    );

    return response.data;

}

/*
----------------------------------------------------

Update Room

PUT /api/rooms/{roomId}

----------------------------------------------------
*/

export async function updateRoom(

    roomId,

    request

){

    const response = await api.put(

        `/admin/rooms/${roomId}`,

        request

    );

    return response.data;

}

/*
Delete API will be added in Part 8C-II
*/

/*
----------------------------------------------------

Delete Room

DELETE /api/rooms/{roomId}

----------------------------------------------------
*/

export async function deleteRoom(roomId){

    const response = await api.delete(

        `/admin/rooms/${roomId}`

    );

    return response.data;

}
