import BaseUrl, {
  SiteLabelStoreApi,
  SiteLabelApi,
  SiteLabelEditApi,
  SiteLabelUpdateApi,
  SiteLabelDeleteApi,
  SiteLabelUpdateAllApi,
} from "../api";
import api from "../setup";

export const SiteLabel = async () => api.get(`${BaseUrl}/api/${SiteLabelApi}`);

export const SiteLabelStore = async (data) =>
  api.post(`${BaseUrl}/api/${SiteLabelStoreApi}`, data, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

export const SiteLabelEdit = async (data, id) =>
  api.post(`${BaseUrl}/api/${SiteLabelEditApi}/${id}`, data, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

export const SiteLabelUpdate = async (data, id) =>
  api.post(`${BaseUrl}/api/${SiteLabelUpdateApi}/${id}`, data, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

export const SiteLabelDelete = async (id) =>
  api.post(`${BaseUrl}/api/${SiteLabelDeleteApi}/${id}`);

export const SiteLabelUpdateAll = async (data) =>
  api.post(`${BaseUrl}/api/${SiteLabelUpdateAllApi}`, data, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
