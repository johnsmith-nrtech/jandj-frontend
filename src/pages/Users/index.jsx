import { useState, useEffect } from "react";
import { NavLink, useNavigate } from "react-router-dom";

import { Box, Button, Typography } from "@mui/material";

import CommonTable from "../../components/CommonTable";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import dayjs from "dayjs";
import Loader from "../../components/Loader";
import useDeleteConfirmation from "../../hooks/useDeleteConfirmation";
import DeleteConfirmationDialog from "../../components/DeleteConfirmationModal";
import { useDispatch, useSelector } from "react-redux";
import {
  userDeleteApi,
  allUsersDataApi,
} from "../../Redux/features/UsersSlice";

const UsersList = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [data, setData] = useState([]);
  const { usersData, usersDataLoading, userDeleteloading } = useSelector(
    (state) => state.user
  );

  const fetchData = async () => {
    await dispatch(allUsersDataApi()).unwrap();
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleUpdate = (id) => {
    navigate(`/user-edit/${id}`);
  };

  const handleDelete = async ({ id }) => {
    try {
      await dispatch(userDeleteApi(id));
      fetchData();
    } catch (error) {
      console.error("Error:", error);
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
    {
      field: "first_name",
      headerName: "First Name",
      width: 180,
    },
    { field: "last_name", headerName: "Last Name", width: 200 },
    { field: "email", headerName: "Email", width: 150 },
    { field: "created_at", headerName: "Created At", width: 150 },
    { field: "role", headerName: "Role", width: 150 },
    {
      field: "action",
      headerName: "Actions",
      width: 160,
      renderCell: (params) => (
        <Box sx={{ display: "flex", gap: "0 8px" }}>
          <Button
            sx={{ color: "#4740D4" }}
            onClick={() => handleUpdate(params.row.id)}
          >
            <EditIcon fontSize="small" />
          </Button>
          <Button
            sx={{ color: "#C62F35" }}
            onClick={() => openConfirmation({ id: params.row.id })}
          >
            <DeleteIcon fontSize="small" />
          </Button>
        </Box>
      ),
      sortable: false,
      filterable: false,
    },
  ];

  useEffect(() => {
    const rows = usersData?.map((user, index) => ({
      id: user.id,
      first_name: user.first_name,
      last_name: user.last_name,
      email: user.email,
      key: index,
      created_at: (
        <Box>
          <Typography variant="body2">
            {dayjs(user.created_at).format("hh:mm A")}
          </Typography>
          <Typography variant="body2">
            {dayjs(user.created_at).format("D MMM YYYY")}
          </Typography>
        </Box>
      ),
      role: user.roles.length > 0 ? user.roles[0].name : "",
    }));
    setData(rows);
  }, [usersData]);

  return (
    <>
      <DeleteConfirmationDialog
        isOpen={isOpen}
        onClose={closeConfirmation}
        onConfirm={confirmDelete}
        item={itemToDelete}
        isLoading={userDeleteloading}
      />
      <Box className="container apqp-container">
        <Box
          className="col-lg-12 col-md-12 col-sm-12 col-xl-12 py-4 inspection-list-apqp"
          sx={{ margin: "auto" }}
        >
          <Box sx={{ display: "flex", justifyContent: "right" }}>
            <NavLink to={"/user-create"}>
              <Button
                sx={{
                  backgroundColor: "#675DF4",
                  padding: "8px 16px",
                  color: "#FFFFFF",
                  textTransform: "unset",
                  borderRadius: "8px",
                  marginBottom: "10px",
                  "&:hover": {
                    backgroundColor: "#7470F5",
                  },
                }}
              >
                + Add users
              </Button>
            </NavLink>
          </Box>
          {usersDataLoading ? (
            <Loader />
          ) : (
            <CommonTable
              columns={header}
              rows={data}
              sortedDatesApply={false}
            />
          )}
        </Box>
      </Box>
    </>
  );
};

export default UsersList;
