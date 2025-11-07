import { useEffect, useState } from "react";
import {
  Box,
  Button,
  Typography,
  Stack,
  Avatar,
  Tab,
  Tooltip,
  Switch,
  FormControlLabel,
  Checkbox,
} from "@mui/material";
import { LoadingButton } from "@mui/lab";
import TabContext from "@mui/lab/TabContext";
import TabList from "@mui/lab/TabList";
import TabPanel from "@mui/lab/TabPanel";
import { Link } from "react-router-dom";
import KeyboardBackspaceIcon from "@mui/icons-material/KeyboardBackspace";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import { styled } from "@mui/material/styles";
import Loader from "../../components/Loader";
import { useDispatch, useSelector } from "react-redux";
import {
  getNotificationsSetting,
  updateNotificationsSetting,
  setNotificationSetting,
} from "../../Redux/features/NotificationSlice";

const AntSwitch = styled(Switch)(({ theme }) => ({
  width: 44,
  height: 24,
  padding: 0,
  display: "flex",
  "&:active": {
    "& .MuiSwitch-thumb": {
      width: 24,
    },
    "& .MuiSwitch-switchBase.Mui-checked": {
      transform: "translateX(9px)",
    },
  },
  "& .MuiSwitch-switchBase": {
    padding: 4,
    "&.Mui-checked": {
      transform: "translateX(20px)",
      color: "#fff",
      "& + .MuiSwitch-track": {
        opacity: 1,
        backgroundColor: "rgb(103, 93, 244)",
      },
    },
  },
  "& .MuiSwitch-thumb": {
    boxShadow: "0 2px 4px 0 rgb(0 35 11 / 20%)",
    width: 16,
    height: 16,
    borderRadius: 50,
    transition: theme.transitions.create(["width"], {
      duration: 200,
    }),
  },
  "& .MuiSwitch-track": {
    borderRadius: 50,
    opacity: 1,
    backgroundColor:
      theme.palette.mode === "dark"
        ? "rgba(255,255,255,.35)"
        : "rgba(0,0,0,.25)",
    boxSizing: "border-box",
  },
}));

