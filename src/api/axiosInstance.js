/*
----------------------------------------------------

Shared Axios Instance

Every service class should use
this instance.

Benefits

✔ Common Base URL

✔ JWT added automatically

✔ Handles 401

✔ Centralized configuration

----------------------------------------------------
*/

import axios from "axios";

import API_CONFIG
from "../config/apiConfig";

const api = axios.create({

    baseURL:
        API_CONFIG.BASE_URL,

    timeout:
        API_CONFIG.TIMEOUT,

    headers: {

        "Content-Type":
            "application/json"

    }

});

/*
----------------------------------------------------

Request Interceptor

Runs before every request.

Automatically attaches JWT.

----------------------------------------------------
*/

api.interceptors.request.use(

    (config)=>{

        const token =
            localStorage.getItem(
                "token"
            );

        if(token){

            config.headers.Authorization =
                `Bearer ${token}`;

        }

        return config;

    },

    (error)=>{

        return Promise.reject(
            error
        );

    }

);

/*
----------------------------------------------------

Response Interceptor

Runs after every response.

Handles

401 Unauthorized

----------------------------------------------------
*/

api.interceptors.response.use(

    (response)=>{

        return response;

    },

    (error)=>{

        if(

            error.response &&

            error.response.status===401

        ){

            /*
             * Token expired.
             */

            localStorage.clear();

            window.location.href="/";

        }

        return Promise.reject(
            error
        );

    }

);

export default api;