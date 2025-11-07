import BaseUrl, { fileDeleteApi, fileUploadApi } from "../api";
import api from "../setup";

export const deleteFile = async (data) =>
  api.post(`${BaseUrl}/api/${fileDeleteApi}`, data);

export const uploadFilefuc = async (data) =>
  api.post(`${BaseUrl}/api/${fileUploadApi}`, data, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
