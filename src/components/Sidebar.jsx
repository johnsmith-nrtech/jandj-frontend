import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  Box,
  Stack,
  List,
  ListItemButton,
  ListItemIcon,
  Collapse,
  Typography,
  useTheme,
  Divider,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
} from "@mui/material";
import {
  Domain,
  Person,
  ExpandLess,
  ExpandMore,
  Logout,
  Help,
  Feedback,
  Accessibility,
  VideoFile,
} from "@mui/icons-material";
import SetMealOutlinedIcon from "@mui/icons-material/SetMealOutlined";
import HomeOutlinedIcon from "@mui/icons-material/HomeOutlined";
import NotificationsNoneOutlinedIcon from "@mui/icons-material/NotificationsNoneOutlined";
import PollOutlinedIcon from "@mui/icons-material/PollOutlined";
import LibraryAddCheckOutlinedIcon from "@mui/icons-material/LibraryAddCheckOutlined";
import SignpostOutlinedIcon from "@mui/icons-material/SignpostOutlined";
import TableChartOutlinedIcon from "@mui/icons-material/TableChartOutlined";
import AssignmentOutlinedIcon from "@mui/icons-material/AssignmentOutlined";
import DateRangeOutlinedIcon from "@mui/icons-material/DateRangeOutlined";
import ReceiptLongOutlinedIcon from "@mui/icons-material/ReceiptLongOutlined";
import LockOpenOutlinedIcon from "@mui/icons-material/LockOpenOutlined";
import ManageAccountsOutlinedIcon from "@mui/icons-material/ManageAccountsOutlined";
import PermDataSettingIcon from "@mui/icons-material/PermDataSetting";
import { LoadingButton } from "@mui/lab";
import { useDispatch, useSelector } from "react-redux";
import { setSidebarData } from "../Redux/features/SidebarSlice";
import { logout, resetState } from "../Redux/features/AuthSlice";
import Loader from "./Loader";
import QuizIcon from "@mui/icons-material/Quiz";
import ChecklistIcon from "@mui/icons-material/Checklist";

const IconComponent = ({ iconName }) => {
  switch (iconName) {
    case "Dashboard":
      return <HomeOutlinedIcon />;
    case "Notification":
      return <NotificationsNoneOutlinedIcon />;
    case "APQP":
      return <PollOutlinedIcon />;
    case "Templates":
      return <TableChartOutlinedIcon />;
    case "Inspections":
      return <AssignmentOutlinedIcon />;
    case "Schedules":
      return <DateRangeOutlinedIcon />;
    case "Actions":
      return <SignpostOutlinedIcon />;
    case "Assets":
      return <LibraryAddCheckOutlinedIcon />;
    case "Users":
      return <Person />;
    case "Sites":
      return <Domain />;
    case "Permissions":
      return <LockOpenOutlinedIcon />;
    case "Audit log":
      return <ReceiptLongOutlinedIcon />;
    case "Roles":
      return <ManageAccountsOutlinedIcon />;
    case "Five Whys":
      return <QuizIcon />;
    case "Templates 5why":
      return <TableChartOutlinedIcon />;
    case "Inspections 5why":
      return <AssignmentOutlinedIcon />;
    case "Schedules 5why":
      return <DateRangeOutlinedIcon />;
    case "Actions 5why":
      return <SignpostOutlinedIcon />;
    case "Fish Bone":
      return <SetMealOutlinedIcon />;
    case "Templates Fish Bone":
      return <TableChartOutlinedIcon />;
    case "Inspections Fish Bone":
      return <AssignmentOutlinedIcon />;
    case "Schedules Fish Bone":
      return <DateRangeOutlinedIcon />;
    case "Actions Fish Bone":
      return <SignpostOutlinedIcon />;
    case "FMEA":
      return <ChecklistIcon />;
    case "Process FMEA":
      return <TableChartOutlinedIcon />;
    case "Design FMEA":
      return <TableChartOutlinedIcon />;
    case "Configuration":
      return <PermDataSettingIcon />;
    case "Help":
      return <Help />;
    case "Feedback":
      return <Feedback />;
    case "User Manual":
      return <Accessibility />;
    case "Video Tutorial":
      return <VideoFile />;
    default:
      return null;
  }
};

