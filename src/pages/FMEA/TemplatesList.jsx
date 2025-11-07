import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Avatar, Box, Button, Typography } from "@mui/material";

import MainTabs from "../../components/MainTabs";
import CommonTable from "../../components/CommonTable";
import BackgroundLetterAvatars from "../../components/Avatar";
import dayjs from "dayjs";
import { useDispatch, useSelector } from "react-redux";
import { fetchUserPermissions } from "../../Redux/features/permissionsSlice";
import { templateFMEAListRequest } from "../../Redux/features/TemplateSlice";
import Loader from "../../components/Loader";

const TemplatesList = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { userPermissionData } = useSelector((state) => state.permissions);
  const { fetchDataListFMEA, loading } = useSelector((state) => state.template);
  const [headerTemplate, setHeaderTemplate] = useState(null);
  const [rowsTemplates, setRowsTemplates] = useState(null);

  const locationURL = useLocation();

  useEffect(() => {
    dispatch(templateFMEAListRequest());
    dispatch(fetchUserPermissions());
    localStorage.setItem("FMEA_parent_id", "");
  }, [locationURL, dispatch]);

  useEffect(() => {
    if (userPermissionData.length > 0) {
      let headData = [
        {
          field: "title",
          headerName: "Title",
          width: 300,
          renderCell: (params) => (
            <Box className="d-flex flex-row align-items-center">
              {params.row.thumbnail ? (
                <Avatar alt={params.row.title} src={params.row.thumbnail} />
              ) : (
                <BackgroundLetterAvatars text={params.row.title} />
              )}
              <span className="ms-2">{params.row.title}</span>
            </Box>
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
                    (item) => item.name === "FMEA Start Inspection"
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
                      onClick={() =>
                        navigate(`/fmea-template/${params.row.sub_type}`)
                      }
                    >
                      Start Inspection
                    </Button>
                  )}
              </Box>
            </>
          ),
          sortable: false,
          filterable: false,
        },
      ];
      setHeaderTemplate(headData);

      const rowsdata = fetchDataListFMEA
        ?.map((template, index) => {
          const fullName =
            template?.user?.first_name + " " + template?.user?.last_name;
          return {
            id: template.id,
            key: index,
            title: template.title,
            createdBy: fullName,
            archive: template.archive,
            sub_type: template.sub_type,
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
  }, [userPermissionData, fetchDataListFMEA]);

  const templates = () =>
    loading ? (
      <Loader />
    ) : (
      <Box pt={5}>
        {headerTemplate && rowsTemplates && (
          <CommonTable
            columns={headerTemplate}
            rows={rowsTemplates}
            sortedDatesApply={false}
          />
        )}
      </Box>
    );

  return <MainTabs tabs={[{ label: "Templates", child: templates() }]} />;
};

export default TemplatesList;
