/* eslint-disable no-unused-vars */
import { useEffect, useState } from "react";
import {
  Box,
  TextField,
  InputLabel,
  Checkbox,
  Typography,
  Autocomplete,
} from "@mui/material";
import { LoadingButton } from "@mui/lab";
import { useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  editUserInfoFetch,
  updateUserDetail,
} from "../../Redux/features/UsersSlice";
import Loader from "../../components/Loader";

const UpdateUser = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const {
    editUserInfo,
    editUserInfoloading,
    updateUserInfo,
    updateUserInfoloading,
  } = useSelector((state) => state.user);

  const [user, setUser] = useState({
    first_name: "",
    last_name: "",
    email: "",
    password: "",
    roles: [],
    signature: "",
    approver: "",
  });
  const [roles, setRoles] = useState([]);
  const [approver, setApprover] = useState([]);

  const [changePassword, setChangePassword] = useState(false);

  useEffect(() => {
    dispatch(editUserInfoFetch(id));
  }, [dispatch, id]);

  useEffect(() => {
    if (editUserInfo) {
      setUser((prevData) => ({
        ...prevData,
        ...editUserInfo.user,
        roles: editUserInfo?.user.roles.map((role) => role.name),
      }));

      setRoles(editUserInfo?.roles);
      setApprover(editUserInfo?.approver);
    }
  }, [editUserInfo]);

  const handleInputChange = (field, value) => {
    setUser((prevUser) => ({
      ...prevUser,
      [field]: value,
    }));
  };

  const isEmailValid = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return email === "" || emailRegex.test(email);
  };

  const handleUpdate = async () => {
    try {
      await dispatch(updateUserDetail({ user, id }));

      navigate("/users");
    } catch (error) {
      console.error("Error:", error);
    }
  };

  return (
    <Box
      component="form"
      sx={{
        "& .MuiTextField-root": { width: "100%" },
        px: 4,
        py: 8,
      }}
      noValidate
      autoComplete="off"
      className="container"
    >
      <Typography variant="h4">Update User</Typography>

      {editUserInfoloading ? (
        <Loader />
      ) : (
        <>
          <Box sx={{ display: "grid", gap: "16px 0", margin: "48px 0" }}>
            <Box>
              <InputLabel htmlFor={`outlined-required-firstname`}>
                First name
              </InputLabel>
              <TextField
                required
                id={`outlined-required-firstname`}
                placeholder="First name"
                value={user.first_name}
                onChange={(e) =>
                  handleInputChange("first_name", e.target.value)
                }
              />
            </Box>

            <Box>
              <InputLabel htmlFor={`outlined-required-lastname`}>
                Last name
              </InputLabel>
              <TextField
                required
                id={`outlined-required-lastname`}
                placeholder="Last name"
                value={user.last_name}
                onChange={(e) => handleInputChange("last_name", e.target.value)}
              />
            </Box>

            <Box>
              <InputLabel htmlFor={`outlined-required-email`}>Email</InputLabel>
              <TextField
                required
                id={`outlined-required-email`}
                placeholder="Email"
                value={user.email}
                onChange={(e) => handleInputChange("email", e.target.value)}
                error={!isEmailValid(user.email)}
                helperText={
                  user.email !== "" && !isEmailValid(user.email)
                    ? "Invalid email"
                    : ""
                }
              />
            </Box>

            <Box sx={{ display: "flex", alignItems: "center" }}>
              <Checkbox
                id={`outlined-change-password`}
                checked={changePassword}
                onChange={() => setChangePassword(!changePassword)}
              />
              <InputLabel htmlFor={`outlined-change-password`}>
                Change Password
              </InputLabel>
            </Box>

            {changePassword && (
              <Box>
                <InputLabel htmlFor={`outlined-required-password`}>
                  Password
                </InputLabel>
                <TextField
                  required
                  id={`outlined-required-password`}
                  type="password"
                  placeholder="Password"
                  value={user.password}
                  onChange={(e) =>
                    handleInputChange("password", e.target.value)
                  }
                />
              </Box>
            )}

            <Box>
              <Autocomplete
                sx={{ my: 2, width: "100%" }}
                id={`outlined-roles`}
                options={roles}
                getOptionLabel={(option) => option.name}
                onChange={(event, newValue) =>
                  handleInputChange("roles", [newValue.name])
                }
                value={
                  roles.find((role) => role.name === user?.roles[0]) || null
                }
                renderInput={(params) => (
                  <>
                    <InputLabel htmlFor={`outlined-roles`}>Roles</InputLabel>
                    <TextField {...params} placeholder="Add role..." />
                  </>
                )}
              />
            </Box>
            {user.roles[0] !== "Approver" && (
              <Box>
                <Autocomplete
                  disableClearable
                  sx={{ width: "100%", my: 2 }}
                  id={`outlined-approver`}
                  options={approver}
                  getOptionLabel={(option) => option.first_name}
                  onChange={(event, newValue) =>
                    handleInputChange("approver", newValue.id)
                  }
                  value={
                    approver.find((role) => role.id === user?.approver) || null
                  }
                  renderInput={(params) => (
                    <>
                      <InputLabel htmlFor={`outlined-roles`}>
                        Approve User
                      </InputLabel>
                      <TextField {...params} placeholder="Add approver..." />
                    </>
                  )}
                />
              </Box>
            )}
            <Box sx={{ width: "400px" }}>
              <InputLabel htmlFor={`outlined-required-signature`}>
                Signature
              </InputLabel>
              <Box sx={{ display: "flex", gap: "16px", alignItems: "center" }}>
                <TextField
                  sx={{ border: "1px dotted gray", borderRadius: "4px" }}
                  type="file"
                  accept="image/*"
                  onChange={(e) => {
                    const file = e.target.files[0];

                    if (file && file.type.startsWith("image/")) {
                      const reader = new FileReader();

                      reader.onloadend = () => {
                        const newUser = { ...user, signature: reader.result };
                        setUser(newUser);
                      };

                      reader.readAsDataURL(file);
                    }
                  }}
                />
                {user.signature && (
                  <img src={user.signature} alt={`Signature`} width={48} />
                )}
              </Box>
            </Box>
          </Box>
          <LoadingButton
            loading={updateUserInfoloading}
            variant="contained"
            onClick={handleUpdate}
            sx={{
              backgroundColor: "#675DF4",
              padding: "8px 16px",
              color: "#FFFFFF",
              textTransform: "unset",
              borderRadius: "8px",
              "&:hover": {
                backgroundColor: "#7470F5",
              },
            }}
          >
            Save changes
          </LoadingButton>
        </>
      )}
    </Box>
  );
};

export default UpdateUser;
