import BaseUrl, {
  AssetIndexApi,
  AssetCreateApi,
  AssetStoreApi,
  AssetEditApi,
  AssetUpdateApi,
  AssetDeleteApi,
} from "../api";
import api from "../setup";

export const AssetIndex = () => api.get(`${BaseUrl}/api/${AssetIndexApi}`);

export const AssetCreate = () => api.get(`${BaseUrl}/api/${AssetCreateApi}`);


export const AssetStore = (data) =>
  api.post(`${BaseUrl}/api/${AssetStoreApi}`, data, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

export const AssetEdit = (id) =>
  api.get(`${BaseUrl}/api/${AssetEditApi}/${id}`, {
    headers: {
      "Content-Type": "application/json",
    },
  });

export const AssetUpdate = (data, id) =>
  api.post(`${BaseUrl}/api/${AssetUpdateApi}/${id}`, data, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

export const AssetDelete = (id) =>
  api.post(`${BaseUrl}/api/${AssetDeleteApi}/${id}`);
