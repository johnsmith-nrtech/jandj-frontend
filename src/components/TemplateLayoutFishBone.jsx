/* eslint-disable react/prop-types */
import { useState, useEffect } from "react";
import { Button, Stack } from "@mui/material";
import Box from "@mui/system/Box";
import Grid from "@mui/system/Unstable_Grid";
import NavigationTop from "./NavigationTop";
import { LoadingButton } from "@mui/lab";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import {
  InspectionUpdate,
  saveUncomepleted,
} from "../requests/services/template";
import { useDispatch, useSelector } from "react-redux";
import {
  inspectionApproveRejectRequest,
  FetchReportFishBoneAction,
} from "../Redux/features/InspectionSlice";
const TemplateLayoutFishBone = ({
  pageIncluded = false,
  children,
  data = [],
  onClose = () => {},
  showSaveClose = false,
  showClose = true,
  type = "template",
  reason,
  approved_status,
  report_id,

  pdfFunc,
}) => {
  const dispatch = useDispatch();
  const { parameter, inspectionId } = useParams();
  const { userPermissionData } = useSelector((state) => state.permissions);
  const { approveRejectLoading } = useSelector((state) => state.inspection);
  const [approveStatus, setApproveStatus] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [permissionName, setPermissionName] = useState(null);
  const locationURL = useLocation();
  const navigate = useNavigate();
  const inspection = useSelector(
    (state) => state?.fivewhystartinspection?.data?.data
  );

  // console.log("inspection+++++====>>>>>>>", inspection?.id);
  useEffect(() => {
    if (userPermissionData) {
      if (locationURL.pathname === `/inspection-report/${parameter}`) {
        const hasPermission = !!userPermissionData.find(
          (item) => item.name === "Fish Bone Inspection Approval"
        );
        setPermissionName(hasPermission);
      } else {
        const hasPermission = !!userPermissionData.find(
          (item) => item.name === "Fish Bone Inspection Approval"
        );
        setPermissionName(hasPermission);
      }
    }
  }, [userPermissionData]);

  const saveData = async () => {
    setIsLoading(true);
    try {
      const retrievedArray = localStorage.getItem("questionArray");
      const retrievedDataJSON = JSON.parse(retrievedArray);

      if (inspectionId) {
        await InspectionUpdate({
          inspection_id: inspectionId,
          template_id: parameter,
          reason: reason,
          questions: retrievedDataJSON,
        });
      } else {
        await saveUncomepleted({
          template_id: parameter,
          inspection_id: inspection?.id,
          reason: reason,
          questions: retrievedDataJSON,
        });
      }
      localStorage.setItem("questionArray", JSON.stringify({}));
      navigate("/fish-bone");

      console.log("ok");
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const inspectionApproveRejected = async ({ report_id, status }) => {
    setApproveStatus(status);
    await dispatch(
      inspectionApproveRejectRequest({ report_id, status })
    ).unwrap();
    dispatch(FetchReportFishBoneAction(report_id));
  };

  return (
    <>
      <Box sx={{ flexGrow: 1, backgroundColor: "#E9EEF6" }}>
        <Grid
          container
          spacing={0}
          sx={{ flexDirection: "column", flexGrow: 1 }}
        >
          <Box
            sx={{
              width: "100%",
              backgroundColor: "white",
              padding: "8px",
              zIndex: 1,
              boxShadow: "0px 0px 2px rgba(0, 0, 0, 0.08)",
            }}
            position={"sticky"}
            top={0}
          >
            <Stack
              direction={"row"}
              justifyContent={showSaveClose ? "space-between" : "right"}
              gap={2}
            >
              {showSaveClose && (
                <>
                  <Box sx={{ display: "flex", margin: "0 auto" }}>
                    <NavigationTop
                      data={data}
                      pageIncluded={pageIncluded}
                      nested={false}
                    />
                  </Box>

                  <Box>
                    <LoadingButton
                      loading={isLoading}
                      onClick={saveData}
                      variant="contained"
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
                    >
                      Save
                    </LoadingButton>
                  </Box>
                </>
              )}
              {type == "report" && (
                <>
                  <Button
                    onClick={pdfFunc}
                    // disabled={loading}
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
                  >
                    Save as PDF
                  </Button>
                </>
              )}
              {permissionName && approved_status === 0 && (
                <Stack direction={"row"} alignItems={"center"} gap={2}>
                  <LoadingButton
                    loading={approveStatus === 1 && approveRejectLoading}
                    onClick={() =>
                      inspectionApproveRejected({
                        report_id,
                        status: 1,
                      })
                    }
                    disabled={approveStatus === 2}
                    variant="contained"
                    color="success"
                    sx={{
                      padding: "8px 16px",
                      textTransform: "unset",
                      borderRadius: "8px",
                    }}
                  >
                    Approve
                  </LoadingButton>
                  <LoadingButton
                    loading={approveStatus === 2 && approveRejectLoading}
                    onClick={() =>
                      inspectionApproveRejected({
                        report_id,
                        status: 2,
                      })
                    }
                    disabled={approveStatus === 1}
                    variant="contained"
                    color="error"
                    sx={{
                      padding: "8px 16px",
                      textTransform: "unset",
                      borderRadius: "8px",
                    }}
                  >
                    Reject
                  </LoadingButton>
                </Stack>
              )}

              {showClose && (
                <Box>
                  <Button
                    onClick={onClose}
                    sx={{
                      padding: "8px 16px",
                      color: "#675DF4",
                      backgroundColor: "#FFFFFF",
                      textTransform: "unset",
                      borderRadius: "8px",
                    }}
                  >
                    Close
                  </Button>
                </Box>
              )}
            </Stack>
          </Box>

          <Grid mt={3}>{children}</Grid>
        </Grid>
      </Box>
    </>
  );
};

export default TemplateLayoutFishBone;
