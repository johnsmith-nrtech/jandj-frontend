import BaseUrl, { AuditLogsIndex } from "../api";
import api from "../setup";

export const LogsIndex = async () =>
  api.get(`${BaseUrl}/api/${AuditLogsIndex}`);
