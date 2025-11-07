import { useEffect, useState } from "react";
import { onMessageListener, requestForToken } from "../../config/firebase";
import toast, { Toaster } from "react-hot-toast";
import { UserSaveToken } from "../../requests/services/users";
import { Box } from "@mui/material";

export const ToastNotification = () => {
  const [notification, setNotification] = useState({ title: "", body: "" });
  const [currentToken, setCurrentToken] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      const fetchData = async () => {
        try {
          const token = await requestForToken();
          if (token) {
            setCurrentToken(token);
          }

          const payload = await onMessageListener();
          if (payload && payload.notification) {
            setNotification({
              title: payload.notification.title || "",
              body: payload.notification.body || "",
            });
          }
        } catch (err) {
          console.log("Failed", err);
        }
      };
      fetchData();
    }
  }, []);

  useEffect(() => {
    if (currentToken) {
      const token = { token: currentToken };
      const response = UserSaveToken(token);
      if (response) {
        // console.log("Tokens save to user successfully!");
      } else {
        // console.error("Failed to save token to user notifications");
      }
    }
  }, [currentToken]);

  useEffect(() => {
    if (notification?.title) {
      notify();
    }
  }, [notification]);

  const notify = () => toast(<ToastDisplay />);

  function ToastDisplay() {
    return (
      <Box>
        <p>
          <b>{notification?.title}</b>
        </p>
        <p>{notification?.body}</p>
      </Box>
    );
  }

  return <Toaster position="top-right" reverseOrder={false} />;
};
