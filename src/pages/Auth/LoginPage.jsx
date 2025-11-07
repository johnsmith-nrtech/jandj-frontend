import { useState, useEffect } from "react";
import {
  Grid,
  Stack,
  Box,
  Button,
  TextField,
  Alert,
  InputAdornment,
  IconButton,
} from "@mui/material";
import VpnKeyOutlinedIcon from "@mui/icons-material/VpnKeyOutlined";
import { useNavigate } from "react-router-dom";

import { LoadingButton } from "@mui/lab";
import Loader from "../../components/Loader";
import { useDispatch, useSelector } from "react-redux";
import { login } from "../../Redux/features/AuthSlice";
import { sidebarRequest } from "../../Redux/features/SidebarSlice";
import { currentUserinfoFetch } from "../../Redux/features/UsersSlice";
import { fetchDisclaimerImage } from "../../Redux/features/generalSettings";
import JNJLogo from "../../assets/imgs/jnj-logo.png";
import LoginHeroImg from "../../assets/imgs/jng-auth-bg.jpg";
import toast from "react-hot-toast";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import { fetchUserPermissions } from "../../Redux/features/permissionsSlice";

const LoginPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { user, loading, error } = useSelector((state) => state.auth);

  const [isPageLoading, setIsPageLoading] = useState(true);

  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });

  const onLogin = async (e) => {
    e.preventDefault();

    if (loginData.email.trim() === "" || loginData.password.trim() === "") {
      toast.error("Please Fill  All Fields");
      return;
    }

    try {
      await dispatch(login(loginData)).unwrap();
      localStorage.setItem("loginTimestamp", Date.now());
      dispatch(sidebarRequest());
      dispatch(currentUserinfoFetch());
      dispatch(fetchDisclaimerImage());
      dispatch(fetchUserPermissions());
    } catch (error) {
      console.log(error);
    }
  };

  const handlePasswordVisibility = () => {
    setLoginData({ ...loginData, showPassword: !loginData.showPassword });
  };

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      navigate("/dashboard");
    }
    setIsPageLoading(false);
  }, [navigate, user]);

  return (
    <>
      <Box>
        {isPageLoading ? (
          <Loader />
        ) : (
          <Grid container autoComplete="off" spacing={2}>
            <Grid item xs={12} autoComplete="off" md={6} lg={8}>
              <Box
                autoComplete="off"
                sx={{
                  backgroundImage: `url(${LoginHeroImg})`,
                  backgroundRepeat: "no-repeat",
                  backgroundSize: "cover",

                  height: "100vh",
                }}
              ></Box>
            </Grid>
            <Grid autoComplete="off" item xs={12} md={6} lg={4}>
              <Box
                component={"form"}
                autoComplete="off"
                onSubmit={onLogin}
                sx={{
                  width: "100%",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Stack
                  autoComplete="off"
                  alignItems="center"
                  justifyContent="center"
                  height="100vh"
                >
                  <Box maxWidth={"60%"} mb={4}>
                    <img src={JNJLogo} alt="JnJ" />
                  </Box>

                  {error && (
                    <Alert sx={{ mb: 2 }} severity="error">
                      {error}
                    </Alert>
                  )}

                  {/* <ThemeProvider theme={theme}> */}
                  <TextField
                    autoComplete="off"
                    label="Email"
                    InputProps={{
                      autoComplete: "new-password",
                      form: {
                        autoComplete: "off",
                      },
                    }}
                    variant="outlined"
                    type="email"
                    color="primary"
                    onChange={(e) => {
                      setLoginData({
                        ...loginData,
                        email: e.target.value,
                      });
                    }}
                    sx={{
                      mb: 3,
                      width: "280px",
                    }}
                  />

                  <TextField
                    label="Password"
                    variant="outlined"
                    type={loginData.showPassword ? "text" : "password"}
                    autoComplete="off"
                    color="primary"
                    InputProps={{
                      autoComplete: "new-password",
                      form: {
                        autoComplete: "off",
                      },
                      endAdornment: (
                        <InputAdornment position="end">
                          <IconButton
                            onClick={handlePasswordVisibility}
                            edge="end"
                          >
                            {loginData.showPassword ? (
                              <VisibilityOff />
                            ) : (
                              <Visibility />
                            )}
                          </IconButton>
                        </InputAdornment>
                      ),
                    }}
                    onChange={(e) => {
                      setLoginData({
                        ...loginData,
                        password: e.target.value,
                      });
                    }}
                    sx={{
                      mb: 2,
                      width: "280px",
                    }}
                  />

                  <Button
                    sx={{
                      marginBottom: "10px",
                      fontSize: "12px",
                    }}
                    onClick={() => {
                      navigate("forgetpassword");
                    }}
                  >
                    Forgot Password
                  </Button>

                  <LoadingButton
                    loading={loading}
                    variant="contained"
                    color="primary"
                    startIcon={<VpnKeyOutlinedIcon />}
                    type="submit"
                    sx={{
                      bgcolor: "#d61200",
                    }}
                  >
                    Login
                  </LoadingButton>

                  {/* </ThemeProvider> */}
                </Stack>
              </Box>
            </Grid>
          </Grid>
        )}
      </Box>
    </>
  );
};

export default LoginPage;
