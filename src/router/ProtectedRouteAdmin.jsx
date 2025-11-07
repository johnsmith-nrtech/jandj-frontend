import { Outlet, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { useEffect } from "react";
import Loader from "../components/Loader";

const ProtectedRouteAdmin = (props) => {
  const token = localStorage.getItem("token");
  const navigate = useNavigate();
  const { currentUserInfo } = useSelector((state) => state.user);

  useEffect(() => {
    if (!token) {
      //   console.log("No token found, navigating to home.");
      navigate("/", { replace: true });
      return;
    }

    if (token && currentUserInfo?.roles?.[0]?.name !== "Admin") {
      //   console.log("User is not admin, navigating back.");
      navigate(-1);
    }
  }, [token, currentUserInfo, navigate]);

  if (!currentUserInfo) {
    // console.log("No user info available, showing loader.");
    return <Loader />;
  }

  if (currentUserInfo.roles[0].name === "Admin") {
    // console.log("User is admin, rendering outlet.");
    return <Outlet {...props} />;
  }

  //   console.log("User info loaded, but not admin, returning null.");
  return <Loader />;
};

export default ProtectedRouteAdmin;
