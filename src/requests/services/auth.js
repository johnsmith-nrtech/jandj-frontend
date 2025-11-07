import BaseUrl, { LoginApi, LogoutApi, CheckLoginApi, passwordforgotApi, passwordforgotrestApi } from "../api";
import api from "../setup";

export const Login = async (data) =>
  api.post(`${BaseUrl}/api/${LoginApi}`, data);


  export const Passwordforgot = async (data) =>
    api.post(`${BaseUrl}/api/${passwordforgotApi}`, data);
  
  export const PasswordforgotReset = async (data) =>
    api.post(`${BaseUrl}/api/${passwordforgotrestApi}`, data);
  
export const Logout = () =>
  api.post(`${BaseUrl}/api/${LogoutApi}`, null, {
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token")}`,
    },
  });

export const CheckLogin = async (email, password) =>
  api.post(`${BaseUrl}/api/${CheckLoginApi}`, {
    email,
    password,
  });
