import { useState, useEffect } from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { Box, Button, Typography } from "@mui/material";
import CommonTable from "../../components/CommonTable";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import MainTabs from "../../components/MainTabs";
import dayjs from "dayjs";

import useDeleteConfirmation from "../../hooks/useDeleteConfirmation";
import DeleteConfirmationDialog from "../../components/DeleteConfirmationModal";
import { useDispatch, useSelector } from "react-redux";
import Loader from "../../components/Loader";
import {
  APQPScheduleList,
  FiveWhysScheduleList,
  FishBoneScheduleList,
  FMEAScheduleList,
  deleteSchedule,
} from "../../Redux/features/ScheduleSlice";

const ScheduleList = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [data, setData] = useState([]);
  const locationURL = useLocation();

  const { scheduleListLoader, scheduleList, deleteScheduleloading } =
    useSelector((state) => state.schedule);

  const fetchSchedules = async () => {
    try {
      if (locationURL.pathname === "/schedules") {
        dispatch(APQPScheduleList());
      } else if (locationURL.pathname === "/schedules-5whys") {
        dispatch(FiveWhysScheduleList());
      } else if (locationURL.pathname === "/schedules-fishbone") {
        dispatch(FishBoneScheduleList());
      } else if (locationURL.pathname === "/schedules-fmea") {
        dispatch(FMEAScheduleList());
      }
    } catch (error) {
      console.error("Error fetching schedule data", error);
    }
  };

  useEffect(() => {
    fetchSchedules();
  }, [locationURL]);

  const handleUpdate = (id) => {
    if (locationURL.pathname === "/schedules") {
      navigate(`/schedule-edit/${id}`);
    } else if (locationURL.pathname === "/schedules-5whys") {
      navigate(`/schedule-edit-5whys/${id}`);
    } else if (locationURL.pathname === "/schedules-fishbone") {
      navigate(`/schedule-edit-fishbone/${id}`);
    } else if (locationURL.pathname === "/schedules-fmea") {
      navigate(`/schedule-edit-fmea/${id}`);
    }
  };

  const handleDelete = async ({ id }) => {
    try {
      await dispatch(deleteSchedule(id)).unwrap();
      fetchSchedules();
    } catch (error) {
      console.error(error);
    }
  };

  const {
    isOpen,
    openConfirmation,
    closeConfirmation,
    confirmDelete,
    itemToDelete,
  } = useDeleteConfirmation(handleDelete);

  const header = [
    { field: "title", headerName: "Title", width: 180, sortable: false },
    {
      field: "assigned_by_data",
      headerName: "Assigned by",
      width: 200,
      sortable: false,
    },
    {
      field: "user_assgin_schedule",
      headerName: "Assigned to",
      width: 200,
      sortable: false,
    },
    { field: "status", headerName: "Status", width: 200, sortable: false },
    {
      field: "how_often_start",
      headerName: "Start Date",
      width: 200,
      sortable: false,
    },
    {
      field: "how_often_end",
      headerName: "End Date",
      width: 200,
      sortable: false,
    },
    {
      field: "action",
      headerName: "Actions",
      width: 160,
      sortable: false,
      renderCell: (params) => (
        <Box sx={{ display: "flex", gap: "0 8px" }}>
          <Button
            sx={{ color: "#4740D4" }}
            onClick={() => handleUpdate(params?.row?.id)}
          >
            <EditIcon fontSize="small" />
          </Button>
          <Button
            sx={{ color: "#C62F35" }}
            onClick={() => openConfirmation({ id: params?.row?.id })}
          >
            <DeleteIcon fontSize="small" />
          </Button>
        </Box>
      ),
    },
  ];

  const getName = (data) => {
    // console.log(data);
    if (!data || !Array.isArray(data)) {
      return "";
    }

    return data
      .map((data) => {
        if (data && data.first_name && data.last_name) {
          return `${data.first_name} ${data.last_name}`;
        } else {
          return "";
        }
      })
      .join(", ");
  };

  useEffect(() => {
    const rows = scheduleList?.map((schedule) => {
      const assignedByFirstName = schedule?.assigned_by_data?.first_name ?? "";
      const assignedByLastName = schedule?.assigned_by_data?.last_name ?? "";
      const startDate = JSON.parse(schedule?.how_often_value)?.starts.replace(
        " GMT",
        ""
      );
      const endDate = JSON.parse(schedule?.how_often_value)?.ends.replace(
        " GMT",
        ""
      );
      return {
        id: schedule.id,
        title: schedule.title,
        assigned_by_data: `${assignedByFirstName} ${assignedByLastName}`,
        template_id: schedule.template_id,

        user_assgin_schedule: getName(schedule?.UserAssginSchedule),
        status: schedule.status > 0 ? "Active" : "Passive",
        how_often_start: (
          <Box>
            <Typography variant="body2">
              {dayjs(startDate).format("hh:mm A")}
            </Typography>
            <Typography variant="body2">
              {dayjs(startDate).format("D MMM YYYY")}
            </Typography>
          </Box>
        ),
        how_often_end: (
          <Box>
            <Typography variant="body2">
              {dayjs(endDate).format("hh:mm A")}
            </Typography>
            <Typography variant="body2">
              {dayjs(endDate).format("D MMM YYYY")}
            </Typography>
          </Box>
        ),
      };
    });

    setData(rows);
  }, [scheduleList]);

  const loc = useLocation();
  // console.log(data);
  return (
    <>
      <DeleteConfirmationDialog
        isOpen={isOpen}
        onClose={closeConfirmation}
        onConfirm={confirmDelete}
        item={itemToDelete}
        isLoading={deleteScheduleloading}
      />
      <Box className="p-4 inspection-list-apqp" sx={{ margin: "auto" }}>
        <MainTabs tabs={[{ label: "schedules" }]} />
        <Box sx={{ display: "flex", justifyContent: "flex-end" }} mb={2}>
          <NavLink
            to={
              loc.pathname === "/schedules"
                ? "/schedule-create"
                : loc.pathname === "/schedules-5whys"
                ? "/schedule-create-5whys"
                : loc.pathname === "/schedules-fishbone"
                ? "/schedule-create-fishbone"
                : "/schedule-create-fmea"
            }
          >
            <Button
              sx={{
                backgroundColor: "#675DF4",
                padding: "8px 16px",
                color: "#FFFFFF",
                textTransform: "unset",
                borderRadius: "8px",
                "&:hover": {
                  backgroundColor: "#7470F5",
                },
                mt: "20px",
              }}
            >
              + Schedule Inspections
            </Button>
          </NavLink>
        </Box>
        {scheduleListLoader ? (
          <Loader />
        ) : (
          <CommonTable columns={header} rows={data} sortedDatesApply={false} />
        )}
      </Box>
    </>
  );
};

export default ScheduleList;
