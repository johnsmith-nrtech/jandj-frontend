import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Avatar, Box, Button, Typography, Stack } from "@mui/material";
import {
  ArchiveTemplate,
  DuplicateTemplate,
  UnArchiveTemplate,
} from "../../requests/services/template";
import MainTabs from "../../components/MainTabs";
import CommonTable from "../../components/CommonTable";
import CustomUserMenu from "../CustomUserMenu";
import BackgroundLetterAvatars from "../../components/Avatar";
import dayjs from "dayjs";
import { useDispatch, useSelector } from "react-redux";
import { fetchUserPermissions } from "../../Redux/features/permissionsSlice";
import { templateFishBoneListRequest } from "../../Redux/features/TemplateSlice";
import { createFiveWhysInspection } from "../../Redux/features/FiveWhysTemplate";
import Loader from "../../components/Loader";

const TemplatesList = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { userPermissionData } = useSelector((state) => state.permissions);
  const { fetchDataFishBone, loading } = useSelector((state) => state.template);

  const [archived, setArchived] = useState("");
  const [unarchived, setUnArchived] = useState("");
  const [duplicate, setDuplicate] = useState("");
  const [headerTemplate, setHeaderTemplate] = useState(null);
  const [rowsTemplates, setRowsTemplates] = useState(null);

  const locationURL = useLocation();

  useEffect(() => {
    dispatch(templateFishBoneListRequest());
    dispatch(fetchUserPermissions());
  }, [archived, unarchived, duplicate, locationURL, dispatch]);

  const headerArchive = [
    { field: "id", headerName: "ID", width: 50 },
    { field: "title", headerName: "Title", width: 300 },
    { field: "createdAt", headerName: "Published", width: 200 },
    { field: "createdBy", headerName: "Created By", width: 200 },
    { field: "updatedAt", headerName: "Last Edited", width: 200 },
    {
      field: "action",
      headerName: "Actions",
      width: 100,
      renderCell: (params) => (
        <>
          {
            <CustomUserMenu
              options={[
                {
                  key: "unarchive",
                  name: "Un Archive",
                  action: () =>
                    UnArchiveTemplate(params.row.id).then(() =>
                      setUnArchived(1)
                    ),
                },
              ]}
            />
          }
        </>
      ),
      sortable: false,
      filterable: false,
      searchable: false,
    },
  ];

  const setOptionData = (params) => {
    const customUserMenuOptions = [];

    // if (
    //   userPermissionData &&
    //   userPermissionData.find((item) => item.name === "FIsh Bone Edit Template")
    // ) {
    //   customUserMenuOptions.push({
    //     key: "edit",
    //     name: "Edit Template",
    //     action: () => handleStartInspection(params.row.id, "edit"),
    //   });
    // }

    if (
      userPermissionData &&
      userPermissionData.find(
        (item) => item.name === "Fish Bone Duplicate Template"
      )
    ) {
      customUserMenuOptions.push({
        key: "duplicate",
        name: "Duplicate",
        action: () =>
          DuplicateTemplate(params.row.id).then(() => setDuplicate(1)),
      });
    }

    if (
      userPermissionData &&
      userPermissionData.find(
        (item) => item.name === "Fish Bone Archive Template"
      )
    ) {
      customUserMenuOptions.push({
        key: "archive",
        name: "Archive",
        action: () => ArchiveTemplate(params.row.id).then(() => setArchived(1)),
      });
    }

    return (
      customUserMenuOptions.length > 0 && (
        <CustomUserMenu options={customUserMenuOptions} />
      )
    );
  };

  const rowsArchives = fetchDataFishBone
    ?.map((template, index) => {
      const fullName =
        template?.user?.first_name + " " + template?.user?.last_name;
      return {
        id: template.id,
        key: index,
        title: template.title,
        createdBy: fullName,
        archive: template.archive,
        createdAt: (
          <Box>
            <Typography variant="body2">
              {dayjs(template.created_at).format("hh:mm A")}
            </Typography>
            <Typography variant="body2">
              {dayjs(template.created_at).format("D MMM YYYY")}
            </Typography>
          </Box>
        ),
        updatedAt: (
          <Box>
            <Typography variant="body2">
              {dayjs(template.updated_at).format("hh:mm A")}
            </Typography>
            <Typography variant="body2">
              {dayjs(template.updated_at).format("D MMM YYYY")}
            </Typography>
          </Box>
        ),
      };
    })
    .filter((t) => t && t.archive == 1);

  useEffect(() => {
    if (userPermissionData.length > 0) {
      let headData = [
        { field: "id", headerName: "ID", width: 50 },
        {
          field: "title",
          headerName: "Title",
          width: 300,
          renderCell: (params) => (
            <Stack direction="row" alignItems={"center"}>
              {params.row.thumbnail ? (
                <Avatar alt={params.row.title} src={params.row.thumbnail} />
              ) : (
                <BackgroundLetterAvatars text={params.row.title} />
              )}
              <span className="ms-2">{params.row.title}</span>
            </Stack>
          ),
        },
        { field: "createdAt", headerName: "Published Date", width: 200 },
        { field: "createdBy", headerName: "Created By", width: 200 },
        { field: "updatedAt", headerName: "Last Edited", width: 200 },
        {
          field: "action",
          headerName: "Actions",
          width: 220,
          renderCell: (params) => (
            <>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "end",
                }}
              >
                {userPermissionData &&
                  !!userPermissionData.find(
                    (item) => item.name === "Fish Bone Start Inspection"
                  ) && (
                    <Button
                      sx={{
                        textTransform: "none",
                        color: "#4740D4",
                        backgroundColor: "#FFFFFF",
                        borderRadius: "8px",
                        border: "1px solid #BFC6D4",
                        padding: "8px 16px",
                      }}
                      onClick={() => handleStartInspection(params.row.id)}
                    >
                      Start Inspection
                    </Button>
                  )}
                {setOptionData(params)}
              </Box>
            </>
          ),
          sortable: false,
          filterable: false,
        },
      ];
      setHeaderTemplate(headData);

      const rowsdata = fetchDataFishBone
        ?.map((template, index) => {
          const fullName =
            template?.user?.first_name + " " + template?.user?.last_name;
          return {
            id: template.id,
            key: index,
            title: template.title,
            createdBy: fullName,
            archive: template.archive,
            createdAt: (
              <Box>
                <Typography variant="body2">
                  {dayjs(template.created_at).format("hh:mm A")}
                </Typography>
                <Typography variant="body2">
                  {dayjs(template.created_at).format("D MMM YYYY")}
                </Typography>
              </Box>
            ),
            updatedAt: (
              <Box>
                <Typography variant="body2">
                  {dayjs(template.updated_at).format("hh:mm A")}
                </Typography>
                <Typography variant="body2">
                  {dayjs(template.updated_at).format("D MMM YYYY")}
                </Typography>
              </Box>
            ),
          };
        })
        .filter((t) => t && t.archive !== 1);

      setRowsTemplates(rowsdata);
    }
  }, [userPermissionData, fetchDataFishBone]);

  const handleStartInspection = (id) => {
    dispatch(createFiveWhysInspection(id));
    navigate(`/template-fishbone/${id}`);
  };

  const templates = () =>
    loading ? (
      <Loader />
    ) : (
      <Box>
        {userPermissionData &&
          !!userPermissionData.find(
            (item) => item.name === "Fish Bone Create Template"
          ) && (
            <Box sx={{ marginBottom: "20px", textAlign: "right" }}>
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
                onClick={() => navigate("/template-create-fishbone")}
              >
                + Create
              </Button>
            </Box>
          )}

        {headerTemplate && rowsTemplates && (
          <CommonTable
            columns={headerTemplate}
            rows={rowsTemplates}
            sortedDatesApply={false}
          />
        )}
      </Box>
    );

  const archives = () => (
    <Box className="inspection-list-Fish Bone">
      <Box sx={{ marginBottom: "20px", textAlign: "right" }}></Box>
      <CommonTable columns={headerArchive} rows={rowsArchives}></CommonTable>
    </Box>
  );

  return (
    <MainTabs
      tabs={[
        { label: "Templates", child: templates() },
        { label: "Archives", child: archives() },
      ]}
    />
  );
};

export default TemplatesList;
