import { useState, useEffect } from "react";
import { Box, Tabs, Tab, Stack } from "@mui/material";
import APQPContent from "../components/DashboardComponents/APQPContent";
import FiveWhyContent from "../components/DashboardComponents/5WhysContent";
import { dashboardStatsRequest } from "../Redux/features/DashboardSlice";
import {
  templateAPQPListRequest,
  template5WhyListRequest,
  templateFishBoneListRequest,
  templateFMEAListRequest,
} from "../Redux/features/TemplateSlice";
import { useDispatch } from "react-redux";
import APQPImg from "../assets/imgs/J&J Process - APQP.png";
import FiveWhyImg from "../assets/imgs/5_whys.png";
import FishBoneImg from "../assets/imgs/elements-of-the-fishbone-diagram.png";
import FMEAImg from "../assets/imgs/FMEAS-Figure.jpg";
import FishboneContent from "../components/DashboardComponents/FishboneContent";
import FMEAContent from "../components/DashboardComponents/FMEAContent";

const Dashboard = () => {
  const dispatch = useDispatch();

  const [tabValue, setTabValue] = useState(0);
  const [childTabValue, setChildTabValue] = useState(0);

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
    // Reset child tab value when main tab changes
    setChildTabValue(0);
  };

  const handleChildTabChange = (event, newValue) => {
    setChildTabValue(newValue);
  };

  useEffect(() => {
    dispatch(dashboardStatsRequest());

    dispatch(templateAPQPListRequest());
    dispatch(template5WhyListRequest());
    dispatch(templateFishBoneListRequest());
    dispatch(templateFMEAListRequest());
  }, [dispatch]);

  return (
    <>
      <Box py={2} px={4}>
        <Tabs value={tabValue} onChange={handleTabChange} centered>
          <Tab label="KPI Dashboard" />
          <Tab label="Processes" />
        </Tabs>
        {tabValue === 0 && (
          <Box pt={2}>
            <Tabs value={childTabValue} onChange={handleChildTabChange}>
              <Tab label="APQP" fontSize={"0.8rem"} />
              <Tab label="Five Whys" fontSize={"0.8rem"} />
              <Tab label="Fishbone" fontSize={"0.8rem"} />
              <Tab label="FMEA" fontSize={"0.8rem"} />
            </Tabs>
            {/* Render content based on child tab value */}
            {childTabValue === 0 && <APQPContent />}
            {childTabValue === 1 && <FiveWhyContent />}
            {childTabValue === 2 && <FishboneContent />}
            {childTabValue === 3 && <FMEAContent />}
          </Box>
        )}
        {tabValue === 1 && (
          <>
            <Box py={2} px={4}>
              <Box pt={2}>
                <Tabs value={childTabValue} onChange={handleChildTabChange}>
                  <Tab label="APQP" fontSize={"0.8rem"} />
                  <Tab label="5Whys" fontSize={"0.8rem"} />
                  <Tab label="Fishbone" fontSize={"0.8rem"} />
                  <Tab label="FMEA" fontSize={"0.8rem"} />
                </Tabs>
                {/* Render content based on child tab value */}
                {childTabValue === 0 && (
                  <Stack
                    direction={"row"}
                    justifyContent={"center"}
                    alignItems={"center"}
                    p={4}
                    sx={{ width: "60%" }}
                    m={"auto"}
                  >
                    <img src={APQPImg} alt="Process Image" />
                  </Stack>
                )}
                {childTabValue === 1 && (
                  <Stack
                    direction={"row"}
                    justifyContent={"center"}
                    alignItems={"center"}
                    p={4}
                    sx={{ width: "70%" }}
                    m={"auto"}
                  >
                    <img src={FiveWhyImg} alt="Process Image" />
                  </Stack>
                )}
                {childTabValue === 2 && (
                  <Stack
                    direction={"row"}
                    justifyContent={"center"}
                    alignItems={"center"}
                    p={4}
                    sx={{ width: "65%" }}
                    m={"auto"}
                  >
                    <img src={FishBoneImg} alt="Process Image" />
                  </Stack>
                )}

                {childTabValue === 3 && (
                  <Stack
                    direction={"row"}
                    justifyContent={"center"}
                    alignItems={"center"}
                    p={4}
                    sx={{ width: "65%" }}
                    m={"auto"}
                  >
                    <img src={FMEAImg} alt="Process Image" />
                  </Stack>
                )}
              </Box>
            </Box>
          </>
        )}
      </Box>
    </>
  );
};

export default Dashboard;
