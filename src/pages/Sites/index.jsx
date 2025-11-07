import { useState, useEffect } from "react";
import {
  Button,
  TextField,
  Typography,
  Box,
  Stack,
  Select,
  MenuItem,
  Checkbox,
  OutlinedInput,
  Drawer,
  ListItemText,
} from "@mui/material";
import { LoadingButton } from "@mui/lab";
import SiteTable from "../../components/SiteTable";
import { SiteStoreUser } from "../../requests/services/sites";
import SiteLabels from "./SiteLabels";
import ErrorIcon from "@mui/icons-material/Error";
import { UserList } from "../../requests/services/users";
import Loader from "../../components/Loader";
import DoneIcon from "@mui/icons-material/Done";
import CloseIcon from "@mui/icons-material/Close";
import { useDispatch, useSelector } from "react-redux";
import {
  getSiteLabel,
  getSiteUser,
  siteStore,
} from "../../Redux/features/SiteSlice";

const ITEM_HEIGHT = 48;
const ITEM_PADDING_TOP = 8;
const MenuProps = {
  PaperProps: {
    style: {
      maxHeight: ITEM_HEIGHT * 4.5 + ITEM_PADDING_TOP,
      width: 250,
    },
  },
};

const SiteList = () => {
  const dispatch = useDispatch();
  const { siteUserLoader, siteStoreLoader } = useSelector(
    (state) => state.sites
  );

  // const [siteList, setSiteList] = useState([]);
  const [inputValue, setInputValue] = useState("");
  const [showInputField, setShowInputField] = useState(false);
  const [showInputAbove, setShowInputAbove] = useState(false);
  const [showInputBelow, setShowInputBelow] = useState(false);
  const [renameField, setRenameField] = useState(false);
  const [openDialog, setOpenDialog] = useState(false);
  const [pos, setPos] = useState("above");
  const [pid, setPid] = useState(null);
  const [cid, setCid] = useState(null);
  const [userList, setUserList] = useState([]);
  const [userDrawerOpen, setUserDrawerOpen] = useState(false);
  const [selectedSiteId, setSelectedSiteId] = useState(null);
  const [personName, setPersonName] = useState([]);

  const fetchData = () => {
    dispatch(getSiteLabel());
    dispatch(getSiteUser());
  };

  useEffect(() => {
    fetchData();
    UserList()
      .then((response) => {
        setUserList(response.data.data);
      })
      .catch((error) => {
        console.error("Error fetching user list:", error);
      });
  }, []);

  const handleChange = (event) => {
    const {
      target: { value },
    } = event;
    if (userList.id === value) {
      setPersonName(value.first_name + " " + value.last_name);
    }
    setPersonName(typeof value === "string" ? value.split(",") : value);
  };

  const triggerSiteUpdate = () => {
    setRenameField(!renameField);
  };

  const handleAddSiteClick = () => {
    setShowInputField(!showInputField);
    setInputValue("");
  };

  const handleAddSiteAbove = (id) => {
    setPos("above");
    setCid(id);
    setShowInputAbove(!showInputAbove);
    setInputValue("");
  };

  const handleAddSiteBelow = (id) => {
    setPos("below");
    setPid(id);
    setShowInputBelow(!showInputBelow);
    setInputValue("");
  };

  const handleSaveSiteUser = async (userData, siteId) => {
    const siteUsersData = { site_users: userData };
    try {
      const response = await SiteStoreUser(siteUsersData, siteId);
      if (response) {
        console.log("Okay");
        handleCloseUserDrawer();
        window.location.reload();
      }
    } catch (error) {
      console.error("Error saving user data:", error);
    }
  };

  const handleAddUser = (id) => {
    setSelectedSiteId(id);
    setUserDrawerOpen(true);
  };

  const handleCloseUserDrawer = () => {
    setSelectedSiteId(null);
    setUserDrawerOpen(false);
  };

  const handleAddSiteSubmit = async () => {
    const siteData = {
      name: inputValue,
      ...(pos === "above" ? { child_id: cid } : { parent_id: pid }),
    };

    try {
      const response = await dispatch(siteStore(siteData));
      if (response) {
        dispatch(getSiteUser());
        setShowInputField(false);
        setShowInputAbove(false);
        setShowInputBelow(false);
        setInputValue("");
      } else {
        console.error("Failed to submit data");
      }
    } catch (error) {
      console.error("Error:", error);
    }
  };

  const handleOpenDialog = () => {
    console.log("checked");
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
  };

  return (
    <>
      <Box p={4}>
        <Box>
          <Stack
            direction="row"
            alignItems={"center"}
            justifyContent={"end"}
            gap={2}
            mb={5}
          >
            <Button
              onClick={handleAddSiteClick}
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
              + Add Site
            </Button>
            <Button
              onClick={handleOpenDialog}
              sx={{
                textTransform: "unset",
                color: "#4740D4",
                backgroundColor: "#FFFFFF",
                border: "1px solid #BFC6D4",
                borderRadius: "8px",
                padding: "8px 16px",
              }}
            >
              Site labels
            </Button>
          </Stack>
          {siteUserLoader ? (
            <Loader />
          ) : (
            <SiteTable
              inputField={
                ((showInputField && "Site name") ||
                  (showInputAbove && "Site name above") ||
                  (showInputBelow && "Site name below")) && (
                  <Stack
                    direction={"row"}
                    gap={"8px"}
                    bgcolor={"white"}
                    sx={{
                      padding: "16px 24px",
                    }}
                  >
                    <TextField
                      placeholder={`Site name${
                        showInputAbove
                          ? " above"
                          : showInputBelow
                          ? " below"
                          : ""
                      }`}
                      variant="outlined"
                      size="small"
                      value={inputValue}
                      onChange={(e) => setInputValue(e.target.value)}
                      sx={{
                        width: "100%",
                      }}
                    />
                    <Button
                      sx={{
                        textTransform: "none",
                        color: "#C62F35",
                        padding: 0,
                      }}
                      onClick={
                        showInputAbove
                          ? handleAddSiteAbove
                          : showInputBelow
                          ? handleAddSiteBelow
                          : handleAddSiteClick
                      }
                    >
                      <CloseIcon fontSize="small" />
                    </Button>
                    <LoadingButton
                      loading={siteStoreLoader}
                      onClick={handleAddSiteSubmit}
                      sx={{ textTransform: "none", color: "#4740D4" }}
                    >
                      <DoneIcon fontSize="small" />
                    </LoadingButton>
                  </Stack>
                )
              }
              handleAddSiteAbove={handleAddSiteAbove}
              handleAddSiteBelow={handleAddSiteBelow}
              handleAddUser={handleAddUser}
              triggerSiteUpdate={triggerSiteUpdate}
              fetchData={fetchData}
            />
          )}
          <SiteLabels
            openDialog={openDialog}
            handleCloseDialog={handleCloseDialog}
          />
        </Box>
      </Box>
      <Drawer
        anchor="right"
        open={userDrawerOpen}
        onClose={handleCloseUserDrawer}
        PaperProps={{ style: { width: "524px" } }}
      >
        <Box px={4} py={3} bgcolor="#E9EEF6" color="lightblue.contrastText">
          <Typography variant="h6">Add Users to Site</Typography>
        </Box>
        <Box px={3} py={3}>
          <Typography variant="subtitle1" sx={{ m: 1 }}>
            Add to{" "}
          </Typography>
          <Select
            sx={{ mx: 1, width: "100%" }}
            multiple
            value={personName}
            onChange={handleChange}
            input={
              <OutlinedInput
                sx={{
                  p: 0,
                }}
              />
            }
            MenuProps={MenuProps}
            renderValue={(selected) => {
              if (selected.length === 0) {
                return <>Select users...</>;
              }
              return selected
                .map((userId) => {
                  const user = userList.find((u) => u.id === userId);
                  return user ? `${user.first_name} ${user.last_name}` : "";
                })
                .join(", ");
            }}
          >
            {userList.map((user) => (
              <MenuItem key={user.id} value={user.id}>
                <Checkbox checked={personName.indexOf(user.id) > -1} />
                <ListItemText
                  primary={`${user.first_name} ${user.last_name}`}
                />
              </MenuItem>
            ))}
          </Select>
          <Typography
            variant="body2"
            sx={{ mx: 1, mt: 4, gap: 1, display: "flex" }}
          >
            <ErrorIcon fontSize="small" />
            Any members of this site will inherit the membership of all sites
            nested below.
          </Typography>
        </Box>
        <Box
          px={4}
          py={0}
          my={0}
          display="flex"
          justifyContent="flex-start"
          gap={2}
        >
          <Button
            sx={{
              backgroundColor: "#675DF4",
              color: "#FFFFFF",
              textTransform: "unset",
              padding: "8px 16px",
              borderRadius: "8px",
              "&:hover": {
                backgroundColor: "#7470F5",
              },
            }}
            color="primary"
            disabled={personName.length === 0}
            onClick={() => {
              handleSaveSiteUser(personName, selectedSiteId);
            }}
          >
            Save and apply
          </Button>
          <Button
            variant="contained"
            onClick={handleCloseUserDrawer}
            sx={{
              textTransform: "none",
              padding: "8px 16px",
              borderRadius: "8px",
              backgroundColor: "#FFFFFF",
              border: "1px solid #BFC6D4",
            }}
            color="grey"
          >
            Cancel
          </Button>
        </Box>
      </Drawer>
    </>
  );
};

export default SiteList;
