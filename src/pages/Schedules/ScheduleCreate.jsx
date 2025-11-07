import { useState, useEffect, forwardRef } from "react";

import {
  Box,
  TextField,
  List,
  Button,
  Checkbox,
  Typography,
} from "@mui/material";
import Autocomplete from "@mui/material/Autocomplete";
import { DemoContainer } from "@mui/x-date-pickers/internals/demo";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { DateTimePicker } from "@mui/x-date-pickers/DateTimePicker";
import InputLabel from "@mui/material/InputLabel";
import {
  ScheduleCreate,
  ScheduleStore,
} from "../../requests/services/schedule";
import { useLocation, useNavigate } from "react-router-dom";
import Loader from "../../components/Loader";
import { LoadingButton } from "@mui/lab";
import PropTypes from "prop-types";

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

const CreateSchedule = ({ type }) => {
  const navigate = useNavigate();
  const [sites, setSites] = useState([]);
  const [template, setTemplate] = useState([]);
  const [assets, setAssets] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const locationURL = useLocation();
  const [focusedField, setFocusedField] = useState(null);

  const handleFieldFocus = (fieldName) => {
    setFocusedField(fieldName);
  };

  const [formData, setFormData] = useState({
    template_id: "",
    site_id: "",
    asset_id: "",
    assigned_id: [],
    how_often: "",
    how_often_value: {
      starts: null,
      ends: null,
    },
    allow_schedule_after_due: false,
    title: "",
    type: type,
  });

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

  const handleCreate = async () => {
    setIsLoading(true);

    const errors = {};
    let hasError = false;

    if (!formData.template_id) {
      errors.template_id = "Template is required.";
      hasError = true;
    }

    if (!formData.assigned_id.length > 0) {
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
      setIsLoading(false);
      setFormErrors(errors);
      return;
    }

    try {
      const response = await ScheduleStore(formData);

      if (response) {
        if (locationURL.pathname === "/schedule-create") {
          navigate(`/schedules`);
        } else if (locationURL.pathname === "/schedule-create-5whys") {
          navigate(`/schedules-5whys`);
        } else if (locationURL.pathname === "/schedule-create-fishbone") {
          navigate(`/schedules-fishbone`);
        } else if (locationURL.pathname === "/schedule-create-fmea") {
          navigate(`/schedules-fmea`);
        }
        setIsLoading(false);
      } else {
        console.error("Failed to submit data");
      }
    } catch (error) {
      console.error("Error:", error);
    }
  };

  useEffect(() => {
    const fetchScheduleData = async () => {
      try {
        const response = await ScheduleCreate();
        const templatesArray = response.data.data;

        switch (locationURL.pathname) {
          case "/schedule-create":
            setTemplate(templatesArray.template);
            break;
          case "/schedule-create-5whys":
            setTemplate(templatesArray.template_five);
            break;
          case "/schedule-create-fishbone":
            setTemplate(templatesArray.fish_bone);
            break;
          case "/schedule-create-fmea":
            setTemplate(templatesArray.fmea);
            break;
          default:
            console.warn("Unknown path:", locationURL.pathname);
        }

        setSites(templatesArray.sites);
        setAssets(templatesArray.assests);
        setUsers(templatesArray.users);
      } catch (error) {
        console.error("Error fetching schedule data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchScheduleData();
  }, [locationURL.pathname]);

  useEffect(() => {
    if (focusedField) {
      setFormErrors((prevErrors) => ({
        ...prevErrors,
        [focusedField]: "",
      }));
    }
  }, [focusedField]);

  return (
    <>
      {loading ? (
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
            <Typography variant="h4">Schedule Inspection</Typography>

            <Autocomplete
              sx={{ my: 2 }}
              id="template-autocomplete"
              options={template}
              getOptionLabel={(option) => option.title}
              onChange={(event, newValue) =>
                setFormData({ ...formData, template_id: newValue.id })
              }
              renderInput={(params) => (
                <>
                  <InputLabel htmlFor="template-autocomplete">
                    Template
                  </InputLabel>
                  <TextField
                    {...params}
                    error={Boolean(formErrors.template_id)}
                    helperText={formErrors.template_id}
                    placeholder="Add template..."
                    onFocus={() => handleFieldFocus("template_id")}
                  />
                </>
              )}
            />

            <Autocomplete
              sx={{ my: 2 }}
              id="sites-autocomplete"
              options={sites}
              getOptionLabel={(option) => option.name}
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
              options={assets}
              getOptionLabel={(option) => option.name}
              onChange={(event, newValue) =>
                setFormData({ ...formData, asset_id: newValue.id })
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
              options={users}
              getOptionLabel={(option) =>
                option.first_name + " " + option.last_name
              }
              onChange={(event, newValue) => {
                const assignedIds = newValue.map((item) => item.id);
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

            <LocalizationProvider dateAdapter={AdapterDayjs}>
              <DemoContainer components={["DateTimePicker"]} sx={{ my: 2 }}>
                <Autocomplete
                  id="how_often-autocomplete"
                  options={how_often}
                  getOptionLabel={(option) => option.label}
                  onChange={(event, newValue) =>
                    setFormData({
                      ...formData,
                      how_often: newValue?.value || "",
                    })
                  }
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

                <div style={{ display: "flex", alignItems: "center" }}>
                  <DateTimePicker
                    label="Starts"
                    id="starts-datetime-picker"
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
                </div>
              </DemoContainer>
            </LocalizationProvider>

            <div style={{ display: "flex", alignItems: "center" }}>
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
            </div>

            <InputLabel htmlFor="assets-autocomplete">Title</InputLabel>
            <TextField
              id="outlined-multiline-flexible"
              multiline
              maxRows={4}
              error={Boolean(formErrors.title)}
              helperText={formErrors.title}
              onFocus={() => handleFieldFocus("title")}
              onChange={(event) =>
                setFormData({ ...formData, title: event.target.value })
              }
            />
          </Box>
          <br />
          <div style={{ display: "flex", gap: "0 16px" }}>
            <LoadingButton
              loading={isLoading}
              variant="contained"
              color="primary"
              onClick={handleCreate}
            >
              create
            </LoadingButton>
            <Button
              variant="contained"
              color="primary"
              onClick={() => {
                navigate("/schedules");
              }}
            >
              Cancel
            </Button>
          </div>
        </Box>
      )}
    </>
  );
};

CreateSchedule.propTypes = {
  type: PropTypes.string.isRequired,
};

export default CreateSchedule;
