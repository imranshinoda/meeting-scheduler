/*
----------------------------------------------------

Office Service

----------------------------------------------------
*/

import api from "../api/axiosInstance";

export async function getAllOffices() {

    const response = await api.get(
        "/api/offices"
    );

    return response.data;
}

/*
----------------------------------------------------

Create Office

----------------------------------------------------
*/

export async function createOffice(request){

    const response = await api.post(

        "/admin/offices",

        request

    );

    return response.data;

}

/*
----------------------------------------------------

Update Office

----------------------------------------------------
*/

export async function updateOffice(

    officeId,

    request

){

    const response = await api.put(

        `/admin/offices/${officeId}`,

        request

    );

    return response.data;

}

/*
----------------------------------------------------

Delete Office

----------------------------------------------------
*/

export async function deleteOffice(

    officeId

){

    const response = await api.delete(

        `/admin/offices/${officeId}`

    );

    return response.data;

}