import BaseUrl, {
  UserRolesApi,
  UserCreateApi,
  UserListApi,
  UserIdApi,
  UserUpdateApi,
  UserDeleteApi,
  UserInfoApi,
  UserSaveTokenApi,
} from "../api";
import api from "../setup";

export const UserRoles = async () => api.get(`${BaseUrl}/api/${UserRolesApi}`);

export const UserCreate = async (data) =>
  api.post(`${BaseUrl}/api/${UserCreateApi}`, data, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

export const UserList = async () => api.get(`${BaseUrl}/api/${UserListApi}`);

export const UserId = async (userId) =>
  api.get(`${BaseUrl}/api/${UserIdApi}/${userId}/edit`);

export const UserUpdate = async (data, userId) =>
  api.post(`${BaseUrl}/api/${UserUpdateApi}/${userId}`, data, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

export const UserDelete = async (userId) =>
  api.post(`${BaseUrl}/api/${UserDeleteApi}/${userId}`);

export const UserInfo = async () => api.get(`${BaseUrl}/api/${UserInfoApi}`);

export const UserSaveToken = (data) =>
  api.post(`${BaseUrl}/api/${UserSaveTokenApi}`, data, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
