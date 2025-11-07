import BaseUrl, { FeedBackApi, FeedBackStoreApi } from "../api";
import api from "../setup";

export const FeedBackIndex = async () => {
  return api.get(`${BaseUrl}/api/${FeedBackApi}`);
};

export const FeedBackStore = async (data) => {
  return api.post(`${BaseUrl}/api/${FeedBackStoreApi}`, data, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
};
