import { useState, useEffect, forwardRef } from "react";
import {
  Box,
  Stack,
  TextField,
  Autocomplete,
  InputLabel,
  Button,
  Checkbox,
  List,
  Typography,
} from "@mui/material";
import { DemoContainer } from "@mui/x-date-pickers/internals/demo";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { DateTimePicker } from "@mui/x-date-pickers/DateTimePicker";

import { useLocation, useNavigate, useParams } from "react-router-dom";
import dayjs from "dayjs";
import Loader from "../../components/Loader";
import { useDispatch, useSelector } from "react-redux";
import { LoadingButton } from "@mui/lab";
import {
  updateScheduleDetail,
  editScheduleInfoFetch,
} from "../../Redux/features/ScheduleSlice";

const how_often = [
  {
    value: "One off",
    label: "One off",
  },
  {
    value: "Every day",
    label: "Every day",
  },
  {
    value: "Every weekday",
    label: "Every weekday",
  },
  {
    value: "Every week",
    label: "Every week",
  },
  {
    value: "Every month",
    label: "Every month",
  },
  {
    value: "Every year",
    label: "Every year",
  },
];

const ScheduleUpdate = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [focusedField, setFocusedField] = useState(null);

  const {
    updateScheduleInfoloading,
    editScheduleInfo,
    editScheduleInfoloading,
  } = useSelector((state) => state.schedule);

  const locationURL = useLocation();

  // console.log("editScheduleInfo",editScheduleInfo);

  const handleFieldFocus = (fieldName) => {
    setFocusedField(fieldName);
  };

  const handleclose = () => {
    console.log("_____++");
    if (location.pathname === `/schedule-edit-fmea/${id}`) {
      navigate("/schedules-fmea");

      // locationURL.pathname === "schedules" ? navigate("/schedules") : locationURL.pathname === "schedules-5whys" ? navigate("/schedules-5whys" ) :locationURL.pathname === `schedules-fmea/${id}` ? navigate("/schedules-fmea" ) : ""
    } else if (location.pathname === `/schedule-edit-fishbone/${id}`) {
      navigate("/schedules-fishbone");
    } else if (location.pathname === `/schedule-edit-5whys/${id}`) {
      navigate("/schedules-5whys");
    } else if (location.pathname === `/schedule-edit/${id}`) {
      navigate("/schedules");
    }
  };

  useEffect(() => {
    dispatch(editScheduleInfoFetch(id));
  }, [id, dispatch]);

  useEffect(() => {
    if (editScheduleInfo) {
      const starts = dayjs(
        JSON.parse(editScheduleInfo?.Action?.how_often_value).starts
      ).format("MM/DD/YYYY hh:mm a");
      const ends = dayjs(
        JSON.parse(editScheduleInfo?.Action?.how_often_value).ends
      ).format("MM/DD/YYYY hh:mm a");
      setFormData({
        ...formData,
        template_id: editScheduleInfo?.Action?.template_id,
        site_id: editScheduleInfo?.Action?.site_id,
        asset_id: editScheduleInfo?.Action?.asset_id,
        assigned_id: editScheduleInfo?.assgin_users?.map((user) => user.id),
        how_often: editScheduleInfo?.Action?.how_often,
        title: editScheduleInfo?.Action?.title,
        allow_schedule_after_due:
          editScheduleInfo?.Action?.allow_schedule_after_due,
        how_often_value: { starts: starts, ends: ends },
        status: 1,
      });
    }
  }, [editScheduleInfo]);

  useEffect(() => {
    if (focusedField) {
      setFormErrors((prevErrors) => ({
        ...prevErrors,
        [focusedField]: "",
      }));
    }
  }, [focusedField]);

  const [formData, setFormData] = useState({
    template_id: "",
    site_id: "",
    asset_id: "",
    assigned_id: [],
    how_often: "",
    how_often_value: {
      starts: dayjs().toISOString(),
      ends: dayjs().toISOString(),
    },
    allow_schedule_after_due: 0,
    title: "",
  });

  // console.log("formData",formData);

  const [formErrors, setFormErrors] = useState({
    template_id: "",
    site_id: "",
    asset_id: "",
    assigned_id: "",
    how_often: "",
    title: "",
    starts: "",
    ends: "",
  });

  const handleUpdate = async () => {
    const errors = {};
    let hasError = false;

    if (!formData.template_id) {
      errors.template_id = "Template is required.";
      hasError = true;
    }

    if (!formData?.assigned_id?.length > 0) {
      errors.assigned_id = "Assigned to is required.";
      hasError = true;
    }
    if (!formData.how_often) {
      errors.how_often = "How often is required.";
      hasError = true;
    }
    if (!formData.title) {
      errors.title = "Title is required.";
      hasError = true;
    }

    if (!formData.how_often_value.starts) {
      errors.starts = "Start date is required.";
      hasError = true;
    }

    if (!formData.how_often_value.ends) {
      errors.ends = "End date is required.";
      hasError = true;
    }

    if (hasError) {
      setFormErrors(errors);
      return;
    }

    try {
      await dispatch(updateScheduleDetail({ formData, id }));

      const pathMapping = {
        [`/schedule-edit/${id}`]: "/schedules",
        [`/schedule-edit-fishbone/${id}`]: "/schedules-fishbone",
        [`/schedule-edit-5whys/${id}`]: "/schedules-5whys",
        [`/schedule-edit-fmea/${id}`]: "/schedules-fmea",
      };

      const targetPath = pathMapping[locationURL.pathname];

      if (targetPath) {
        navigate(targetPath);
      }
    } catch (error) {
      console.error("Error:", error);
    }
  };

  return (
    <>
      {editScheduleInfoloading ? (
        <Loader />
      ) : (
        <Box
          component="form"
          sx={{
            "& .MuiTextField-root": { m: 0, width: "100%" },
            px: 4,
            py: 8,
          }}
          noValidate
          autoComplete="off"
          className="container"
        >
          <Box>
            <Typography variant="h4">Update Schedule Inspection</Typography>

            <Autocomplete
              size="small"
              sx={{ my: 2 }}
              id="template-autocomplete"
              options={editScheduleInfo?.template || []}
              getOptionLabel={(option) => option?.title || ""}
              value={editScheduleInfo?.Action?.template_data || null}
              onChange={(event, newValue) =>
                setFormData({ ...formData, template_id: newValue?.id || "" })
              }
              renderInput={(params) => (
                <>
                  <InputLabel htmlFor="template-autocomplete">
                    Template
                  </InputLabel>
                  <TextField
                    {...params}
                    placeholder="Add template..."
                    error={Boolean(formErrors.template_id)}
                    helperText={formErrors.template_id}
                    onFocus={() => handleFieldFocus("template_id")}
                  />
                </>
              )}
            />

            <Autocomplete
              sx={{ my: 2 }}
              id="sites-autocomplete"
              options={editScheduleInfo?.sites || []}
              getOptionLabel={(option) => (option?.name ? option?.name : " ")}
              value={editScheduleInfo?.Action?.site_data || null}
              onChange={(event, newValue) =>
                setFormData({ ...formData, site_id: newValue.id })
              }
              renderInput={(params) => (
                <>
                  <InputLabel htmlFor="sites-autocomplete">Site</InputLabel>
                  <TextField {...params} placeholder="Select site..." />
                </>
              )}
            />

            <Autocomplete
              sx={{ my: 2 }}
              id="assets-autocomplete"
              options={editScheduleInfo?.assets || []}
              getOptionLabel={(option) => option?.name || ""}
              value={editScheduleInfo?.Action?.assest_data || null}
              onChange={(event, newValue) =>
                setFormData({ ...formData, asset_id: newValue?.id || "" })
              }
              renderInput={(params) => (
                <>
                  <InputLabel htmlFor="assets-autocomplete">Asset</InputLabel>
                  <TextField {...params} placeholder="Select asset..." />
                </>
              )}
            />

            <Autocomplete
              multiple
              sx={{ my: 2 }}
              options={editScheduleInfo?.users || []}
              getOptionLabel={(option) =>
                option?.first_name + " " + option?.last_name
              }
              value={
                formData?.assigned_id[0]?.id
                  ? formData?.assigned_id
                  : formData?.assigned_id.map((id) =>
                      editScheduleInfo?.users?.find(
                        (user) => user?.user_id === id
                      )
                    )
              }
              onChange={(event, newValue) => {
                const assignedIds = newValue?.map((item) => item?.id);
                // console.log(assignedIds);
                setFormData({ ...formData, assigned_id: assignedIds });
              }}
              renderInput={(params) => (
                <>
                  <InputLabel htmlFor="assignto-autocomplete">
                    Assigned to
                  </InputLabel>
                  <TextField
                    {...params}
                    error={Boolean(formErrors.assigned_id)}
                    helperText={formErrors.assigned_id}
                    placeholder="Assignee"
                    onFocus={() => handleFieldFocus("assigned_id")}
                  />
                </>
              )}
              ListboxComponent={forwardRef(
                // eslint-disable-next-line react/prop-types
                ({ children, ...props }, ref) => (
                  <List {...props} ref={ref}>
                    {children}
                  </List>
                )
              )}
            />

            <DemoContainer components={["DateTimePicker"]} sx={{ my: 2 }}>
              <Autocomplete
                id="how_often-autocomplete"
                options={how_often}
                getOptionLabel={(option) => option?.label || ""}
                value={
                  {
                    label: editScheduleInfo?.Action?.how_often,
                    value: editScheduleInfo?.Action?.how_often,
                  } || null
                }
                onChange={(event, newValue) => {
                  setFormData({
                    ...formData,
                    how_often: newValue?.value || "",
                  });
                }}
                renderInput={(params) => (
                  <>
                    <InputLabel htmlFor="how_often-autocomplete">
                      How often
                    </InputLabel>
                    <TextField
                      {...params}
                      error={Boolean(formErrors.how_often)}
                      helperText={formErrors.how_often}
                      placeholder="Select frequency..."
                      onFocus={() => handleFieldFocus("how_often")}
                    />
                  </>
                )}
              />

              <Stack direction={"row"} alignItems={"center"}>
                <LocalizationProvider dateAdapter={AdapterDayjs}>
                  <DateTimePicker
                    label="Starts"
                    id="starts-datetime-picker"
                    value={
                      formData?.how_often_value?.starts
                        ? dayjs(formData.how_often_value.starts)
                        : null
                    }
                    onChange={(newValue) => {
                      // Ensure newValue is not null or undefined
                      if (newValue) {
                        // Convert newValue to a Date object
                        const selectedDate = new Date(newValue);

                        // Check if selectedDate is a valid Date object
                        if (!isNaN(selectedDate.getTime())) {
                          // Format the selected date and time
                          const formattedDate = selectedDate.toLocaleString(
                            "en-US",
                            {
                              year: "numeric",
                              month: "2-digit",
                              day: "2-digit",
                              hour: "2-digit",
                              minute: "2-digit",
                              second: "2-digit",
                              timeZoneName: "short",
                            }
                          );

                          // Update the form data with the formatted date and time
                          setFormData({
                            ...formData,
                            how_often_value: {
                              ...formData.how_often_value,
                              starts: formattedDate,
                            },
                          });
                        } else {
                          // Handle invalid selectedDate
                          console.error("Invalid date:", newValue);
                        }
                      } else {
                        // Handle case where newValue is null or undefined
                        console.error("Selected value is null or undefined");
                      }
                    }}
                    onFocus={() => handleFieldFocus("starts")}
                    slotProps={{
                      textField: {
                        error: Boolean(formErrors.starts),
                        helperText: formErrors.starts,
                      },
                    }}
                  />

                  <p style={{ margin: "0 8px" }}>~</p>

                  <DateTimePicker
                    label="Ends"
                    id="ends-datetime-picker"
                    value={
                      formData?.how_often_value?.ends
                        ? dayjs(formData.how_often_value.ends)
                        : null
                    }
                    onChange={(newValue) => {
                      // Ensure newValue is not null or undefined
                      if (newValue) {
                        // Convert newValue to a Date object
                        const selectedDate = new Date(newValue);

                        // Check if selectedDate is a valid Date object
                        if (!isNaN(selectedDate.getTime())) {
                          // Format the selected date and time
                          const formattedDate = selectedDate.toLocaleString(
                            "en-US",
                            {
                              year: "numeric",
                              month: "2-digit",
                              day: "2-digit",
                              hour: "2-digit",
                              minute: "2-digit",
                              second: "2-digit",
                              timeZoneName: "short",
                            }
                          );

                          // Update the form data with the formatted date and time
                          setFormData({
                            ...formData,
                            how_often_value: {
                              ...formData.how_often_value,
                              ends: formattedDate,
                            },
                          });
                        } else {
                          // Handle invalid selectedDate
                          console.error("Invalid date:", newValue);
                        }
                      } else {
                        // Handle case where newValue is null or undefined
                        console.error("Selected value is null or undefined");
                      }
                    }}
                    onFocus={() => handleFieldFocus("end")}
                    slotProps={{
                      textField: {
                        error: Boolean(formErrors.ends),
                        helperText: formErrors.ends,
                      },
                    }}
                  />
                </LocalizationProvider>
              </Stack>
            </DemoContainer>

            <Stack direction={"row"} alignItems={"center"}>
              <Checkbox
                checked={
                  formData?.allow_schedule_after_due === 0 ? false : true
                }
                onChange={(event) =>
                  setFormData((prevFormData) => ({
                    ...prevFormData,
                    allow_schedule_after_due: event.target.checked ? 1 : 0,
                  }))
                }
              />
              <InputLabel htmlFor="allow-schedule-checkbox">
                Allow inspections to be submitted after the due date
              </InputLabel>
            </Stack>

            <Stack>
              <InputLabel htmlFor="assets-autocomplete">Title</InputLabel>
              <TextField
                id="outlined-multiline-flexible"
                multiline
                maxRows={4}
                value={formData.title}
                onChange={(event) =>
                  setFormData((prevFormData) => ({
                    ...prevFormData,
                    title: event.target.value,
                  }))
                }
              />
            </Stack>
          </Box>
          <Stack direction={"row"} alignItems={"center"} gap={2} mt={3}>
            <LoadingButton
              loading={updateScheduleInfoloading}
              variant="contained"
              color="primary"
              onClick={handleUpdate}
            >
              Update
            </LoadingButton>
            <Button
              variant="contained"
              color="primary"
              onClick={() => {
                // console.log("Cancel");
                handleclose();
                // locationURL.pathname === "schedules" ? navigate("/schedules") : locationURL.pathname === "schedules-5whys" ? navigate("/schedules-5whys" ) :locationURL.pathname === `/schedule-edit-fmea/${id}` ? navigate("/schedules-fmea" ) : ""
                // navigate("/schedules");
              }}
            >
              Cancel
            </Button>
          </Stack>
        </Box>
      )}
    </>
  );
};

export default ScheduleUpdate;
