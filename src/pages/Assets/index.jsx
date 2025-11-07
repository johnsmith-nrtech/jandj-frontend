import { useEffect } from "react";
import { Box, Avatar, Button, Stack, Typography } from "@mui/material";
import { useNavigate, Link } from "react-router-dom";
import CommonTable from "../../components/CommonTable";
import BackgroundLetterAvatars from "../../components/Avatar";
import CustomUserMenu from "../CustomUserMenu";
import BaseUrl from "../../requests/api";
import Loader from "../../components/Loader";
import { useDispatch, useSelector } from "react-redux";
import { assetsIndex, assetDelete } from "../../Redux/features/AssetsSlice";
import dayjs from "dayjs";
import useDeleteConfirmation from "../../hooks/useDeleteConfirmation";
import DeleteConfirmationDialog from "../../components/DeleteConfirmationModal";

const Assets = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { assetsData, loading, loadingDelete } = useSelector(
    (state) => state.assets
  );

  const fetchData = async () => {
    try {
      dispatch(assetsIndex());
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // delete
  const hanldeDeleteAsset = async ({ id }) => {
    try {
      await dispatch(assetDelete(id)).unwrap();
      fetchData();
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
  } = useDeleteConfirmation(hanldeDeleteAsset);

  // const handleButtonClick = (id, type = "start") => {
  //   type == "start"
  //     ? navigate(`/template/${id}`)
  //     : navigate(`/template-edit/${id}`);
  // };

  const headerTemplate = [
    {
      field: "image",
      headerName: "",
      width: 70,
      renderCell: (params) => (
        <div className="d-flex flex-row align-items-center justify-content-center">
          {params?.row?.image && params?.row?.image !== null ? (
            <Avatar
              alt={params.row.name}
              src={`${BaseUrl}/${params?.row?.image}`}
            />
          ) : (
            <BackgroundLetterAvatars text={params.row.name} />
          )}
        </div>
      ),
    },

    {
      field: "id",
      headerName: "Unique ID",
      width: 150,
      renderCell: (params) => (
        <div className="d-flex flex-row align-items-center">
          {/* {console.log("paramsparams",params)} */}
          <span className="ms-2">{params.row.id}</span>
        </div>
      ),
    },
    {
      field: "name",
      headerName: "Display Name",
      width: 200,
      renderCell: (params) => (
        <Link to={`edit/${params.row.id}`}> {params.row.name} </Link>
      ),
    },
    { field: "type", headerName: "Type", width: 200 },
    {
      field: "created_at",
      headerName: "Created At",
      width: 10,
      border: "10px solid",
      renderCell: (params) => (
        <Box>
          <Typography variant="body2">
            {dayjs(params.row.created_at).format("hh:mm A")}
          </Typography>
          <Typography variant="body2">
            {dayjs(params.row.created_at).format("D MMM YYYY")}
          </Typography>
        </Box>
      ),
    },
    {
      field: "",
      headerName: "",
      width: 10,
      border: "5px solid",
      renderCell: (params) => (
        <Stack style={{}} direction={"row"} justifyContent={"space-between"}>
          {/* <Button
            sx={{
              textTransform: "none",
              color: "#4740D4",
              backgroundColor: "#FFFFFF",
              borderRadius: "8px",
              border: "1px solid #BFC6D4",
              padding: "8px 16px",
            }}
            onClick={() => handleButtonClick(params.row.id)}
          >
            Start Inspection
          </Button> */}
          {
            <CustomUserMenu
              className={"d-inline"}
              options={[
                {
                  key: "edit",
                  name: "Edit",
                  action: () => navigate(`edit/${params.row.id}`),
                },
                {
                  key: "Delete",
                  name: "Delete",
                  action: () => openConfirmation({ id: params?.row?.id }),
                },
              ]}
            />
          }
        </Stack>
      ),
      sortable: false,
      filterable: false,
    },
  ];

  return (
    <Box className="container" sx={{ width: "100%" }}>
      <DeleteConfirmationDialog
        isOpen={isOpen}
        onClose={closeConfirmation}
        onConfirm={confirmDelete}
        item={itemToDelete}
        isLoading={loadingDelete}
      />
      <Stack
        padding={4}
        direction={"row"}
        justifyContent={"space-between"}
        alignItems={"center"}
        style={{ marginBottom: "20px" }}
      >
        <Typography
          sx={{
            fontSize: "25px",
            mt: "20px",
            fontWeight: "bold",
            mb: "20PX",
            ml: "5px",
          }}
        >
          Assets
        </Typography>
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
          }}
          onClick={() => navigate(`add`)}
        >
          + Add Assets
        </Button>
      </Stack>
      {loading ? (
        <Loader />
      ) : (
        <CommonTable columns={headerTemplate} rows={assetsData} />
      )}
    </Box>
  );
};

export default Assets;
