import BaseUrl, {
  RolesEndpointIndex,
  RolesEndpointCreate,
  RolesEndpointStore,
  RolesEndPointEdit,
  RolesEndPointDelete,
  RolesEndPointUpdate,
} from "../api";
import api from "../setup";

export const RolesUrl = async () => {
  return api.get(`${BaseUrl}/api/${RolesEndpointIndex}`);
};

export const RolesCreateUrl = async () => {
  return api.get(`${BaseUrl}/api/${RolesEndpointCreate}`);
};

export const RolestStore = (data) =>
  api.post(`${BaseUrl}/api/${RolesEndpointStore}`, data, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

export const RolestEdit = async (id) => {
  return api.get(`${BaseUrl}/api/${RolesEndPointEdit}/${id}`);
};

// export const RoleDelete = async (id) => {
//     return api.get(`${BaseUrl}/api/${RolesEndPointDelete}/${id}`);
//   };

export const RoleDelete = (id) =>
  api.post(`${BaseUrl}/api/${RolesEndPointDelete}/${id}`, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

export const RolesUpdated = (editItemId, data) =>
  api.post(`${BaseUrl}/api/${RolesEndPointUpdate}/${editItemId}`, data, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

//   export const RolestEdit = (data) =>
//   api.post(`${BaseUrl}/api/${RolesEndPointEdit}`, data, {
//     headers: {
//       "Content-Type": "multipart/form-data",
//     },
//   });
