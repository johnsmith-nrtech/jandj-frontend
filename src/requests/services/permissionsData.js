import BaseUrl, {
  PermissionsEndpoint,
  PermissionsStore,
  UserPermissions,
} from "../api";
import api from "../setup";

export const PermissionsUrl = async () => {
  return api.get(`${BaseUrl}/api/${PermissionsEndpoint}`);
};

export const PermissionsStoreApi = (data) =>
  api.post(`${BaseUrl}/api/${PermissionsStore}`, data, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

export const UserPermissionsApi = async () => {
  return api.get(`${BaseUrl}/api/${UserPermissions}`);
};
