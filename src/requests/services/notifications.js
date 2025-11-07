import BaseUrl, {
  NotificationsIndexApi,
  NotificationsSettingApi,
  NotificationsUpdateApi,
} from "../api";
import api from "../setup";

export const NotificationsIndex = async () =>
  api.get(`${BaseUrl}/api/${NotificationsIndexApi}`);

export const NotificationsSetting = async () =>
  api.get(`${BaseUrl}/api/${NotificationsSettingApi}`);

export const NotificationsUpdate = (data) =>
  api.post(`${BaseUrl}/api/${NotificationsUpdateApi}`, data, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
