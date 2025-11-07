import BaseUrl, { fivewhyInspectionQuestionCreate, createFiveWhysInspectionQuestionURL, DelQuestionChildRemoveUrl, DelInspectionOnCloseAPI } from "../api";
import api from "../setup";

export const StartInspectionQuestionCreate5Whys = async (data) =>
  api.post(`${BaseUrl}/api/${fivewhyInspectionQuestionCreate}`, data, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  
  export const CreateFiveWhysInspectionQuestion = async (data) =>
  api.post(`${BaseUrl}/api/${createFiveWhysInspectionQuestionURL}`, data, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  
  export const DelQuestionChildRemove = async (data) =>
    api.post(`${BaseUrl}/api/${DelQuestionChildRemoveUrl}`, data, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });


  export const DelInspectionOnClose = async (data) =>
    api.post(`${BaseUrl}/api/${DelInspectionOnCloseAPI}`, data, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });