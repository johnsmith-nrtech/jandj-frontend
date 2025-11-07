import { Navigate, Outlet, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { useEffect } from "react";
import PropTypes from "prop-types";
// import Loader from "../components/Loader";

const ProtectedRouteUser = ({ permissionName, ...props }) => {
  const token = localStorage.getItem("token");
  const navigate = useNavigate();

  const { userPermissionData } = useSelector((state) => state.permissions);

  useEffect(() => {
    if (!token) {
      navigate("/", { replace: true });
      return;
    }

    const hasPermission = userPermissionData?.some(
      (permission) => permission.value === permissionName
    );

    if (!hasPermission) {
      navigate(-1);
    }
  }, [token, userPermissionData, permissionName, navigate]);

  if (!token) return <Navigate to="/" />;

  const hasPermission = userPermissionData?.some(
    (permission) => permission.value === permissionName
  );

  if (hasPermission) {
    return <Outlet {...props} />;
  }

  return null;
};

ProtectedRouteUser.propTypes = {
  permissionName: PropTypes.string.isRequired,
};

export default ProtectedRouteUser;
