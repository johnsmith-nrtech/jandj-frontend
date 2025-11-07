import { Route, Routes } from "react-router-dom";
import { lazy } from "react";

// PAGES
import Dashboard from "../pages/Dashboard";
import Actions from "../pages/Actions";
import ScheduleUpdate from "../pages/Schedules/ScheduleUpdate";
import Users from "../pages/Users";
import CreateUser from "../pages/Users/CreateUser";
import UpdateUser from "../pages/Users/UpdateUser";
import SiteList from "../pages/Sites";
import SiteCreateComponent from "../components/Sites/SiteCreateComponent";
import SiteDeleteComponent from "../components/Sites/SiteDeleteComponent";
import Assets from "../pages/Assets";
import EditAssets from "../pages/Assets/EditAssets";
import AddAssets from "../pages/Assets/AddAssets";
import ActionsSetting from "../pages/Actions/ActionsSetting";
import Notifications from "../pages/Notifications";
import NotificationSetting from "../pages/Notifications/NotificationSetting";
import Permissions from "../pages/Permissions";
import AuditLogs from "../pages/AuditLogs";
import GeneralSettings from "../pages/GeneralSettings";
import Role from "../pages/Role";
import Feedback from "../pages/Help/Feedback";
import UserManual from "../pages/Help/UserManual";
import VideoLayout from "../pages/Help/VideoLayout";
import PasswordReset from "../pages/Auth/PasswordReset";
import {
  APQPTemplateList,
  APQPTemplateCreate,
  APQPScheduleList,
  APQPScheduleCreate,
  APQPStartInspection,
  APQPInspectionList,
  APQPInspectionReport,
} from "../pages/APQP";
import {
  FiveWhysTemplatesList,
  FiveWhysTemplateCreate,
  FiveWhysInspectionList,
  FiveWhysStartInspection,
  FiveWhysScheduleCreate,
  FiveWhysInspectionReport,
} from "../pages/FiveWhys";
import {
  FishBoneTemplateList,
  FishBoneTemplateCreate,
  FishBoneScheduleList,
  FishBoneScheduleCreate,
  FishBoneStartInspection,
  FishBoneInspectionList,
  FishBoneInspectionReport,
} from "../pages/FishBone";
import {
  FMEATemplatesList,
  FMEAScheduleList,
  FMEAScheduleCreate,
  FMEAInspectionList,
  FMEAStartInspection,
  FMEAInspectionReport,
  FMEAConfiguration,
  FMEATemplateCreate,
} from "../pages/FMEA";
// Layout
import Layout from "../layout/layout";

// Lazy-loaded components
const LoginPage = lazy(() => import("../pages/Auth/LoginPage"));
const ForgotPassword = lazy(() => import("../pages/Auth/ForgotPassword"));

// protected components
import ProtectedRouteAdmin from "./ProtectedRouteAdmin";
import ProtectedRouteUser from "./ProtectedRouteUser";