const NotificationSetting = () => {
  const dispatch = useDispatch();
  const { currentUserInfo } = useSelector((state) => state.user);
  const { notificationSettingData, loading, updateLoading } = useSelector(
    (state) => state.notification
  );
  const [isEdit, setIsEdit] = useState(false);
  const [value, setValue] = useState("1");
  const [pushStatus, setPushStatus] = useState(false);
  const [mailStatus, setMailStatus] = useState(false);
  const [smsStatus, setSmsStatus] = useState(false);

  useEffect(() => {
    dispatch(getNotificationsSetting());
  }, []);

  const handleSubmit = async () => {
    const changes = notificationSettingData?.map((notiSet) => {
      const { push_show, mail_show, sms_show } = notiSet;
      return {
        id: notiSet.id,
        event_name: notiSet.event_name,
        push_status: pushStatus ? 1 : 0,
        push_show: push_show !== 0 ? 1 : 0,
        mail_status: mailStatus ? 1 : 0,
        mail_show: mail_show !== 0 ? 1 : 0,
        sms_status: smsStatus ? 1 : 0,
        sms_show: sms_show !== 0 ? 1 : 0,
      };
    });

    try {
      console.log("Changes made:", changes, notificationSettingData[0].user_id);
      const response = await dispatch(
        updateNotificationsSetting(changes)
      ).unwrap();
      if (response) {
        console.log("Notifications updated successfully!");

        window.location.reload();
      } else {
        console.error("Failed to update notifications");
      }
    } catch (error) {
      console.error("Error:", error);
    }
  };

  function stringAvatar(name) {
    return {
      sx: {
        color: "rgb(84, 95, 112)",
        fontWeight: "600",
        bgcolor: "rgb(247, 233, 255)",
        width: "6rem",
        height: "6rem",
      },
      children: `${name?.split(" ")[0]?.[0]}${
        name?.split(" ")[1] ? name.split(" ")[1]?.[0] : ""
      }`,
    };
  }

  return (
    <>
      <Stack
        className="container"
        sx={{ width: "100%", marginBottom: "88px" }}
        justifyContent={"start"}
      >
        <Stack
          direction={"row"}
          justifyContent={"start"}
          padding={4}
          style={{ marginBottom: "20px" }}
          gap={1}
        >
          <Button
            component={Link}
            sx={{ textTransform: "none", color: "#545f70" }}
            to={"/notifications"}
            startIcon={<KeyboardBackspaceIcon />}
          >
            Back
          </Button>
        </Stack>
        {loading ? (
          <Loader />
        ) : (
          <>
            <Box paddingX={4}>
              <Stack
                direction={"row"}
                alignItems={"center"}
                justifyContent={"start"}
                style={{ marginBottom: "20px" }}
                gap={3}
              >
                <Box position={"relative"}>
                  <Avatar
                    {...stringAvatar(
                      currentUserInfo.name !== ""
                        ? currentUserInfo.name
                        : currentUserInfo.first_name +
                            " " +
                            currentUserInfo.last_name
                    )}
                  />
                  {/* <Button
                    position={"absolute"}
                    sx={{
                      bgcolor: "white",
                      borderRadius: 50,
                      textTransform: "none",
                      color: "#545f70",
                      position: "absolute",
                      minWidth: "auto",
                      boxShadow: 2,
                      padding: "0.5rem",
                      bottom: "0",
                      "& .MuiButton-startIcon": {
                        margin: 0,
                      },
                    }}
                    startIcon={<EditOutlinedIcon />}
                  /> */}
                </Box>
                <Box>
                  <Typography variant="h5">
                    {currentUserInfo.name !== ""
                      ? currentUserInfo.name
                      : currentUserInfo.first_name +
                        " " +
                        currentUserInfo.last_name}
                  </Typography>
                  <Typography>{currentUserInfo.email}</Typography>
                </Box>
              </Stack>
            </Box>
            <Box paddingX={4} sx={{ width: "100%", typography: "body1" }}>
              <TabContext value={value}>
                <Box
                  sx={{
                    borderBottom: 1,
                    borderColor: "divider",
                    marginBottom: 2,
                  }}
                >
                  <TabList
                    onChange={(e, newValue) => setValue(newValue)}
                    aria-label="lab API tabs example"
                  >
                    <Tab label="Notifications" value="1" />
                  </TabList>
                </Box>
                <TabPanel
                  sx={{
                    border: 1,
                    borderRadius: 2,
                    borderColor: "rgb(219, 224, 235)",
                    padding: 2,
                    bgcolor: "white",
                  }}
                  value="1"
                >
                  <Stack
                    direction={"row"}
                    alignItems={"center"}
                    justifyContent={"space-between"}
                    gap={1}
                  >
                    <Typography variant="h5">Notifications settings</Typography>
                    <Button
                      variant="outlined"
                      sx={{ textTransform: "none" }}
                      startIcon={<EditOutlinedIcon />}
                      onClick={() => setIsEdit(!isEdit)}
                    >
                      Edit
                    </Button>
                  </Stack>
                  <Box pt={3}>
                    {isEdit && (
                      <Box py={3} px={2} mx={-2} bgcolor={"rgb(233, 238, 246)"}>
                        <Typography variant="h6">
                          Enable notifications via
                        </Typography>
                        <Typography fontSize={"0.875rem"}>
                          Type of notifications that you can receive
                        </Typography>
                        <Stack direction={"row"} gap={2}>
                          <Stack alignItems={"center"} gap={1}>
                            <Typography>Push</Typography>
                            <AntSwitch
                              onChange={(e) => setPushStatus(e.target.checked)}
                              inputProps={{ "aria-label": "ant design" }}
                              // checked={notificationSetting[0].pushStatus !== 0}
                              defaultChecked={
                                notificationSettingData[0].push_status !== 0
                              }
                            />
                          </Stack>
                          <Stack alignItems={"center"} gap={1}>
                            <Typography>Email</Typography>
                            <AntSwitch
                              onChange={(e) => setMailStatus(e.target.checked)}
                              inputProps={{ "aria-label": "ant design" }}
                              // checked={notificationSetting[0].mailStatus !== 0}
                              defaultChecked={
                                notificationSettingData[0].mail_status !== 0
                              }
                            />
                          </Stack>
                          <Stack alignItems={"center"} gap={1}>
                            <Typography>SMS</Typography>
                            <AntSwitch
                              onChange={(e) => setSmsStatus(e.target.checked)}
                              inputProps={{ "aria-label": "ant design" }}
                              // checked={notificationSetting[0].smsStatus !== 0}
                              defaultChecked={
                                notificationSettingData[0].sms_status !== 0
                              }
                            />
                          </Stack>
                        </Stack>
                      </Box>
                    )}
                    <Stack gap={2} py={3}>
                      {notificationSettingData?.map((notiSet, index) => (
                        <Box key={index}>
                          <Typography
                            display={"flex"}
                            alignItems={"baseline"}
                            fontSize={"0.875rem"}
                          >
                            {notiSet.event_name}
                            <Tooltip
                              title="Receive a notification when an action is assigned to you."
                              placement="right"
                              arrow
                            >
                              <InfoOutlinedIcon
                                sx={{ width: 16, height: 16, ml: 0.5 }}
                              />
                            </Tooltip>
                          </Typography>
                          {isEdit ? (
                            <>
                              <FormControlLabel
                                control={
                                  <Checkbox
                                    size="small"
                                    sx={{ color: "rgb(233, 238, 246)" }}
                                    disabled={
                                      !pushStatus ||
                                      (notiSet.push_status === 0 &&
                                        notiSet.push_status !== 0)
                                    }
                                  />
                                }
                                name="Push"
                                label="Push"
                                checked={notiSet.push_show !== 0}
                                // disabled={!pushStatus && notiSet.push_status !== 0}
                                onChange={(e) => {
                                  const updateData =
                                    notificationSettingData?.map((item, i) =>
                                      i === index
                                        ? {
                                            ...item,
                                            push_show: e.target.checked ? 1 : 0,
                                          }
                                        : item
                                    );
                                  dispatch(setNotificationSetting(updateData));
                                }}
                              />
                              <FormControlLabel
                                control={
                                  <Checkbox
                                    size="small"
                                    sx={{ color: "rgb(233, 238, 246)" }}
                                    disabled={
                                      !mailStatus ||
                                      (notiSet.mail_status === 0 &&
                                        notiSet.mail_status !== 0)
                                    }
                                  />
                                }
                                name="Email"
                                label="Email"
                                checked={notiSet.mail_show !== 0}
                                // disabled={!mailStatus && notiSet.mail_status !== 0}
                                onChange={(e) => {
                                  const updateData =
                                    notificationSettingData?.map((item, i) =>
                                      i === index
                                        ? {
                                            ...item,
                                            mail_show: e.target.checked ? 1 : 0,
                                          }
                                        : item
                                    );
                                  dispatch(setNotificationSetting(updateData));
                                }}
                              />
                              <FormControlLabel
                                control={
                                  <Checkbox
                                    size="small"
                                    sx={{ color: "rgb(233, 238, 246)" }}
                                    disabled={
                                      !smsStatus ||
                                      (notiSet.sms_status === 0 &&
                                        notiSet.sms_status !== 0)
                                    }
                                  />
                                }
                                name="SMS"
                                label="SMS"
                                checked={notiSet.sms_show !== 0}
                                // disabled={!smsStatus && notiSet.sms_status !== 0}
                                onChange={(e) => {
                                  const updateData =
                                    notificationSettingData?.map((item, i) =>
                                      i === index
                                        ? {
                                            ...item,
                                            sms_show: e.target.checked ? 1 : 0,
                                          }
                                        : item
                                    );
                                  dispatch(setNotificationSetting(updateData));
                                }}
                              />
                            </>
                          ) : (
                            <Typography fontSize={"0.75rem"}>
                              {notiSet.push_status === 0
                                ? ""
                                : notiSet.push_show !== 0
                                ? "Push"
                                : ""}{" "}
                              {notiSet.mail_status === 0
                                ? ""
                                : notiSet.mail_show !== 0
                                ? "Email"
                                : ""}{" "}
                              {notiSet.sms_status === 0
                                ? ""
                                : notiSet.sms_show !== 0
                                ? "SMS"
                                : ""}
                            </Typography>
                          )}
                        </Box>
                      ))}
                    </Stack>
                    {isEdit && (
                      <>
                        <Box sx={{ display: "flex", gap: "16px" }}>
                          <LoadingButton
                            loading={updateLoading}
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
                            onClick={handleSubmit}
                          >
                            Save changes
                          </LoadingButton>
                          <Button
                            sx={{
                              padding: "8px 16px",
                              color: "#675DF4",
                              textTransform: "unset",
                              borderRadius: "8px",
                            }}
                            onClick={() => setIsEdit(!isEdit)}
                          >
                            Cancel
                          </Button>
                        </Box>
                      </>
                    )}
                  </Box>
                </TabPanel>
              </TabContext>
            </Box>
          </>
        )}
      </Stack>
    </>
  );
};

export default NotificationSetting;
