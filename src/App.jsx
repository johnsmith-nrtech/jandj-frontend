import { Suspense, useEffect } from "react";
import { useNavigate } from "react-router-dom";

import { ToastNotification } from "./pages/Notifications/ToastNotification";
import SuspenseLoader from "./components/shared/SuspenseLoader";

import {
  checkVersionAndLogout,
  saveCurrentVersion,
} from "./components/Utilites";
import { logout, resetState } from "./Redux/features/AuthSlice";
import { useDispatch } from "react-redux";
import { PageRouter } from "./router/PageRouter";

// Styles
import "./css/style.css";
import "./index.css";

// Import the LogoutAfter24Hours component
import LogoutAfter24Hours from "./components/LogoutAfter24Hours";

const App = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (
      location.pathname === "/forgetpassword" ||
      location.pathname === "/password-reset"
    ) {
      return;
    }

    if (!token) {
      navigate("/");
    } else {
      checkVersionAndLogout(
        () => dispatch(logout()),
        () => dispatch(resetState())
      );
    }
  }, [navigate, dispatch, location.pathname]);

  useEffect(() => {
    saveCurrentVersion();
  }, []);

  return (
    <>
      <ToastNotification />

      {/* Check for 24-hour session expiration */}
      <LogoutAfter24Hours />

      <Suspense fallback={<SuspenseLoader />}>
        <PageRouter />
      </Suspense>
    </>
  );
};

export default App;
