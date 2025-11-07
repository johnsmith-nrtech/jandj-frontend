import BaseUrl, { SideBarIndex } from "../api";
import api from "../setup";

export const SideBarApi = async () => {
  return api.get(`${BaseUrl}/api/${SideBarIndex}`);
};
