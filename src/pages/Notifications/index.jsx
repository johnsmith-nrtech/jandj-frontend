import { useEffect, useState } from "react";
import { Box, Button, Stack, Drawer, Typography } from "@mui/material";
import { Link } from "react-router-dom";
import ViewNotification from "../../components/ViewNotification.jsx";
import { getAllNotifications } from "../../Redux/features/NotificationSlice.js";
import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";
import { ToastNotification } from "./ToastNotification.jsx";
import Loader from "../../components/Loader.jsx";
import { useDispatch, useSelector } from "react-redux";
dayjs.extend(relativeTime);

const Notifications = () => {
  const dispatch = useDispatch();

  const { notificationData, loading } = useSelector(
    (state) => state.notification
  );

  const [toggleDrawer, setToggleDrawer] = useState(false);

  // const handleViewNotification = () => {
  //   setToggleDrawer(true);
  // };

  useEffect(() => {
    dispatch(getAllNotifications());
  }, []);

  return loading ? (
    <Box
      sx={{
        position: "absolute",
        top: "50%",
        left: "56%",
        zIndex: "3",
      }}
    >
      <Loader />
    </Box>
  ) : (
    <>
      <ToastNotification />
      <Stack
        sx={{
          width: "100%",
          height: "100%",
          paddingBottom: "50px",
          backgroundColor: "#E9EEF6",
        }}
        justifyContent={"start"}
      >
        <Stack
          padding={4}
          sx={{ marginBottom: "20px" }}
          direction={"row"}
          justifyContent={"space-between"}
        >
          <Box>
            <Typography variant="h4">Notifications</Typography>
          </Box>
          <Stack direction={"row"} gap={2}>
            {/* <Button
              sx={{
                textTransform: "unset",
                color: "#4740D4",
                backgroundColor: "transparent",
                border: 0,
                borderRadius: "8px",
                padding: "8px 16px",
              }}
            >
              Refresh
            </Button> */}
            <Button
              component={Link}
              sx={{
                textTransform: "unset",
                color: "#4740D4",
                backgroundColor: "#FFFFFF",
                border: "1px solid #BFC6D4",
                borderRadius: "8px",
                padding: "8px 16px",
              }}
              to={"account"}
            >
              Settings
            </Button>
          </Stack>
        </Stack>
        <Stack gap={1} paddingX={4}>
          {notificationData?.map((notification, index) => (
            <Stack
              key={index}
              direction={"row"}
              justifyContent={"space-between"}
              alignItems={"center"}
              padding={1.5}
              bgcolor={"white"}
              // onClick={() => handleViewNotification(2)}
              sx={{
                fontSize: "0.875rem",
                borderRadius: "0.75rem",
                cursor: "pointer",
              }}
            >
              <Box>
                <b>{notification.data.title}</b>
              </Box>
              <Box>
                <Typography variant="body2">
                  {dayjs(notification.updated_at).format("hh:mm A")}
                </Typography>
                <Typography variant="body2">
                  {dayjs(notification.updated_at).format("D MMM YYYY")}
                </Typography>
                {/* Due {dayjs(notification.updated_at).add(7, "days").fromNow()} -{" "} */}
              </Box>
            </Stack>
          ))}
        </Stack>

        <Drawer
          anchor={"right"}
          open={toggleDrawer}
          onClose={() => setToggleDrawer(false)}
        >
          <ViewNotification
            setToggleDrawer={setToggleDrawer}
            notficationName={""}
          />
        </Drawer>
      </Stack>
    </>
  );
};

export default Notifications;
