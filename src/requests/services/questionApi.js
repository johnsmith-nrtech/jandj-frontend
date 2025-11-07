import BaseUrl, {
  FetchQuestionTypesApi,
  UpdateQuestionTypesApi,
  SyncQuestionTypesApi,
} from "../api";
import api from "../setup";

export const FetchQuestionTypes = () =>
  api.get(`${BaseUrl}/api/${FetchQuestionTypesApi}`);

export const QuestionTypesUpdate = async (data) =>
  api.post(`${BaseUrl}/api/${UpdateQuestionTypesApi}/31`, data, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

export const AddQuestionType = async (data) =>
  api.post(`${BaseUrl}/api/${SyncQuestionTypesApi}`, data, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
