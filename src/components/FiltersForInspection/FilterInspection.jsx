import { Stack, Box, Select, MenuItem, TextField } from "@mui/material";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { DemoContainer } from "@mui/x-date-pickers/internals/demo";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { LoadingButton } from "@mui/lab";
import { useState } from "react";
import dayjs from "dayjs";
import { useDispatch } from "react-redux";
import {
  fetch5WhyInspectionList,
  fetchAPQPInspectionList,
  fetchFMEAInspectionList,
  fetchFishBoneInspectionList,
} from "../../Redux/features/InspectionSlice";
import { useLocation } from "react-router-dom";

const FilterInspection = () => {
  const [filters, setFilters] = useState({});
  const dispatch = useDispatch();
  const locationURL = useLocation();

  const handleFilterChange = (filterName, value) => {
    setFilters((prevFilters) => ({
      ...prevFilters,
      // user_id: currentUser?.id,
      [filterName]: value,
    }));
  };

  const handleClick = () => {
    const formattedFilters = { ...filters };
    if (formattedFilters.approved_status) {
      formattedFilters.approved_status =
        formattedFilters.approved_status === "Approved" ? 1 : 0;
    }
    const objectToQueryString = (obj) => {
      return Object.keys(obj)
        .map(
          (key) => `${encodeURIComponent(key)}=${encodeURIComponent(obj[key])}`
        )
        .join("&");
    };

    const queryString = objectToQueryString(formattedFilters);

    if (locationURL.pathname === `/inspections-5whys`) {
      dispatch(fetch5WhyInspectionList(queryString));
    } else if (locationURL.pathname === `/inspections`) {
      dispatch(fetchAPQPInspectionList(queryString));
    } else if (locationURL.pathname === `/inspections-fishbone`) {
      dispatch(fetchFishBoneInspectionList(queryString));
    } else if (locationURL.pathname === `/inspections-fmea`) {
      dispatch(fetchFMEAInspectionList(queryString));
    }
  };

  const handleInputChange = (filterName, value) => {
    if (filterName === "start_date") {
      value = dayjs(value).format("YYYY-MM-DD");
    } else if (filterName === "end_date") {
      value = dayjs(value).format("YYYY-MM-DD");
    }

    handleFilterChange(filterName, value);
  };

  const handleRest = () => {
    if (locationURL.pathname === `/inspections-5whys`) {
      dispatch(fetch5WhyInspectionList());
    } else if (locationURL.pathname === `/inspections`) {
      dispatch(fetchAPQPInspectionList());
    } else if (locationURL.pathname === `/inspections-fishbone`) {
      dispatch(fetchFishBoneInspectionList());
    } else if (locationURL.pathname === `/inspections-fmea`) {
      dispatch(fetchFMEAInspectionList());
    }
  };

  return (
    <>
      <Box paddingBottom={6}>
        <Stack direction={"row"} width={"85%"} gap={4} ml={"14%"}>
          <Select
            id={"outlined-required-status"}
            value={filters.approved_status || ""}
            onChange={(e) =>
              handleInputChange("approved_status", e.target.value)
            }
            fullWidth
            size="small"
            sx={{
              "& .MuiSelect-select.MuiInputBase-input.MuiInput-input:focus": {
                bgcolor: "transparent",
              },
            }}
            variant="standard"
            displayEmpty
          >
            <MenuItem value="">
              <em>Select Approved Status</em>
            </MenuItem>
            <MenuItem value={"Approved"}>Approved</MenuItem>
            <MenuItem value={"UnApproved"}>UnApproved</MenuItem>
            {/* <MenuItem value={"Schedule"}>Schedule</MenuItem>
          <MenuItem value={"Action"}>Action</MenuItem>
          <MenuItem value={"Asset"}>Assets</MenuItem>
          <MenuItem value={"User"}>User</MenuItem>
          <MenuItem value={"Sites"}>Sites</MenuItem> */}
          </Select>
          <Select
            id={"outlined-required-status"}
            value={filters.status || ""}
            onChange={(e) => handleInputChange("status", e.target.value)}
            fullWidth
            size="small"
            variant="standard"
            sx={{
              "& .MuiSelect-select.MuiInputBase-input.MuiInput-input:focus": {
                bgcolor: "transparent",
              },
            }}
            displayEmpty
          >
            <MenuItem value="">
              <em>Select Status</em>
            </MenuItem>
            <MenuItem value={"Completed"}>Completed</MenuItem>
            <MenuItem value={"started"}>Started</MenuItem>
            {/* <MenuItem value={"Deleted"}>Delete</MenuItem> */}
          </Select>
          <LocalizationProvider dateAdapter={AdapterDayjs}>
            <DemoContainer
              components={["DateTimePicker"]}
              sx={{
                paddingTop: "0",
                width: "100%",
                borderTop: "none",
                "& .MuiTextField-root": {
                  minWidth: "auto !important",

                  "& .MuiInputBase-root .MuiOutlinedInput-notchedOutline": {
                    borderTop: "none",
                    borderRight: "none",
                    borderLeft: "none",
                    borderRadius: "unset",
                  },
                },
              }}
            >
              <DatePicker
                value={filters.date_start}
                onChange={(newValue) => {
                  handleInputChange("start_date", newValue);
                }}
                size="small"
                variant="standard"
                format="YYYY-MM-DD"
                slotProps={{
                  textField: {
                    color: "secondary",
                    placeholder: "Start Date",
                  },
                }}
              />
            </DemoContainer>
            <DemoContainer
              components={["DateTimePicker"]}
              sx={{
                paddingTop: "0",
                width: "100%",
                borderTop: "none",
                "& .MuiTextField-root": {
                  minWidth: "auto !important",

                  "& .MuiInputBase-root .MuiOutlinedInput-notchedOutline": {
                    borderTop: "none",
                    borderRight: "none",
                    borderLeft: "none",
                    borderRadius: "unset",
                  },
                },
              }}
            >
              <DatePicker
                value={filters.date_end}
                onChange={(newValue) => {
                  handleInputChange("end_date", newValue);
                }}
                size="small"
                variant="standard"
                format="YYYY-MM-DD"
                slotProps={{
                  textField: {
                    color: "secondary",
                    placeholder: "End Date",
                  },
                }}
              />
            </DemoContainer>
          </LocalizationProvider>
          <Box
            gap={2}
            sx={{
              width: "500px",
              display: "flex",
              justifyContent: "space-between",
            }}
          >
            <LoadingButton
              sx={{
                border: "1px solid",
                width: "100px",
                height: "46px",
                marginTop: "6px",
              }}
              onClick={() => handleClick()}
            >
              Filter
            </LoadingButton>
            <LoadingButton
              sx={{
                width: "100px",
                height: "46px",
                color: "white",
                marginTop: "6px",
              }}
              variant="contained"
              color="primary"
              onClick={() => handleRest()}
            >
              Reset
            </LoadingButton>
          </Box>
        </Stack>
      </Box>
    </>
  );
};

export default FilterInspection;
