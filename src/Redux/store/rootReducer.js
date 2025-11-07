import { combineReducers } from "redux";

import permissionsReducer from "../features/permissionsSlice";
import RolesReducer from "../features/RolesSlice";
import questionReducer from "../features/question";
import generalSettingsReducer from "../features/generalSettings";
import inspectionReducer from "../features/InspectionSlice";
import DashboardSlice from "../features/DashboardSlice";
import AuthSlice from "../features/AuthSlice";
import SidebarSlice from "../features/SidebarSlice";
import NotificationSlice from "../features/NotificationSlice";
import VideoSlice from "../features/VideoSlice";
import TemplateSlice from "../features/TemplateSlice";
import UsersSlice from "../features/UsersSlice";
import ScheduleSlice from "../features/ScheduleSlice";
import SiteSlice from "../features/SiteSlice";
import fiveWhyStartInspectionReducer from "../features/FiveWhysTemplate";
import ActionSlice from "../features/ActionSlice";
import filesSlice from "../features/filesSlice";
import AssetsSlice from "../features/AssetsSlice";
import FMEAConfig from "../features/FMEAConfiguration";
import FMEA from "../features/FMEASlice";
// import resetState from "../features/AuthSlice";

const rootReducer = combineReducers({
  permissions: permissionsReducer,
  roles: RolesReducer,
  question: questionReducer,
  generalSettings: generalSettingsReducer,
  inspection: inspectionReducer,
  dashboard: DashboardSlice,
  auth: AuthSlice,
  sidebar: SidebarSlice,
  notification: NotificationSlice,
  video: VideoSlice,
  template: TemplateSlice,
  user: UsersSlice,
  schedule: ScheduleSlice,
  sites: SiteSlice,
  fivewhystartinspection: fiveWhyStartInspectionReducer,
  file: filesSlice,
  action: ActionSlice,
  assets: AssetsSlice,
  fmeaConfig: FMEAConfig,
  fmea: FMEA,
});

export const rootReducerWithReset = (state, action) => {
  if (action.type === "auth/resetState") {
    localStorage.removeItem("token");
    localStorage.removeItem("persist:root");
    localStorage.removeItem("FMEA_parent_id");
    state = undefined;
  }

  return rootReducer(state, action);
};

export default rootReducerWithReset;
