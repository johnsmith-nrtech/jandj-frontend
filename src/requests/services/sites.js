import BaseUrl, {
  SiteUserApi,
  SiteStoreApi,
  SiteEditApi,
  SiteCreateApi,
  SiteStoreUserApi,
  SiteDeleteApi,
  SiteUpdateApi,
} from "../api";
import api from "../setup";

export const SiteUser = async () => api.get(`${BaseUrl}/api/${SiteUserApi}`);

export const SiteStore = async (data) =>
  api.post(`${BaseUrl}/api/${SiteStoreApi}`, data, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

export const SiteEdit = async (data, id) =>
  api.post(`${BaseUrl}/api/${SiteEditApi}/${id}`, data, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

export const SiteCreate = async (id) =>
  api.get(`${BaseUrl}/api/${SiteCreateApi}/${id}`);

export const SiteStoreUser = async (data, id) =>
  api.post(`${BaseUrl}/api/${SiteStoreUserApi}/${id}`, data, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

export const SiteDelete = async (id) =>
  api.post(`${BaseUrl}/api/${SiteDeleteApi}/${id}`);

export const SiteUpdate = async (id, data) =>
  api.post(`${BaseUrl}/api/${SiteUpdateApi}/${id}`, data, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
