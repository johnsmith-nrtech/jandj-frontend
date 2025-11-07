/* eslint-disable react/prop-types */
import { useEffect, useState } from "react";
import {
  Box,
  TextField,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  IconButton,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import dayjs from "dayjs";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { LoadingButton } from "@mui/lab";
import CustomUserMenu from "../../pages/CustomUserMenu";
import CustomRepeat from "./CustomRepeat";
import Loader from "../Loader";
import {
  customSelectStyle,
  customInputLabelStyle,
  customInputStyle,
  customDateInputStyle,
} from "./styles";
import { useDispatch, useSelector } from "react-redux";
import {
  editAction,
  storeAction,
  getActionAPQP,
  getAction5Why,
  getActionFishBone,
  getActionfmea,
  updateAction,
  deleteAction,
} from "../../Redux/features/ActionSlice";
import useDeleteConfirmation from "../../hooks/useDeleteConfirmation";
import DeleteConfirmationDialog from "../DeleteConfirmationModal";

const CreateAction = ({ type, setToggleDrawer, actionId }) => {
  const dispatch = useDispatch();
  const { craeteActionData, editLoading, submitLoading, deleteLoading } =
    useSelector((state) => state.action);
  const [openCustomRepeat, setCustomRepeatOpen] = useState(false);
  const [formField, setFormField] = useState({
    id: "",
    title: "",
    description: "",
    status: "",
    priority: "",
    due_date: "",
    repeats: "",
    assigned_id: "",
    site: "",
    label: "",
    assets: "",
    customRepeat: "",
    type: type,
  });

  const [inputError, setInputError] = useState({
    titleError: false,
  });

  const handleInputChange = (field, value) => {
    if (field === "repeats" && value === "custom") {
      setFormField((prevUser) => ({
        ...prevUser,
        [field]: value,
      }));
      setCustomRepeatOpen(true);
    } else {
      setFormField((prevUser) => ({
        ...prevUser,
        [field]: value,
      }));
    }
  };

  const fetchData = () => {
    if (type === "5whys") {
      dispatch(getAction5Why());
    } else if (type === "fish-bone") {
      dispatch(getActionFishBone());
    } else if (type === "fmea") {
      dispatch(getActionfmea());
    } else {
      dispatch(getActionAPQP());
    }
  };

  const handleSubmit = async () => {
    const isTitleEmpty = formField.title?.trim() === "";

    setInputError({
      titleError: isTitleEmpty,
    });

    if (isTitleEmpty) {
      return;
    }

    try {
      let response;
      if (actionId) {
        response = await dispatch(updateAction(formField)).unwrap();
      } else {
        response = await dispatch(storeAction(formField)).unwrap();
      }

      if (response) {
        fetchData();
        setToggleDrawer(false);
        setInputError({
          titleError: false,
        });
      } else {
        console.error("Failed to actions");
      }
    } catch (error) {
      console.error("Error:", error);
    }
  };

  useEffect(() => {
    if (!actionId) {
      setFormField({
        title: "",
        description: "",
        status: 0,
        priority: "low",
        // due_date: dayjs("2024-01-14"),
        due_date: dayjs().startOf("day"),
        repeats: "",
        assigned_id: 1,
        site: "",
        label: "",
        assets: "",
        type: type,
      });
    } else {
      const fetchData = async () => {
        try {
          const actionData = await dispatch(editAction(actionId)).unwrap();

          if (actionData?.Action) {
            setFormField({
              id: actionData?.Action.id,
              title: actionData?.Action.title,
              description: actionData?.Action.description,
              status: actionData?.Action.status,
              priority: actionData?.Action.priority,
              due_date: dayjs(actionData?.Action.due_date),
              repeats: actionData?.Action.repeats,
              assigned_id: actionData?.Action.assigned_id
                ? actionData?.Action.assigned_id
                : "1",
              site: actionData?.Action.site,
              label: actionData?.Action.label,
              assets: actionData?.Action.assets,
            });
          }
        } catch (error) {
          console.error("Error fetching data:", error);
        }
      };
      fetchData();
    }
  }, [actionId]);

  const handleDeleteAction = async ({ id }) => {
    try {
      await dispatch(deleteAction(id)).unwrap();
    } catch (error) {
      console.error("Error delete data:", error);
    } finally {
      setToggleDrawer(false);
      fetchData();
    }
  };

  const {
    isOpen,
    openConfirmation,
    closeConfirmation,
    confirmDelete,
    itemToDelete,
  } = useDeleteConfirmation(handleDeleteAction);

  return (
    <Stack
      sx={{ width: "33rem", height: "100%" }}
      bgcolor={"rgb(233, 238, 246)"}
    >
      <DeleteConfirmationDialog
        isOpen={isOpen}
        onClose={closeConfirmation}
        onConfirm={confirmDelete}
        item={itemToDelete}
        isLoading={deleteLoading}
      />
      <CustomRepeat
        openCustomRepeat={openCustomRepeat}
        setCustomRepeatOpen={setCustomRepeatOpen}
        setFormField={setFormField}
      />
      {editLoading ? (
        <Loader />
      ) : (
        <>
          <Stack
            direction={"row"}
            justifyContent={"space-between"}
            padding={1}
            bgcolor={"white"}
          >
            <Box></Box>
            <Stack className="close-icon-box" direction={"row"}>
              {actionId && (
                <CustomUserMenu
                  className={"d-inline"}
                  options={[
                    {
                      key: "delete",
                      name: "Delete",
                      action: () => openConfirmation({ id: actionId }),
                    },
                  ]}
                />
              )}
              <IconButton
                className="close-icon-btn"
                onClick={() => setToggleDrawer(false)}
              >
                <CloseIcon />
              </IconButton>
            </Stack>
          </Stack>
          <Box
            component="form"
            margin={2}
            textAlign={"end"}
            height={"100%"}
            display={"flex"}
            flexDirection={"column"}
            justifyContent={"space-between"}
          >
            <Box
              bgcolor={"white"}
              padding={2}
              border={"1px solid rgb(219, 224, 235)"}
              borderRadius={"0.75rem"}
              textAlign={"start"}
            >
              <Stack
                direction={"row"}
                alignItems={"center"}
                justifyContent={"space-between"}
                mb={".5rem"}
              >
                <Box
                  color={"rgb(71, 64, 212)"}
                  textTransform={"uppercase"}
                  letterSpacing={"1px"}
                  fontSize={"0.625rem"}
                  fontWeight={"700"}
                >
                  Action
                </Box>
                <Box
                  variant={"span"}
                  bgcolor={formField.id && "rgb(233, 238, 246)"}
                  fontSize={"0.875rem"}
                  fontWeight={"500"}
                  paddingY={"2px"}
                  paddingX={1}
                  borderRadius={3}
                  style={{
                    maxWidth: "9.375rem",
                    fontSize: "0.875rem",
                    fontWeight: "500",
                    lineHeight: "1.25rem",
                    color: "rgb(84, 95, 112)",
                  }}
                >
                  {formField.id ? `AC-${formField.id}` : null}
                </Box>
              </Stack>

              <Box display={"flex"} alignItems={"center"} sx={{ mb: 1 }}>
                <TextField
                  onChange={(e) => handleInputChange("title", e.target.value)}
                  required
                  variant="outlined"
                  placeholder="Add title..."
                  type="text"
                  value={formField.title}
                  error={inputError.titleError}
                  helperText={inputError.titleError ? "title is required" : ""}
                  size="small"
                  fullWidth
                  InputProps={customInputStyle}
                />
              </Box>
              <Box sx={{ mb: 1 }}>
                <TextField
                  onChange={(e) =>
                    handleInputChange("description", e.target.value)
                  }
                  variant="outlined"
                  placeholder="Add description..."
                  type="text"
                  value={formField.description}
                  size="small"
                  multiline
                  minRows={2}
                  fullWidth
                  InputProps={customInputStyle}
                />
              </Box>
              <Box
                display={"flex"}
                alignItems={"center"}
                gap={3}
                sx={{ mb: 1 }}
              >
                <InputLabel
                  sx={customInputLabelStyle}
                  htmlFor={`outlined-required-type`}
                >
                  Status
                </InputLabel>
                <Select
                  value={formField.status}
                  id={"outlined-required-status"}
                  onChange={(e) => handleInputChange("status", e.target.value)}
                  fullWidth
                  size="small"
                  sx={customSelectStyle}
                  displayEmpty
                >
                  <MenuItem value="">
                    <em>Select Status</em>
                  </MenuItem>
                  <MenuItem value={"Todo"}>Todo</MenuItem>
                  <MenuItem value={"In Progress"}>In Progress</MenuItem>
                  <MenuItem value={"Complete"}>Complete</MenuItem>
                  <MenuItem value={"Cant do"}>Cant do</MenuItem>
                </Select>
              </Box>
              <Box
                display={"flex"}
                alignItems={"center"}
                gap={3}
                sx={{ mb: 1 }}
              >
                <InputLabel
                  sx={customInputLabelStyle}
                  htmlFor={`outlined-required-type`}
                >
                  Priority
                </InputLabel>
                <Select
                  value={formField.priority}
                  id={"outlined-required-priority"}
                  onChange={(e) =>
                    handleInputChange("priority", e.target.value)
                  }
                  fullWidth
                  size="small"
                  sx={customSelectStyle}
                  displayEmpty
                >
                  <MenuItem value="">
                    <em>Select Priority</em>
                  </MenuItem>
                  <MenuItem value={"low"}>Low Priority</MenuItem>
                  <MenuItem value={"medium"}>Medium Priority</MenuItem>
                  <MenuItem value={"high"}>High Priority</MenuItem>
                </Select>
              </Box>
              <Box
                display={"flex"}
                alignItems={"center"}
                gap={3}
                sx={{ mb: 1 }}
              >
                <InputLabel
                  sx={customInputLabelStyle}
                  htmlFor={`outlined-required-date`}
                >
                  Date
                </InputLabel>
                <LocalizationProvider
                  dateAdapter={AdapterDayjs}
                  size="small"
                  sx={{ backgroundColor: "red" }}
                >
                  <DatePicker
                    sx={customDateInputStyle}
                    size={"small"}
                    value={formField.due_date}
                    onChange={(newValue) =>
                      handleInputChange("due_date", newValue)
                    }
                  />
                </LocalizationProvider>
              </Box>
              <Box
                display={"flex"}
                alignItems={"center"}
                gap={3}
                sx={{ mb: 1 }}
              >
                <InputLabel
                  sx={customInputLabelStyle}
                  htmlFor={`outlined-required-repeats`}
                >
                  Repeats
                </InputLabel>

                {formField.repeats === "custom" ? (
                  <TextField
                    variant="outlined"
                    size="small"
                    fullWidth
                    value={formField.customRepeat}
                    onClick={() =>
                      setFormField({
                        ...formField,
                        customRepeat: "",
                        repeats: "",
                      })
                    }
                    onChange={(e) =>
                      handleInputChange("customValue", e.target.value)
                    }
                  />
                ) : (
                  <Select
                    value={formField.repeats}
                    id={"outlined-required-repeats"}
                    onChange={(e) =>
                      handleInputChange("repeats", e.target.value)
                    }
                    size="small"
                    fullWidth
                    sx={customSelectStyle}
                    displayEmpty
                  >
                    <MenuItem value="">
                      <em>Select repeats</em>
                    </MenuItem>
                    <MenuItem value={"no repeat"}>Does No Repeat</MenuItem>
                    <MenuItem value={"daily"}>Daily</MenuItem>
                    <MenuItem value={"weekly"}>Weekly on Monday</MenuItem>
                    <MenuItem value={"annually"}>Yearly</MenuItem>
                    <MenuItem value={"custom"}>Custom</MenuItem>
                  </Select>
                )}
              </Box>
              <Box
                display={"flex"}
                alignItems={"center"}
                gap={3}
                sx={{ mb: 1 }}
              >
                <InputLabel
                  sx={customInputLabelStyle}
                  htmlFor={`outlined-required-type`}
                >
                  Assignees
                </InputLabel>
                <Select
                  value={formField.assigned_id}
                  id={"outlined-required-assignee"}
                  onChange={(e) =>
                    handleInputChange("assigned_id", e.target.value)
                  }
                  fullWidth
                  size="small"
                  sx={customSelectStyle}
                  displayEmpty
                >
                  <MenuItem value="">
                    <em>Select assignee</em>
                  </MenuItem>
                  {craeteActionData?.users?.map((userItem, index) => (
                    <MenuItem value={userItem.id} key={index}>
                      {userItem.name !== ""
                        ? userItem.name
                        : userItem.first_name + " " + userItem.last_name}
                    </MenuItem>
                  ))}
                </Select>
              </Box>
              <Box
                display={"flex"}
                alignItems={"center"}
                gap={3}
                sx={{ mb: 1 }}
              >
                <InputLabel
                  sx={customInputLabelStyle}
                  htmlFor={`outlined-required-site`}
                >
                  Sites
                </InputLabel>

                <Select
                  value={formField.site}
                  id={"outlined-required-site"}
                  onChange={(e) => handleInputChange("site", e.target.value)}
                  fullWidth
                  size="small"
                  sx={customSelectStyle}
                  displayEmpty
                >
                  <MenuItem value="">
                    <em>Select site</em>
                  </MenuItem>
                  {craeteActionData?.sites?.map((siteItem, index) => (
                    <MenuItem value={siteItem.id} key={index}>
                      {siteItem.name}
                    </MenuItem>
                  ))}
                </Select>
              </Box>
              <Box
                display={"flex"}
                alignItems={"center"}
                gap={3}
                sx={{ mb: 1 }}
              >
                <InputLabel
                  sx={customInputLabelStyle}
                  htmlFor={`outlined-required-asset`}
                >
                  Assets
                </InputLabel>

                <Select
                  value={formField.assets}
                  id={"outlined-required-asset"}
                  onChange={(e) => handleInputChange("assets", e.target.value)}
                  fullWidth
                  size="small"
                  sx={customSelectStyle}
                  displayEmpty
                >
                  <MenuItem value="">
                    <em>Select asset</em>
                  </MenuItem>
                  {craeteActionData?.assests?.map((assetItem, index) => (
                    <MenuItem value={assetItem.id} key={index}>
                      {assetItem.name}
                    </MenuItem>
                  ))}
                </Select>
              </Box>

              <Box display={"flex"} alignItems={"center"} gap={3}>
                <InputLabel
                  sx={customInputLabelStyle}
                  htmlFor={`outlined-required-label`}
                >
                  Labels
                </InputLabel>

                <Select
                  value={formField.label}
                  id={"outlined-required-label"}
                  onChange={(e) => handleInputChange("label", e.target.value)}
                  fullWidth
                  size="small"
                  sx={customSelectStyle}
                  displayEmpty
                >
                  <MenuItem value="">
                    <em>Select label</em>
                  </MenuItem>
                  {craeteActionData?.Labels?.map(
                    (labelItem, index) =>
                      labelItem.type === "action" && (
                        <MenuItem value={labelItem.id} key={index}>
                          {labelItem.name}
                        </MenuItem>
                      )
                  )}
                </Select>
              </Box>
            </Box>
            <LoadingButton
              loading={submitLoading}
              variant="contained"
              color="primary"
              onClick={handleSubmit}
              sx={{ marginTop: "1rem" }}
            >
              {actionId ? "Save" : "Create"}
            </LoadingButton>
          </Box>
        </>
      )}
    </Stack>
  );
};

export default CreateAction;
