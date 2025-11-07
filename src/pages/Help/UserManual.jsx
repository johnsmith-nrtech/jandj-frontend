import { useState } from "react";
import { Box, Stack, Tabs, Tab } from "@mui/material";
import UserManualAPQP from "./UserManual/UserManualAPQP";
import UserManualFiveWhys from "./UserManual/UserManualFiveWhys";
import UserManualFishBone from "./UserManual/UserManualFishBone";
import UserManualFMEA from "./UserManual/UserManualFMEA";
import PDFImage from "../../assets/User Manual FMEA.pdf";

const UserManual = () => {
  const [tabValue, setTabValue] = useState(0);
  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  return (
    <Box p={4} mb={10}>
      <Tabs value={tabValue} onChange={handleTabChange} centered>
        <Tab label="APQP" />
        <Tab label="Five Whys" />
        <Tab label="FishBone" />
        <Tab label="FMEA" />
      </Tabs>

      <Stack direction={"row"} alignItems={"center"} gap={8} flexWrap={"wrap"}>
        {tabValue === 0 && <UserManualAPQP />}
        {tabValue === 1 && <UserManualFiveWhys />}
        {tabValue === 2 && <UserManualFishBone />}
        {tabValue === 3 && <UserManualFMEA />}
      </Stack>
    </Box>
  );
};

export default UserManual;
