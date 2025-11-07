import BaseUrl, {
  ActionIndexApi,
  ActionCreateApi,
  ActionStoreApi,
  ActionEditApi,
  ActionUpdateApi,
  ActionDeleteApi,
  ActionLabelIndexApi,
  ActionLabelCreateApi,
  ActionLabelStoreApi,
  ActionLabelUpdateApi,
  ActionLabelDeleteApi,
  ActionIndexApi5Why,
  ActionIndexApiFishBone,
  ActionIndexApifmea,
} from "../api";
import api from "../setup";

export const ActionIndex = async () => {
  return api.get(`${BaseUrl}/api/${ActionIndexApi}`);
};

export const ActionIndex5Why = async () => {
  return api.get(`${BaseUrl}/api/${ActionIndexApi5Why}`);
};

export const ActionIndexFishBone = async () => {
  return api.get(`${BaseUrl}/api/${ActionIndexApiFishBone}`);
};


export const ActionIndexFmea = async () => {
  return api.get(`${BaseUrl}/api/${ActionIndexApifmea}`);
};

export const ActionCreate = async () => {
  return api.get(`${BaseUrl}/api/${ActionCreateApi}`, {
    headers: {
      "Content-Type": "application/json",
    },
  });
};

export const ActionStore = async (data) => {
  return api.post(`${BaseUrl}/api/${ActionStoreApi}`, data, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
};

export const ActionEdit = async (id) => {
  return api.get(`${BaseUrl}/api/${ActionEditApi}/${id}`, {
    headers: {
      "Content-Type": "application/json",
    },
  });
};

export const ActionUpdate = async (data, id) => {
  return api.post(`${BaseUrl}/api/${ActionUpdateApi}/${id}`, data, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
};

export const ActionDelete = async (id) => {
  return api.post(`${BaseUrl}/api/${ActionDeleteApi}/${id}`);
};

// Action Labels

export const ActionLabelIndex = async () => {
  return api.get(`${BaseUrl}/api/${ActionLabelIndexApi}`);
};

export const ActionLabelEdit = async () => {
  return api.get(`${BaseUrl}/api/${ActionLabelCreateApi}`, {
    headers: {
      "Content-Type": "application/json",
    },
  });
};

export const ActionLabelStore = async (data) => {
  return api.post(`${BaseUrl}/api/${ActionLabelStoreApi}`, data, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
};

export const ActionLabelUpdate = async (data, id) => {
  return api.post(`${BaseUrl}/api/${ActionLabelUpdateApi}/${id}`, data, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
};

export const ActionLabelDelete = async (id) => {
  return api.post(`${BaseUrl}/api/${ActionLabelDeleteApi}/${id}`);
};
