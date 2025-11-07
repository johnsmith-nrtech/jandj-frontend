import BaseUrl, { LogoutApi } from "../api";
import api from "../setup";

export const UserLogout = () =>
  api.post(`${BaseUrl}/api/${LogoutApi}`, null, {
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token")}`,
    },
  });
