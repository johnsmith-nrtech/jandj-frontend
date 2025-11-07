import BaseUrl, { DashboardIndexApi } from "../api";
import api from "../setup";

export const DashboardStats = async () =>
  api.get(`${BaseUrl}/api/${DashboardIndexApi}`);
