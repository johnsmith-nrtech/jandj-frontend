import { useState } from "react";
import {
  Stack,
  Card,
  CardContent,
  Typography,
  Box,
  MenuItem,
  Select,
  Link,
} from "@mui/material";
import { BarChart } from "@mui/x-charts";
import Loader from "../Loader";
import { useDispatch, useSelector } from "react-redux";
import { inspectionTemplateFilterRequest } from "../../Redux/features/InspectionSlice";
import { Link as RouterLink } from "react-router-dom";

const APQPContent = () => {
  const dispatch = useDispatch();

  const { dashboardStats, loading } = useSelector((state) => state.dashboard);
  const { fetchDataListAPQP } = useSelector((state) => state.template);
  const { ispectionTemplateFilterResp, ispectionTemplateFilterLoading } =
    useSelector((state) => state.inspection);
  const [userFilter, setUserFilter] = useState("Users");
  const [inspectionFilter, setInspectionFilter] = useState(" ");

  const InsepctionFilter = (id) => {
    setInspectionFilter(id);
    if (id !== " ") {
      dispatch(inspectionTemplateFilterRequest(id));
    }
  };
  return loading ? (
    <Loader />
  ) : (
    <>
      <Stack
        direction={"row"}
        pt={2}
        justifyContent={"center"}
        alignItems={"center"}
        sx={{ mx: { xs: 4, xl: "10%" } }}
      >
        <Card style={{ margin: "10px", width: "25%", alignSelf: "stretch" }}>
          <CardContent
            sx={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              height: "100%",
              paddingBottom: "16px !important",
            }}
          >
            <Typography
              variant="h6"
              sx={{ fontSize: { xs: "1rem", xl: "1.25rem" } }}
            >
              Total Templates
            </Typography>
            <Typography variant="subtitle1">
              {dashboardStats?.template ? dashboardStats?.template : 0}
            </Typography>
          </CardContent>
        </Card>
        <Card style={{ margin: "10px", width: "25%", alignSelf: "stretch" }}>
          <Box mx={2} pt={2}>
            <Select
              fullWidth
              size="small"
              mx={1}
              onChange={(e) => InsepctionFilter(e.target.value)}
              value={inspectionFilter}
              variant="standard"
              sx={{
                "& .MuiSelect-select.MuiInputBase-input.MuiInput-input:focus": {
                  bgcolor: "transparent",
                },
              }}
              displayEmpty
            >
              <MenuItem value=" ">
                <em>Select Template</em>
              </MenuItem>
              {fetchDataListAPQP?.map((template, index) => (
                <MenuItem key={index} value={template.id}>
                  {template.title}
                </MenuItem>
              ))}
            </Select>
          </Box>
          <CardContent
            sx={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              paddingBottom: "16px !important",
            }}
          >
            <Typography
              variant="h6"
              sx={{ fontSize: { xs: "1rem", xl: "1.25rem" } }}
            >
              Total Inspections
            </Typography>
            <Typography variant="subtitle1">
              {ispectionTemplateFilterLoading ? (
                <Loader />
              ) : ispectionTemplateFilterResp && inspectionFilter != " " ? (
                ispectionTemplateFilterResp.total_inspections
              ) : (
                dashboardStats?.total_inspections
              )}
            </Typography>
          </CardContent>
        </Card>

        <Card style={{ margin: "10px", width: "25%", alignSelf: "stretch" }}>
          <CardContent
            sx={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              height: "100%",
              paddingBottom: "16px !important",
            }}
          >
            <Typography
              variant="h6"
              sx={{ fontSize: { xs: "1rem", xl: "1.25rem" } }}
            >
              Total Sites
            </Typography>
            <Typography variant="subtitle1">
              {dashboardStats?.sites ? dashboardStats?.sites : 0}
            </Typography>
          </CardContent>
        </Card>
        <Card style={{ margin: "10px", width: "25%", alignSelf: "stretch" }}>
          <Box mx={2} pt={2}>
            <Select
              fullWidth
              size="small"
              mx={1}
              onChange={(e) => setUserFilter(e.target.value)}
              displayEmpty
              value={userFilter}
              variant="standard"
              sx={{
                "& .MuiSelect-select.MuiInputBase-input.MuiInput-input:focus": {
                  bgcolor: "transparent",
                },
              }}
            >
              <MenuItem value="Users">Total User</MenuItem>
              <MenuItem value="Admin">Admin</MenuItem>
              <MenuItem value="Approver">Approver</MenuItem>
              <MenuItem value="Creator">Creator</MenuItem>
              <MenuItem value="Inspection">Inspection</MenuItem>
            </Select>
          </Box>
          <CardContent
            sx={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              paddingBottom: "10px !important",
            }}
          >
            <Typography
              variant="h6"
              sx={{ fontSize: { xs: "1rem", xl: "1.25rem" } }}
            >
              Total {userFilter}
            </Typography>
            <Typography variant="subtitle1">
              {userFilter === "Users"
                ? dashboardStats?.total_users
                  ? dashboardStats?.total_users
                  : 0
                : userFilter === "Admin"
                ? dashboardStats?.users?.admin
                  ? dashboardStats?.users?.admin
                  : 0
                : userFilter === "Approver"
                ? dashboardStats?.users?.Approver
                  ? dashboardStats?.users?.Approver
                  : 0
                : userFilter === "Creator"
                ? dashboardStats?.users?.Creator
                  ? dashboardStats?.users?.Creator
                  : 0
                : dashboardStats?.users?.Inpection
                ? dashboardStats?.users?.Inpection
                : 0}
            </Typography>
          </CardContent>
        </Card>
      </Stack>
      {dashboardStats?.inspections && (
        <Stack
          direction={"row"}
          justifyContent={"space-around"}
          width={"1090px"}
          marginLeft={"60px"}
        >
          <Link
            component={RouterLink}
            to="/inspections"
            sx={{
              textDecoration: "none",
              color: "#6961e8",
              textAlign: "center",
            }}
          >
            <Stack direction={"row"} alignItems={"center"}>
              <Typography
                sx={{
                  fontWeight: "bold",
                  rotate: "-90deg",
                  marginLeft: "20px",
                }}
              >
                No. of Inspection
              </Typography>
              <BarChart
                sx={{ marginLeft: "-30px" }}
                xAxis={[
                  {
                    id: "barCategories",
                    data: ["Approved", "Rejected", "Pending"],
                    scaleType: "band",
                  },
                ]}
                yAxis={[
                  {
                    id: "yAxis",
                    min: 0,
                    // max: 2,
                    // max:
                    //   Math.max(
                    //     dashboardStats?.inspections?.approved,
                    //     dashboardStats?.inspections?.rejected,
                    //     dashboardStats?.inspections?.pending
                    //   ) * 1,
                  },
                ]}
                series={[
                  {
                    data: [
                      dashboardStats?.inspections?.approved,
                      dashboardStats?.inspections?.rejected,
                      dashboardStats?.inspections?.pending,
                    ],
                    label: "Inspections",
                    color: "#675DF4",
                  },
                ]}
                width={400}
                height={300}
              />
            </Stack>
            <Typography sx={{ fontWeight: "bold", marginBottom: "50px" }}>
              Type of Inspection
            </Typography>
          </Link>
          <Link
            component={RouterLink}
            to="/users"
            sx={{
              textDecoration: "none",
              color: "#6961e8",
              textAlign: "center",
            }}
          >
            <Stack direction={"row"} alignItems={"center"}>
              <Typography sx={{ fontWeight: "bold", rotate: "-90deg" }}>
                No. of Users
              </Typography>
              <BarChart
                sx={{ marginLeft: "-30px" }}
                xAxis={[
                  {
                    id: "barCategories",
                    data: ["Admin", "Approver", "Creator", "Inspection"],
                    scaleType: "band",
                  },
                ]}
                series={[
                  {
                    data: [
                      dashboardStats?.users?.admin,
                      dashboardStats?.users?.Approver,
                      dashboardStats?.users?.Creator,
                      dashboardStats?.users?.Inpection,
                    ],
                    label: "Users",
                    color: "#675DF4",
                  },
                ]}
                width={400}
                height={300}
              />
            </Stack>
            <Typography sx={{ fontWeight: "bold" }}>Type of User</Typography>
          </Link>
        </Stack>
      )}
    </>
  );
};

export default APQPContent;
