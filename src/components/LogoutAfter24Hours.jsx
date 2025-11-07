import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Box, Typography, Stack } from "@mui/material";
import { logout, resetState } from "../Redux/features/AuthSlice";
import { useDispatch } from "react-redux";

const LogoutAfter24Hours = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [showLogoutMessage, setShowLogoutMessage] = useState(false);

  useEffect(() => {
    // Get the login timestamp from localStorage
    const loginTimestamp = localStorage.getItem("loginTimestamp");

    if (loginTimestamp) {
      const currentTime = Date.now();
      const twentyFourHours = 24 * 60 * 60 * 1000;
      //   const twoMinutesInMilliseconds = 2 * 60 * 1000;

      // Check if 24 hours have passed since login
      if (currentTime - Number(loginTimestamp) >= twentyFourHours) {
        setShowLogoutMessage(true);

        // Delay for a few seconds to display the message before logging out
        setTimeout(() => {
          logoutUser();
        }, 3000);
      }
    }
  }, [navigate]);

  const logoutUser = async () => {
    await dispatch(logout()).unwrap();
    // await dispatch(resetState()).unwrap();
    setShowLogoutMessage(false);

    // Clear any authentication tokens or user data
    localStorage.removeItem("loginTimestamp");
    localStorage.removeItem("token");

    window.location.reload(true);
    window.location.href = "/";
  };

  return (
    <>
      {showLogoutMessage && (
        <Box
          sx={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            backgroundColor: "rgba(0, 0, 0, 0.5)",
            zIndex: 9999, // Ensure it's on top of other elements
          }}
        >
          <Stack
            direction="column"
            justifyContent="center"
            alignItems="center"
            spacing={2}
            sx={{
              backgroundColor: "white",
              padding: "20px",
              borderRadius: "10px",
            }}
          >
            <Typography variant="h6" sx={{ fontWeight: "bold" }}>
              Logging out...
            </Typography>
            <Typography variant="body1">
              Please wait, you will be redirected shortly.
            </Typography>
          </Stack>
        </Box>
      )}
    </>
  );
};

export default LogoutAfter24Hours;
