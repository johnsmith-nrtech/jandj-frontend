import { useState } from "react";
import { Grid, Stack, Box, Button, TextField, Alert } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { LoadingButton } from "@mui/lab";
import { useDispatch, useSelector } from "react-redux";
import { passwordforgot } from "../../Redux/features/AuthSlice";
import JNJLogo from "../../assets/imgs/jnj-logo.png";
import LoginHeroImg from "../../assets/imgs/jng-auth-bg.jpg";
import toast from "react-hot-toast";

const ForgotPassword = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { passwordforgotloading } = useSelector((state) => state.auth);

  const [showSuccessMessage, setShowSuccessMessage] = useState(false);
  const [countdown, setCountdown] = useState(60);
  const [loginData, setLoginData] = useState({
    email: "",
  });

  const onLogin = async () => {
    if (!loginData.email) {
      toast.error("Email is required");
      return;
    }
    try {
      await dispatch(passwordforgot(loginData)).unwrap();

      toast.success("We have emailed your password reset link!");
      setShowSuccessMessage(true);
      startCountdown();
    } catch (error) {
      toast.error("not ok");
    }
  };

  const startCountdown = () => {
    let timer = setInterval(() => {
      setCountdown((prevCountdown) => prevCountdown - 1);
    }, 1000);

    setTimeout(() => {
      clearInterval(timer);
      setShowSuccessMessage(false);
      setCountdown(60);
    }, 60000);
  };

  return (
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
          variant="outlined"
          sx={{
            marginTop: 3,
          }}
          onClick={() => navigate("/")}
        >
          Back
        </Button>
        <Stack alignItems="center" justifyContent="center" height="90vh">
          <Box maxWidth={"60%"} mb={4}>
            <img src={JNJLogo} alt="JnJ" />
          </Box>

          {/* {error && (
                  <Alert sx={{ mb: 2 }} severity="error">
                    {error}
                  </Alert>
                )} */}

          {/* <ThemeProvider theme={theme}> */}
          <TextField
            label="Email"
            variant="outlined"
            type="email"
            color="primary"
            onChange={(e) => {
              setLoginData({
                ...loginData,
                email: e.target.value,
              });
            }}
            disabled={showSuccessMessage}
            sx={{
              mb: 3,
            }}
          />

          <LoadingButton
            loading={passwordforgotloading}
            variant="contained"
            color="primary"
            // startIcon={<VpnKeyOutlinedIcon />}
            disabled={showSuccessMessage}
            onClick={() => onLogin()}
            sx={{
              bgcolor: "#d61200",
            }}
          >
            Send
          </LoadingButton>
          {showSuccessMessage && (
            <Alert sx={{ mt: 2 }} severity="success">
              We have emailed your password reset link! <br /> Try again in{" "}
              {countdown} seconds.
            </Alert>
          )}
        </Stack>
      </Grid>
    </Grid>
  );
};

export default ForgotPassword;
