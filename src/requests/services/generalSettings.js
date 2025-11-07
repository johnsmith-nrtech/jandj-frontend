import BaseUrl, {
  GeneralSettingsIndexApi,
  GeneralSettingsStoreApi,
  DisclaimerImageApi,
} from "../api";
import api from "../setup";

export const GeneralSettingsIndex = async () => {
  return api.get(`${BaseUrl}/api/${GeneralSettingsIndexApi}`);
};

export const GeneralSettingsStore = async (data) => {
  return api.post(`${BaseUrl}/api/${GeneralSettingsStoreApi}`, data, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
};

export const DisclaimerImage = async () => {
  return api.get(`${BaseUrl}/api/${DisclaimerImageApi}`);
};
