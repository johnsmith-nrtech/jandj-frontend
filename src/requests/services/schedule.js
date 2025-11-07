import BaseUrl, {
  ScheduleCreateApi,
  ScheduleDeleteApi,
  ScheduleEditApi,
  ScheduleIndexApi,
  ScheduleStoreApi,
  ScheduleUpdateApi,
  ScheduleIndexApi5Why,
  ScheduleCreateApi5WhysApi,
  ScheduleIndexApiFishboneApi,
  ScheduleIndexApifmea,
} from "../api";
import api from "../setup";

export const APQPScheduleIndex = async () =>
  api.get(`${BaseUrl}/api/${ScheduleIndexApi}`);

export const FiveWhysScheduleIndex = async () =>
  api.get(`${BaseUrl}/api/${ScheduleIndexApi5Why}`);

export const FMEAScheduleIndex = async () =>
  api.get(`${BaseUrl}/api/${ScheduleIndexApifmea}`);

export const FishBoneScheduleIndex = async () =>
  api.get(`${BaseUrl}/api/${ScheduleIndexApiFishboneApi}`);

export const ScheduleCreate = async () =>
  api.get(`${BaseUrl}/api/${ScheduleCreateApi}`);

export const ScheduleCreate5whys = async () =>
  api.get(`${BaseUrl}/api/${ScheduleCreateApi5WhysApi}`);

export const ScheduleStore = async (data) =>
  api.post(`${BaseUrl}/api/${ScheduleStoreApi}`, data, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

export const ScheduleEdit = async (id) =>
  api.get(`${BaseUrl}/api/${ScheduleEditApi}/${id}`);

export const ScheduleUpdate = async (data, id) =>
  api.post(`${BaseUrl}/api/${ScheduleUpdateApi}/${id}`, data, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

export const ScheduleDelete = async (id) =>
  api.post(`${BaseUrl}/api/${ScheduleDeleteApi}/${id}`);