const Sidebar = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { sidebarDataApi, loading } = useSelector((state) => state.sidebar);
  const { logoutLoading } = useSelector((state) => state.auth);
  const theme = useTheme();
  const [logoutDialogOpen, setLogoutDialogOpen] = useState(false);
  const [activeParents, setActiveParents] = useState([]);
  // const [activeSubParents, setActiveSubParents] = useState([]);

  const handleClick = (index) => {
    const newData = JSON.parse(JSON.stringify(sidebarDataApi));
    newData[index].open = !newData[index].open;
    dispatch(setSidebarData(newData));

    const newActiveParents = [...activeParents];
    if (newActiveParents.includes(index)) {
      // If already active, deactivate
      const indexToRemove = newActiveParents.indexOf(index);
      newActiveParents.splice(indexToRemove, 1);
    } else {
      newActiveParents.push(index);
    }
    setActiveParents(newActiveParents);
  };

  // const handleSubClick = (parentIndex, subIndex) => {
  //   const newData = JSON.parse(JSON.stringify(sidebarDataApi));
  //   newData[parentIndex].child[subIndex].open =
  //     !newData[parentIndex].child[subIndex].open;
  //   dispatch(setSidebarData(newData));

  //   const newActiveSubParents = [...activeSubParents];
  //   if (newActiveSubParents.includes(subIndex)) {
  //     // If already active, deactivate
  //     const indexToRemove = newActiveSubParents.indexOf(subIndex);
  //     newActiveSubParents.splice(indexToRemove, 1);
  //   } else {
  //     newActiveSubParents.push(subIndex);
  //   }
  //   setActiveSubParents(newActiveSubParents);
  // };

  const handleItemClick = (link) => {
    navigate(link);
  };

  const handleLogout = async () => {
    try {
      await dispatch(logout()).unwrap();
      await dispatch(resetState());
      setLogoutDialogOpen(false);
      navigate("/");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <Stack
      sx={{
        height: "70%",
        bgcolor: "white",
        inset: "4rem 0px 0px",
        [theme.breakpoints.up("xs")]: {
          position: "absolute",
          paddingTop: "0.5rem",
          borderTop: "1px solid rgb(191, 198, 212)",
        },
        [theme.breakpoints.up("sm")]: {
          position: "relative",
          borderTop: "0px",
          transform: "none",
          top: "0px",
          flex: "1 1 0%;",
          paddingTop: "0px",
        },
      }}
    >
      {loading ? (
        <Loader />
      ) : (
        <Stack pb={2} overflow={"auto"}>
          {sidebarDataApi?.map((item, index) => (
            <React.Fragment key={index}>
              <Box
                sx={{
                  p: { xs: 0.2, lg: 1 },
                }}
              >
                {item.child &&
                Array.isArray(item.child) &&
                item.child.length > 0 ? (
                  <>
                    <ListItemButton
                      onClick={() => handleClick(index)}
                      sx={{
                        display: "flex",
                        justifyContent: "space-between",
                        paddingLeft: { xs: 1, lg: 2 },
                        color: "grey",
                      }}
                    >
                      <Stack direction={"row"}>
                        <ListItemIcon
                          sx={{
                            minWidth: 36,
                          }}
                        >
                          <IconComponent iconName={item.name} />
                        </ListItemIcon>
                        <Typography
                          variant="body1"
                          sx={{
                            fontSize: "15px",
                            color: activeParents.includes(index)
                              ? "#0963E9"
                              : "gray",
                          }}
                        >
                          {item.is_new === 1 ? (
                            <>
                              {item.name}
                              <Box
                                component={"span"}
                                sx={{
                                  color: "red",
                                  fontWeight: "bold",
                                  fontSize: "11px",
                                  marginLeft: "8px",
                                  border: "1px solid red",
                                  borderRadius: "50px",
                                  padding: "1px 4px",
                                }}
                              >
                                New
                              </Box>
                            </>
                          ) : (
                            item.name
                          )}
                        </Typography>
                      </Stack>
                      {item.child &&
                        item.child.length > 0 &&
                        (item.open ? <ExpandLess /> : <ExpandMore />)}
                    </ListItemButton>
                    <Collapse
                      in={item.open}
                      timeout="auto"
                      unmountOnExit
                      sx={{ paddingLeft: { xs: 1, lg: 2 } }}
                    >
                      <List component="div" disablePadding>
                        {item?.child?.map((subItem, subIndex) => (
                          <NavLink
                            key={subIndex}
                            className="sidebar-link"
                            to={subItem.url}
                            onClick={() => {
                              handleItemClick(subItem.url);
                              setActiveParents([subIndex]);
                            }}
                          >
                            <ListItemButton sx={{ pl: { xs: 1, lg: 2 } }}>
                              <ListItemIcon
                                sx={{
                                  minWidth: 36,
                                }}
                              >
                                <IconComponent iconName={subItem.name} />
                              </ListItemIcon>
                              <Stack direction={"row"} alignItems={"center"}>
                                <Typography
                                  variant="body1"
                                  sx={{ fontSize: "15px" }}
                                >
                                  {subItem.name}
                                </Typography>
                              </Stack>
                            </ListItemButton>
                          </NavLink>
                        ))}
                      </List>
                    </Collapse>
                  </>
                ) : (
                  <NavLink
                    className="sidebar-link"
                    to={item.url}
                    onClick={() => {
                      handleItemClick(item.url);
                      setActiveParents([index]);
                    }}
                  >
                    <ListItemButton sx={{ pl: { xs: 1, lg: 2 } }}>
                      <ListItemIcon
                        sx={{
                          minWidth: 36,
                        }}
                      >
                        <IconComponent iconName={item.name} />
                      </ListItemIcon>
                      <Typography variant="body1" sx={{ fontSize: "15px" }}>
                        {item.is_new === 1 ? (
                          <>
                            {item.name}{" "}
                            <Box
                              component={"span"}
                              sx={{
                                color: "red",
                                fontWeight: "bold",
                                fontSize: "11px",
                                marginLeft: "8px",
                                border: "1px solid red",
                                borderRadius: "50px",
                                padding: "1px 4px",
                              }}
                            >
                              New
                            </Box>
                          </>
                        ) : (
                          item.name
                        )}
                      </Typography>
                    </ListItemButton>
                  </NavLink>
                )}
              </Box>

              {index < sidebarDataApi?.length - 1 && <Divider />}
            </React.Fragment>
          ))}
        </Stack>
      )}

      <Box mb={2} textAlign={"center"}>
        {sidebarDataApi?.length > 0 && (
          <Box textAlign={"center"} mt={1}>
            <LoadingButton
              sx={{
                marginTop: "5px",
              }}
              variant="contained"
              color="primary"
              startIcon={<Logout />}
              onClick={() => setLogoutDialogOpen(true)}
            >
              Logout
            </LoadingButton>
          </Box>
        )}
        <Box mt={3}>
          <Typography>Version 1.3.1</Typography>
        </Box>
      </Box>

      <Dialog
        open={logoutDialogOpen}
        onClose={() => setLogoutDialogOpen(false)}
        fullWidth
        maxWidth="xs"
      >
        <DialogTitle>Logout Confirmation</DialogTitle>
        <DialogContent>
          <Typography>Are you sure you want to logout?</Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setLogoutDialogOpen(false)} color="primary">
            No
          </Button>
          <LoadingButton
            loading={logoutLoading}
            variant="contained"
            color="primary"
            onClick={handleLogout}
          >
            Yes
          </LoadingButton>
        </DialogActions>
      </Dialog>
    </Stack>
  );
};
export default Sidebar;
