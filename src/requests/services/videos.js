import BaseUrl, { VideosIndexApi, VideosStoreApi } from "../api";
import api from "../setup";

export const VideosIndex = async () =>
  api.get(`${BaseUrl}/api/${VideosIndexApi}`);

export const VideosStore = async (data) =>
  api.post(`${BaseUrl}/api/${VideosStoreApi}`, data, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

export const VideosEdit = async (id) =>
  api.get(`${BaseUrl}/api/${VideosStoreApi}/${id}`);

export const VideosUpdate = async (id) =>
  api.put(`${BaseUrl}/api/${VideosStoreApi}/${id}`);
