/* eslint-disable react/prop-types */
import { Box, TextField } from "@mui/material";
import { useState } from "react";
import InputAdornment from "@mui/material/InputAdornment";
import ClearIcon from "@mui/icons-material/Clear";
import SearchIcon from "@mui/icons-material/Search";

const CustomSearch = ({
  initialData = [],
  setData = (d) => {
    console.log("data filtered", d);
  },
}) => {
  const [searchTerm, setSearchTerm] = useState("");

  const handleSearch = (e) => {
    const value = e.target.value.toLowerCase();

    // Filter the data based on the search term
    const filteredData = initialData.filter((item) => {
      for (const key in item) {
        console.log("key", key, item[key], typeof item[key]);
        if (
          typeof item[key] == "string" &&
          key !== "action" &&
          item[key].toLowerCase().includes(value)
        ) {
          return true;
        }
      }
      return false;
    });

    setSearchTerm(value);
    if (value) {
      setData(filteredData);
    } else {
      setData(initialData);
    }
  };

  const handleClear = () => {
    setData(initialData);
    setSearchTerm("");
  };

  return (
    <Box>
      <TextField
        sx={{
          backgroundColor: "#FFFFFF",
        }}
        id="outlined-basic"
        variant="outlined"
        value={searchTerm}
        onChange={handleSearch}
        size="small"
        placeholder="Search"
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <SearchIcon sx={{ color: "#545F70" }} />
            </InputAdornment>
          ),
          endAdornment: (
            <InputAdornment position="end">
              {searchTerm && (
                <ClearIcon
                  onClick={handleClear}
                  style={{ cursor: "pointer" }}
                />
              )}
            </InputAdornment>
          ),
        }}
      />
    </Box>
  );
};

export default CustomSearch;
