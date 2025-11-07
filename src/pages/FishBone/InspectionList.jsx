import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Box, Button } from "@mui/material";
import MainTabs from "../../components/MainTabs";
import CommonTable from "../../components/CommonTable";
import dayjs from "dayjs";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchFishBoneInspectionList,
  FetchReportFishBoneAction,
} from "../../Redux/features/InspectionSlice";
import Loader from "../../components/Loader";
import FilterInspection from "../../components/FiltersForInspection/FilterInspection";

const InspectionList = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { inspectionListLoading, inspectionList, currentUser } = useSelector(
    (state) => state.inspection
  );

  const HandleChange = (id) => {
    navigate(`/inspection-report-fishbone/${id}`);
    dispatch(FetchReportFishBoneAction(id));
  };

  const [data, setData] = useState([]);

  useEffect(() => {
    dispatch(fetchFishBoneInspectionList());
  }, []);

  const header = [
    {
      field: "inspection",
      headerName: "ID",
      width: 100,
      renderCell: (params) => <Box>{params.row.id}</Box>,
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
        return params.row.status == "started" &&
          params.row.createdByEmail === currentUser?.email ? (
          <Button
            sx={{
              padding: "8px 16px",
              color: "#675DF4",
              textTransform: "unset",
              borderRadius: "8px",
            }}
            onClick={() =>
              navigate(
                `/template-fishbone-resume/${params.row.template_id}/${params.row.id}`
              )
            }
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
            onClick={() => HandleChange(params.row.id)}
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
      <Box p={4} sx={{ margin: "auto" }}>
        <FilterInspection />
        <CommonTable columns={header} rows={data} sortedDatesApply={false} />
      </Box>
    );
  };

  return <MainTabs tabs={[{ label: "Inspections", child: inspections() }]} />;
};

export default InspectionList;
