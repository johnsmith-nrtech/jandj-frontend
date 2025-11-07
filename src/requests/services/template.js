import BaseUrl, {
  ArchiveTemplateApi,
  CreateTemplateApi,
  DuplicateTemplateApi,
  FetchQuestionTypesApi,
  InspectionDeleteFileApi,
  InspectionFileUploadApi,
  InspectionUpdateApi,
  InspectionsListApi,
  LoadTemplateApi,
  LoadTemplateUpdatedApi,
  ResumeInspectionApi,
  SaveTemplateApi,
  TemplateListApi,
  UnArchiveTemplateApi,
  UpdateTemplateApi,
  TemplateList5WhysApi,
  TemplateListFishBoneApi,
  TemplateListFMEAApi,
  InspectionApproveRejectApi,
  dashboardFilterTemplate,
  InspectionsListApi5Why,
  InspectionsListApiFishBone,
  InspectionsListApiFMEA,
  ResumeInspectionApi5Why,
  SaveTemplateApiUncomepleted,
  FishBoneAddQuestionInTemplate,
  ResumeInspectionApifishbone,
  MemberUsersApi,
} from "../api";
import api from "../setup";

export const TemplateList = async () =>
  api.get(`${BaseUrl}/api/${TemplateListApi}`);

export const TemplateList5Whys = async () =>
  api.get(`${BaseUrl}/api/${TemplateList5WhysApi}`);

export const TemplateListFishBone = async () =>
  api.get(`${BaseUrl}/api/${TemplateListFishBoneApi}`);

export const TemplateListFMEA = async () =>
  api.get(`${BaseUrl}/api/${TemplateListFMEAApi}`);
//Member Users FEMEA
export const MemberUsersFEMEA = async () =>
  api.get(`${BaseUrl}/api/${MemberUsersApi}`);

export const TypesList = async () =>
  api.get(`${BaseUrl}/api/${FetchQuestionTypesApi}`);

export const LoadTemplate = async (parameter) =>
  api.get(`${BaseUrl}/api/${LoadTemplateApi}/${parameter}`);

export const ArchiveTemplate = async (parameter) =>
  api.get(`${BaseUrl}/api/${ArchiveTemplateApi}/${parameter}`);

export const UnArchiveTemplate = async (parameter) =>
  api.get(`${BaseUrl}/api/${UnArchiveTemplateApi}/${parameter}`);

export const DuplicateTemplate = async (parameter) =>
  api.get(`${BaseUrl}/api/${DuplicateTemplateApi}/${parameter}`);

export const LoadTemplateUpdated = async (parameter) =>
  api.get(`${BaseUrl}/api/${LoadTemplateUpdatedApi}/${parameter}`);

export const ResumeInspectionAPQP = async (parameter, inspectionId) =>
  api.get(`${BaseUrl}/api/${ResumeInspectionApi}/${parameter}/${inspectionId}`);

export const ResumeInspection5why = async (parameter, inspectionId) =>
  api.get(
    `${BaseUrl}/api/${ResumeInspectionApi5Why}/${parameter}/${inspectionId}`
  );

export const ResumeInspectionfishbone = async (parameter, inspectionId) =>
  api.get(
    `${BaseUrl}/api/${ResumeInspectionApifishbone}/${parameter}/${inspectionId}`
  );

export const InspectionsListLoad = async (payload) =>
  api.get(`${BaseUrl}/api/${InspectionsListApi}?${payload ? payload : ""}`);

export const InspectionsListLoad5Whys = async (payload) =>
  api.get(`${BaseUrl}/api/${InspectionsListApi5Why}?${payload ? payload : ""}`);

export const InspectionsListLoadFishBone = async (payload) =>
  api.get(
    `${BaseUrl}/api/${InspectionsListApiFishBone}?${payload ? payload : ""}`
  );

export const InspectionsListLoadFMEA = async (payload) =>
  api.get(`${BaseUrl}/api/${InspectionsListApiFMEA}?${payload ? payload : ""}`);

export const CreateTemplate = async (data) =>
  api.post(`${BaseUrl}/api/${CreateTemplateApi}`, data, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

export const UpdateTemplate = async (data) =>
  api.post(`${BaseUrl}/api/${UpdateTemplateApi}`, data, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

export const SaveTemplate = async (data) =>
  api.post(`${BaseUrl}/api/${SaveTemplateApi}`, data);

export const saveUncomepleted = async (data) =>
  api.post(`${BaseUrl}/api/${SaveTemplateApiUncomepleted}`, data);

export const InspectionUpdate = async (data) =>
  api.post(`${BaseUrl}/api/${InspectionUpdateApi}`, data);

export const InspectionDeleteAnswerFile = async (data) =>
  api.post(`${BaseUrl}/api/${InspectionDeleteFileApi}`, data);

export const InspectionUploadAnswerFile = async (data, headers) =>
  api.post(`${BaseUrl}/api/${InspectionFileUploadApi}`, data, headers);

export const InspectionApproveReject = async ({ report_id, status }) =>
  api.get(
    `${BaseUrl}/api/${InspectionApproveRejectApi}/${report_id}/${status}`
  );

export const FetchInspectionTemplateFilter = async (payload) =>
  api.get(`${BaseUrl}/api/${dashboardFilterTemplate}/${payload}`);

// fishbone add question template
export const AddQuestionInTemplate = async (data) =>
  api.post(`${BaseUrl}/api/${FishBoneAddQuestionInTemplate}`, data, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

// FMEA
export const FetchFMEATemplate = async (type) =>
  api.get(`${BaseUrl}/api/fetch/template/fmea/${type}`);

export const FetchResumeFMEATemplate = async (type, parameter, inspectionId) =>
  api.get(`${BaseUrl}/api/inspection/resume/fmea/${parameter}/${inspectionId}`);

// FMEA Configuration
export const FetchFMEAConfig = async () =>
  api.get(`${BaseUrl}/api/configuration`);

export const FMEATypeConfigStore = async (data) =>
  api.post(`${BaseUrl}/api/configuration`, data, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

export const FMEATypeUpdate = async (id, data) =>
  api.post(`${BaseUrl}/api/update/configuration/${id}`, data, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

export const FMEATypeDelete = async (id) =>
  api.get(`${BaseUrl}/api/delete/configuration/${id}`);
