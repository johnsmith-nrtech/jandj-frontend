import { Stack, Box, Select, MenuItem } from "@mui/material";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { DemoContainer } from "@mui/x-date-pickers/internals/demo";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import PropTypes from "prop-types";

const CustomFilter = ({ onFilterChange, filters }) => {
  const handleInputChange = (filterName, value) => {
    onFilterChange(filterName, value);
  };

  return (
    <Box paddingX={4} paddingBottom={4}>
      <Stack direction={"row"} gap={3} ml={"40%"}>
        <Select
          id={"outlined-required-status"}
          value={filters.interface || ""}
          onChange={(e) => handleInputChange("interface", e.target.value)}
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
            <em>Select Interface</em>
          </MenuItem>
          <MenuItem value={"Template"}>Template</MenuItem>
          <MenuItem value={"Inspection"}>Inspection</MenuItem>
          <MenuItem value={"Schedule"}>Schedule</MenuItem>
          <MenuItem value={"Action"}>Action</MenuItem>
          <MenuItem value={"Asset"}>Assets</MenuItem>
          <MenuItem value={"User"}>User</MenuItem>
          <MenuItem value={"Sites"}>Sites</MenuItem>
        </Select>
        <Select
          id={"outlined-required-status"}
          value={filters.events || ""}
          onChange={(e) => handleInputChange("events", e.target.value)}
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
            <em>Select Events</em>
          </MenuItem>
          <MenuItem value={"Created"}>Create</MenuItem>
          <MenuItem value={"Updated"}>Update</MenuItem>
          <MenuItem value={"Deleted"}>Delete</MenuItem>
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
              value={filters.date}
              onChange={(newValue) => {
                handleInputChange("date", newValue);
              }}
              size="small"
              variant="standard"
            />
          </DemoContainer>
        </LocalizationProvider>
      </Stack>
    </Box>
  );
};
CustomFilter.propTypes = {
  onFilterChange: PropTypes.func,
  filters: PropTypes.object.isRequired,
};
export default CustomFilter;
