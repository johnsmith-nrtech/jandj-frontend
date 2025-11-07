import { useState, useEffect } from "react";
import { Grid, Stack, Box, Button, TextField, Alert } from "@mui/material";
import { useNavigate } from "react-router-dom";

import { LoadingButton } from "@mui/lab";
import { useDispatch, useSelector } from "react-redux";
import JNJLogo from "../../assets/imgs/jnj-logo.png";
import LoginHeroImg from "../../assets/imgs/jng-auth-bg.jpg";
import { passwordrest } from "../../Redux/features/AuthSlice";
import toast from "react-hot-toast";

const PasswordReset = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { passwordrestloading, error } = useSelector((state) => state.auth);

  const [errorText, setErrorText] = useState("");

  const [loginData, setLoginData] = useState({
    password: null,
    password_confirmation: null,
  });

  useEffect(() => {
    const queryParams = new URLSearchParams(window.location.search);
    const emailParam = queryParams.get("email");
    const tokenParam = queryParams.get("token");

    setLoginData({
      ...loginData,
      email: emailParam,
      token: tokenParam,
    });
  }, []);

  const onLogin = async () => {
    try {
      if (loginData.password !== loginData.password_confirmation) {
        setErrorText("Passwords do not match");
        return;
      } else {
        setErrorText("");
        await dispatch(passwordrest(loginData));
        toast.success("Password successfully changed");
        navigate("/");
      }
    } catch (error) {
      console.error("Error changing password:", error);
      toast.error("Failed to change password. Please try again later.");
    }
  };

  return (
    <>
      <Grid container spacing={2}>
        <Grid item xs={12} md={6} lg={8}>
          <Box
            sx={{
              backgroundImage: `url(${LoginHeroImg})`,
              backgroundRepeat: "no-repeat",
              backgroundSize: "cover",
              height: "100vh",
            }}
          ></Box>
        </Grid>
        <Grid item xs={12} md={6} lg={4}>
          <Button
            className="auth-btn"
            sx={{
              marginLeft: "80%",
            }}
            onClick={() => {
              navigate("/");
            }}
          >
            Back
          </Button>
          <Stack alignItems="center" justifyContent="center" height="90vh">
            <Box maxWidth={"60%"} mb={4}>
              <img src={JNJLogo} alt="JnJ" />
            </Box>

            {error && (
              <Alert sx={{ mb: 2 }} severity="error">
                {error}
              </Alert>
            )}

            <TextField
              label="New Password"
              variant="outlined"
              type="password"
              color="primary"
              onChange={(e) => {
                setLoginData({
                  ...loginData,
                  password: e.target.value,
                });
                setErrorText("");
              }}
              sx={{
                mb: 3,
              }}
            />
            <TextField
              label="Retry Password"
              variant="outlined"
              type="password"
              color="primary"
              onChange={(e) => {
                setLoginData({
                  ...loginData,
                  password_confirmation: e.target.value,
                });
                setErrorText("");
              }}
              sx={{
                mb: 3,
              }}
            />

            {errorText && (
              <Alert sx={{ mb: 2 }} severity="error">
                {errorText}
              </Alert>
            )}
            <LoadingButton
              loading={passwordrestloading}
              variant="contained"
              color="primary"
              // startIcon={<VpnKeyOutlinedIcon />}
              onClick={() => onLogin()}
              sx={{
                bgcolor: "#d61200",
              }}
            >
              Send
            </LoadingButton>
          </Stack>
        </Grid>
      </Grid>
    </>
  );
};

export default PasswordReset;
