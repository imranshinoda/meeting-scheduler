/*
------------------------------------------------------

Authentication Service

All Login related APIs are maintained
here.

------------------------------------------------------
*/

import api from "../api/axiosInstance";

export async function login(username, password) {
  const response = await api.post(
    "/api/auth/login",

    {
      username,

      password,
    },
  );

  return response.data;
}

export function logout() {
  localStorage.clear();
}
