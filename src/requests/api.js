let BaseUrl = import.meta.env.VITE_API_URL;

export default BaseUrl;

//passwordforgot rest Api urls
export const passwordforgotApi = "forgot-password";
export const passwordforgotrestApi = "reset-password";

//authentication urls
export const LoginApi = "login";
export const LogoutApi = "logout";
export const CheckLoginApi = "check";

//template api
export const TemplateListApi = "template/listTemplate";
export const TemplateList5WhysApi = "template/five_why_template/list";
export const TemplateListFishBoneApi = "template/fishbone/list";
export const TemplateListFMEAApi = "template/fmea/list";
export const LoadTemplateApi = "findTemplate";
export const LoadTemplateUpdatedApi = "findTemplateUpdated";
export const CreateTemplateApi = "template/store";
export const SaveTemplateApi = "template/save";
export const UpdateTemplateApi = "template/update";
export const ArchiveTemplateApi = "template/archive";
export const UnArchiveTemplateApi = "template/unArchive";
export const DuplicateTemplateApi = "template/duplicate";
// user get for dropdown fmea
export const MemberUsersApi = "get/user_insepction";
// 5Whys template api save
export const SaveTemplateApiUncomepleted = "template/save_uncomepleted";
// users api
export const UserRolesApi = "users/create";
export const UserCreateApi = "users";
export const UserListApi = "users";
export const UserUpdateApi = "users/update";
export const UserDeleteApi = "users/delete";
export const UserIdApi = "users";
export const UserInfoApi = "user";
export const UserSaveTokenApi = "save-token";

// roles api
export const RoleApi = "roles/create";
export const RoleCreateApi = "roles";
export const RoleListApi = "roles";
export const RoleUpdateApi = "roles";
export const RoleIdApi = "roles";

// site api
export const SiteUserApi = "site_users/index";
export const SiteStoreApi = "site_users/store";
export const SiteEditApi = "site_users/edit";
export const SiteCreateApi = "site_users/create";
export const SiteStoreUserApi = "site_users/store_users";
export const SiteDeleteApi = "site_users/delete";
export const SiteUpdateApi = "site_label/update_site";

// label api
export const SiteLabelApi = "site_label/index";
export const SiteLabelStoreApi = "site_label/store";
export const SiteLabelEditApi = "site_label/edit";
export const SiteLabelUpdateApi = "site_label/update_lable";
export const SiteLabelDeleteApi = "site_label/delete";
export const SiteLabelUpdateAllApi = "site_label/update_lable_all";

// asset api
export const AssetIndexApi = "asset/index ";
export const AssetCreateApi = "asset/create ";
export const AssetStoreApi = "asset/store";
export const AssetEditApi = "asset/edit";
export const AssetUpdateApi = "asset/update";
export const AssetDeleteApi = "asset/delete";
export const AssetUpdateUserApi = "asset/update";

// action api
export const ActionIndexApi = "action/index ";
export const ActionIndexApi5Why = "action/5whys/index ";
export const ActionCreateApi = "action/create ";
export const ActionStoreApi = "action/store";
export const ActionEditApi = "action/edit";
export const ActionUpdateApi = "action/update";
export const ActionDeleteApi = "action/delete";
export const ActionIndexApiFishBone = "action/fishbone/index";

export const ActionIndexApifmea = "action/fmea/index";

// notifications
export const NotificationsIndexApi = "notification/index";
export const NotificationsSettingApi = "notification/setting";
export const NotificationsUpdateApi = "notification/setting/update";

export const ActionLabelIndexApi = "action_label/index ";
export const ActionLabelCreateApi = "action_label/create ";
export const ActionLabelStoreApi = "action_label/store";
export const ActionLabelEditApi = "action_label/edit";
export const ActionLabelUpdateApi = "site_label/update_lable";
export const ActionLabelDeleteApi = "site_label/delete";

// 5whys schedule api
export const ScheduleCreateApi5WhysApi = "template/five_why_template/list";
// schedule api

export const ScheduleIndexApi = "schedule/index";

export const ScheduleCreateApi = "schedule/create";
export const ScheduleStoreApi = "schedule/store";
export const ScheduleEditApi = "schedule/edit";
export const ScheduleUpdateApi = "schedule/update";
export const ScheduleDeleteApi = "schedule/delete";
// schedule 5Whys api
export const ScheduleIndexApi5Why = "schedule/5why/index";

// schedule 5Whys api
export const ScheduleIndexApifmea = "schedule/fmea/index";

// schedule FMEA
export const ScheduleIndexApiFishboneApi = "schedule/fishbone/index";

//page api
export const ReportDummyPageApi = "check";
export const ReportPageApi = "check_list";

//inspection api
export const InspectionsListApi = "inspections";
export const InspectionsListApi5Why = "inspections/five_why";

export const InspectionsListApiFishBone = "inspections/fish-bone";
export const InspectionsListApiFMEA = "inspections/fmea";
export const ResumeInspectionApi = "inspection/resume";
export const InspectionUpdateApi = "inspection/update";
export const InspectionFileUploadApi = "answer/fileUpload";
export const InspectionDeleteFileApi = "answer/fileDelete";
export const InspectionApproveRejectApi = "inspections/stauts_update";
export const dashboardFilterTemplate = "dashboard/template/inspections";

//inspection5Whys api
export const ResumeInspectionApi5Why = "inspection/fivewhy/resume";

//inspection5Whys api
export const ResumeInspectionApifishbone = "inspection/fish-bone/resume";

//report api
export const FetchReportApi = "inspection/fetchReport";

//report api
export const FetchReportApi5Why = "inspection/fetchReport/5why";
export const FetchReportApiFishbone = "inspection/fetchReport/fishbone";

export const FetchQuestionTypesApi = "questions/types";
export const UpdateQuestionTypesApi = "types/update";
export const SyncQuestionTypesApi = "questions/types";

//file api
export const fileUploadApi = "file/upload";
export const fileDeleteApi = "file/delete";

// sidebar api
export const SideBarIndex = "sidebar/index";

// feedback api
export const FeedBackApi = "feedback/index";
export const FeedBackStoreApi = "feedback/save";

// permissions api
export const PermissionsEndpoint = "permissions/index";
export const PermissionsStore = "permissions/store";
export const UserPermissions = "user/permissions";

// roles api
export const RolesEndpointIndex = "roles/index";
export const RolesEndpointCreate = "roles/create";
export const RolesEndpointStore = "roles/store";
export const RolesEndPointEdit = "roles/edit";
export const RolesEndPointDelete = "roles/delete";
export const RolesEndPointUpdate = "roles/update";

// audit logs api
export const AuditLogsIndex = "logs/index";

// general settings
export const GeneralSettingsIndexApi = "general-settings/index";
export const GeneralSettingsStoreApi = "general-settings/store";
export const DisclaimerImageApi = "general-settings/disclaimer";

// dashboard
export const DashboardIndexApi = "dashboard/index";

// video
export const VideosIndexApi = "videos";
export const VideosStoreApi = "videos";
export const VideosEditApi = "videos/edit";
export const VideosUpdateApi = "videos/update";

// fiveWhys InspectionQuestionCreate
export const fivewhyInspectionQuestionCreate = "inspection/create";
export const createFiveWhysInspectionQuestionURL = "inspection/question/create";
export const DelQuestionChildRemoveUrl = "inspection/question/delete";

// fiveWhys Inspection Del on Close
export const DelInspectionOnCloseAPI = "inspection/delete";

// fishbone
export const FishBoneAddQuestionInTemplate =
  "inspection/question/create/fish-bone";
