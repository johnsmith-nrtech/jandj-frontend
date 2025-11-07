/* eslint-disable no-prototype-builtins */
/* eslint-disable react/prop-types */
import React from "react";
import PropTypes from "prop-types";
import { Box, Tabs, Tab } from "@mui/material";

function CustomTabPanel(props) {
  const { children, value, index, ...other } = props;

  return (
    <Box
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ px: 2, py: 1 }}>{children}</Box>}
    </Box>
  );
}

CustomTabPanel.propTypes = {
  children: PropTypes.node,
  index: PropTypes.number.isRequired,
  value: PropTypes.number.isRequired,
};

function a11yProps(index) {
  return {
    id: `simple-tab-${index}`,
    "aria-controls": `simple-tabpanel-${index}`,
  };
}

const MainTabs = (props) => {
  const [value, setValue] = React.useState(0);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  return (
    <Box sx={{ width: "100%" }}>
      <Box
        sx={{
          borderBottom: 1,
          borderColor: "divider",
          paddingTop: "10px",
          paddingLeft: "10px",
          display: "flex",
          justifyContent: "space-between",
        }}
      >
        <Tabs value={value} onChange={handleChange} aria-label="tabs">
          {props.tabs.map((tab, index) => (
            <Tab
              key={`tab-${index}`}
              label={tab.label}
              {...a11yProps(index)}
              fontSize={"0.8rem"}
            />
          ))}
        </Tabs>
      </Box>
      {props.tabs.map((tab, indexTab) => (
        <CustomTabPanel
          key={`tabBox-${indexTab}`}
          value={value}
          index={indexTab}
        >
          {tab.child}
        </CustomTabPanel>
      ))}
    </Box>
  );
};

export default MainTabs;
