import BaseUrl, {
  ReportPageApi,
  ReportDummyPageApi,
  FetchReportApi,
  FetchReportApi5Why,
  FetchReportApiFishbone,
} from "../api";
import api from "../setup";

export const ReportDummyPage = async (parameter, attempt) =>
  api.get(`${BaseUrl}/api/${ReportDummyPageApi}/${parameter}/${attempt}`);

export const FetchReport = async (parameter) =>
  api.get(`${BaseUrl}/api/${FetchReportApi}/${parameter}`);

export const FetchReport5Whys = async (parameter) =>
  api.get(`${BaseUrl}/api/${FetchReportApi5Why}/${parameter}`);

export const FetchReportFishBone = async (parameter) =>
  api.get(`${BaseUrl}/api/${FetchReportApiFishbone}/${parameter}`);

export const ReportPage = async (parameter) =>
  api.get(`${BaseUrl}/api/${ReportPageApi}/${parameter}`);
