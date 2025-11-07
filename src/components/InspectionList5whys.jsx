import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Box, Button } from "@mui/material";
import MainTabs from "../components/MainTabs";
import CommonTable from "./CommonTable";
import dayjs from "dayjs";
import { useDispatch, useSelector } from "react-redux";
import {
  //   fetchAPQPInspectionList,
  fetch5WhyInspectionList,
} from "../Redux/features/InspectionSlice";
import Loader from "./Loader";
import { createFiveWhysInspection } from "../Redux/features/FiveWhysTemplate";
import FilterInspection from "./FiltersForInspection/FilterInspection";

const InspectionList5whys = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const locationURL = useLocation();

  const { inspectionListLoading, inspectionList, currentUser } = useSelector(
    (state) => state.inspection
  );
  // console.log("inspectionList=>>>>==>>+=>>>", inspectionList);

  const [data, setData] = useState([]);

  useEffect(() => {
    dispatch(fetch5WhyInspectionList());
  }, [locationURL]);

  const handleButtonClick = (inspection, type) => {
    type == "report"
      ? navigate(`/inspection-report-5whys/${inspection.id}`)
      : navigate(
          `/template-5whys-resume/${inspection.template_id}/${inspection.id}`
        );
  };

  const header = [
    {
      field: "inspection",
      headerName: "ID",
      width: 150,
      renderCell: (params) => (
        <Box>
          <Box className="d-flex">{params.row.id}</Box>
        </Box>
      ),
    },
    { field: "templateName", headerName: "Template Name", width: 180 },
    { field: "conducted", headerName: "Conducted Date", width: 150 },
    { field: "createdBy", headerName: "Created By", width: 150 },
    { field: "status", headerName: "Report", width: 150 },
    { field: "approved_status", headerName: "Status", width: 150 },
    {
      field: "action",
      headerName: "Actions",
      width: 160,
      renderCell: (params) => {
        // (console.log("params",params))
        return params.row.status == "started" &&
          params.row.createdByEmail === currentUser?.email ? (
          <Button
            sx={{
              padding: "8px 16px",
              color: "#675DF4",
              textTransform: "unset",
              borderRadius: "8px",
            }}
            onClick={() => handleButtonClick(params.row, "resume")}
          >
            Continue
          </Button>
        ) : (
          <Button
            sx={{
              padding: "8px 16px",
              color: "#675DF4",
              textTransform: "unset",
              borderRadius: "8px",
            }}
            onClick={() => handleButtonClick(params.row, "report")}
          >
            View Report {params.new}
          </Button>
        );
      },
      sortable: false,
      filterable: false,
    },
  ];

  useEffect(() => {
    if (inspectionList) {
      const rows = inspectionList?.map((inspection, index) => ({
        id: inspection.id,
        template_id: inspection.template_id,
        templateName: inspection?.template?.title
          ? inspection.template?.title
          : "",
        key: index,
        title: inspection.answers[0]?.answer || "",
        description: inspection.template?.description
          ? inspection.template?.description
          : "",
        createdBy:
          inspection.conducted_user.first_name +
          " " +
          inspection.conducted_user.last_name,
        status: inspection.status,
        approved_status:
          inspection.approved_status === 0
            ? "Submission Pending"
            : inspection.approved_status === 1
            ? "Approved"
            : "Rejected",
        attempt: inspection.attempt,
        completed:
          inspection.completed_on !== "0000-00-00 00:00:00"
            ? dayjs(inspection.completed_on).format("D MMM YYYY")
            : "n/a",
        conducted: inspection.conducted_on
          ? dayjs(inspection.conducted_on).format("D MMM YYYY")
          : "n/a",
        manager: inspection.answers[1]?.answer
          ? dayjs(inspection.answers[1]?.answer).format("D MMM YYYY")
          : "Untitled",
        createdByEmail: inspection.conducted_user.email,
      }));
      setData(rows.reverse());
    }
  }, [inspectionList]);

  const inspections = () => {
    return inspectionListLoading ? (
      <Loader />
    ) : (
      <Box className="container apqp-container">
        <Box py={4} sx={{ margin: "auto" }}>
          <FilterInspection />
          <CommonTable columns={header} rows={data} sortedDatesApply={false} />
        </Box>
      </Box>
    );
  };

  return <MainTabs tabs={[{ label: "Inspections", child: inspections() }]} />;
};

export default InspectionList5whys;