export const PageRouter = () => {
  return (
    <Routes>
      <Route path="/" element={<LoginPage />} />
      <Route path="forgetpassword" element={<ForgotPassword />} />
      <Route path="password-reset" element={<PasswordReset />} />
      <Route element={<Layout />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/notifications" element={<Notifications />} />
        <Route element={<ProtectedRouteAdmin />}>
          <Route path="/permissions" element={<Permissions />} />
        </Route>
        <Route path="notifications/account" element={<NotificationSetting />} />
        <Route element={<ProtectedRouteUser permissionName="apqp" />}>
          <Route path="/templates" element={<APQPTemplateList />} />
        </Route>
        <Route element={<ProtectedRouteUser permissionName="5why" />}>
          <Route path="/templates-5whys" element={<FiveWhysTemplatesList />} />
        </Route>
        <Route element={<ProtectedRouteUser permissionName="fish-bone" />}>
          <Route path="/fish-bone" element={<FishBoneTemplateList />} />
        </Route>
        <Route element={<ProtectedRouteUser permissionName="fmea" />}>
          <Route path="/fmea" element={<FMEATemplatesList />} />
        </Route>
        <Route element={<ProtectedRouteAdmin permissionName="configuration" />}>
          <Route path="/configuration" element={<FMEAConfiguration />} />
        </Route>
        <Route
          element={<ProtectedRouteUser permissionName="apqp-inspection" />}
        >
          <Route path="/inspections" element={<APQPInspectionList />} />
        </Route>
        <Route
          element={<ProtectedRouteUser permissionName="5why-inspection" />}
        >
          <Route
            path="/inspections-5whys"
            element={<FiveWhysInspectionList />}
          />
        </Route>
        <Route
          element={<ProtectedRouteUser permissionName="fish-bone-inspection" />}
        >
          <Route
            path="/inspections-fishbone"
            element={<FishBoneInspectionList />}
          />
        </Route>
        <Route
          element={<ProtectedRouteUser permissionName="fmea-inspection" />}
        >
          <Route path="/inspections-fmea" element={<FMEAInspectionList />} />
        </Route>
        <Route element={<ProtectedRouteAdmin />}>
          <Route path="/users" element={<Users />} />
          <Route path="/user-create" element={<CreateUser />} />
          <Route path="user-edit/:id" element={<UpdateUser />} />
        </Route>

        <Route path="/sites" element={<SiteList />} />
        <Route path="/site-create" element={<SiteCreateComponent />} />
        <Route path="site-delete/:id" element={<SiteDeleteComponent />} />
        <Route path="/assets" element={<Assets />} />
        <Route path="assets/edit/:id" element={<EditAssets />} />
        <Route path="assets/add" element={<AddAssets />} />
        <Route path="/actions" element={<Actions />} />
        <Route path="/actions-5whys" element={<Actions type={"5whys"} />} />
        <Route
          path="/actions-fishbone"
          element={<Actions type={"fish-bone"} />}
        />
        <Route path="actions/settings" element={<ActionsSetting />} />
        <Route element={<ProtectedRouteAdmin />}>
          <Route path="roles" element={<Role />} />
        </Route>
        {/* schedule create */}
        <Route element={<ProtectedRouteUser permissionName="apqp-schedule" />}>
          <Route
            path="/schedule-create"
            element={<APQPScheduleCreate type={"apqp"} />}
          />
        </Route>
        <Route element={<ProtectedRouteUser permissionName="5why-schedule" />}>
          <Route
            path="/schedule-create-5whys"
            element={<FiveWhysScheduleCreate type={"5whys"} />}
          />
        </Route>
        <Route
          element={<ProtectedRouteUser permissionName="schedules-fishbone" />}
        >
          <Route
            path="/schedule-create-fishbone"
            element={<FishBoneScheduleCreate type={"fish-bone"} />}
          />
        </Route>
        <Route element={<ProtectedRouteUser permissionName="fmea-schedules" />}>
          <Route
            path="/schedule-create-fmea"
            element={<FMEAScheduleCreate type={"fmea"} />}
          />
        </Route>
        {/* schedule edit */}
        <Route element={<ProtectedRouteUser permissionName="apqp-schedule" />}>
          <Route path="/schedule-edit/:id" element={<ScheduleUpdate />} />
        </Route>
        <Route element={<ProtectedRouteUser permissionName="5why-schedule" />}>
          <Route path="/schedule-edit-5whys/:id" element={<ScheduleUpdate />} />
        </Route>
        <Route
          element={<ProtectedRouteUser permissionName="schedules-fishbone" />}
        >
          <Route
            path="/schedule-edit-fishbone/:id"
            element={<ScheduleUpdate />}
          />
        </Route>
        <Route element={<ProtectedRouteUser permissionName="fmea-schedules" />}>
          <Route path="/schedule-edit-fmea/:id" element={<ScheduleUpdate />} />
        </Route>
        {/* schedule list */}
        <Route element={<ProtectedRouteUser permissionName="apqp-schedule" />}>
          <Route path="/schedules" element={<APQPScheduleList />} />
        </Route>
        <Route element={<ProtectedRouteUser permissionName="5why-schedule" />}>
          <Route
            path="/schedules-5whys"
            element={<APQPScheduleList type={"5whys"} />}
          />
        </Route>
        <Route
          element={<ProtectedRouteUser permissionName="schedules-fishbone" />}
        >
          <Route
            path="/schedules-fishbone"
            element={<FishBoneScheduleList />}
          />
        </Route>
        <Route element={<ProtectedRouteUser permissionName="fmea-schedules" />}>
          <Route
            path="/schedules-fmea"
            element={<FMEAScheduleList type={"fmea"} />}
          />
        </Route>
        <Route path="/actions-fmea" element={<Actions type={"fmea"} />} />
        <Route element={<ProtectedRouteAdmin />}>
          <Route path="/auditlog" element={<AuditLogs />} />
        </Route>
        <Route path="/general-settings" element={<GeneralSettings />} />
        <Route path="/feedback" element={<Feedback />} />
        <Route path="/user-manual" element={<UserManual />} />
        <Route path="/video-tutorial" element={<VideoLayout />} />
      </Route>
      {/* APQP Templates Route */}
      <Route
        element={<ProtectedRouteUser permissionName="apqp-create-template" />}
      >
        <Route path="/template-create" element={<APQPTemplateCreate />} />
      </Route>
      <Route
        element={<ProtectedRouteUser permissionName="apqp-edit-template" />}
      >
        <Route
          path="template-edit/:parameter"
          element={<APQPTemplateCreate />}
        />
      </Route>
      <Route
        element={<ProtectedRouteUser permissionName="apqp-start-inspection" />}
      >
        <Route path="/template/:parameter" element={<APQPStartInspection />} />
      </Route>
      <Route
        element={<ProtectedRouteUser permissionName="apqp-start-inspection" />}
      >
        <Route
          path="/template/:parameter/:inspectionId"
          element={<APQPStartInspection />}
        />
      </Route>
      <Route
        element={<ProtectedRouteUser permissionName="apqp-start-inspection" />}
      >
        <Route
          path="/template-apqp-resume/:parameter/:inspectionId"
          element={<APQPStartInspection />}
        />
      </Route>
      <Route element={<ProtectedRouteUser permissionName="apqp-inspection" />}>
        <Route
          path="/inspection-report/:parameter"
          element={<APQPInspectionReport />}
        />
      </Route>
      {/* 5Why Templates Route */}
      <Route
        element={<ProtectedRouteUser permissionName="apqp-create-template" />}
      >
        <Route
          path="/template-create-5whys"
          element={<FiveWhysTemplateCreate />}
        />
      </Route>
      <Route
        element={<ProtectedRouteUser permissionName="5why-start-inspection" />}
      >
        <Route
          path="/template-5whys/:parameter"
          element={<FiveWhysStartInspection />}
        />
      </Route>
      <Route
        element={<ProtectedRouteUser permissionName="5why-start-inspection" />}
      >
        <Route
          path="/template-5whys/:parameter/:inspectionId"
          element={<FiveWhysStartInspection />}
        />
      </Route>
      <Route
        element={<ProtectedRouteUser permissionName="5why-start-inspection" />}
      >
        <Route
          path="/template-5whys-resume/:parameter/:inspectionId"
          element={<FiveWhysStartInspection />}
        />
      </Route>

      <Route
        element={<ProtectedRouteUser permissionName="5why-edit-template" />}
      >
        <Route
          path="template-edit-5whys/:parameter"
          element={<FiveWhysTemplateCreate />}
        />
      </Route>
      <Route element={<ProtectedRouteUser permissionName="5why-inspection" />}>
        <Route
          path="/inspection-report-5whys/:parameter"
          element={<FiveWhysInspectionReport />}
        />
      </Route>

      {/* Fish Bone Templates Route */}
      <Route
        element={
          <ProtectedRouteUser permissionName="fish-bone-create-template" />
        }
      >
        <Route
          path="template-create-fishbone"
          element={<FishBoneTemplateCreate />}
        />
      </Route>
      <Route
        element={
          <ProtectedRouteUser permissionName="fish-bone-start-inspection" />
        }
      >
        <Route
          path="template-fishbone/:parameter"
          element={<FishBoneStartInspection />}
        />
      </Route>
      <Route
        element={
          <ProtectedRouteUser permissionName="fish-bone-start-inspection" />
        }
      >
        <Route
          path="/template-fishbone/:parameter/:inspectionId"
          element={<FishBoneStartInspection />}
        />
      </Route>
      <Route
        element={
          <ProtectedRouteUser permissionName="fish-bone-start-inspection" />
        }
      >
        <Route
          path="/template-fishbone-resume/:parameter/:inspectionId"
          element={<FishBoneStartInspection />}
        />
      </Route>
      <Route
        element={<ProtectedRouteUser permissionName="fish-bone-inspection" />}
      >
        <Route
          path="/inspection-report-fishbone/:parameter"
          element={<FishBoneInspectionReport />}
        />
      </Route>

      {/* FMEA Templates Route */}
      {/* <Route
        element={<ProtectedRouteUser permissionName="fmea-create-template" />}
      >
        <Route path="/template-create-fmea" element={<FMEATemplateCreate />} />
      </Route>
      <Route
        element={<ProtectedRouteUser permissionName="fmea-edit-template" />}
      >
        <Route
          path="/fmea-template-edit/:parameter"
          element={<FMEATemplateCreate />}
        />
      </Route>*/}
      <Route
        element={<ProtectedRouteUser permissionName="fmea-start-inspection" />}
      >
        <Route
          path="/fmea-template/fmea_process"
          element={<FMEAStartInspection type={"fmea_process"} />}
        />
        <Route
          path="/fmea-template/fmea_design"
          element={<FMEAStartInspection type={"fmea_design"} />}
        />
      </Route>
      <Route
        element={<ProtectedRouteUser permissionName="fmea-start-inspection" />}
      >
        <Route
          path="/fmea-template-resume/:parameter/:inspectionId"
          element={<FMEAStartInspection />}
        />
      </Route>
      <Route element={<ProtectedRouteUser permissionName="fmea-inspection" />}>
        <Route
          path="/fmea-inspection-report/:parameter"
          element={<FMEAInspectionReport />}
        />
      </Route>
    </Routes>
  );
};
