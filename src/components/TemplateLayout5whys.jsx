/* eslint-disable no-unused-vars */
/* eslint-disable react/prop-types */
import { useState, useEffect } from "react";
import { Button, Stack } from "@mui/material";
import Box from "@mui/system/Box";
import Grid from "@mui/system/Unstable_Grid";
import NavigationTop from "./NavigationTop";
import { PDFDownloadLink, PDFViewer } from "@react-pdf/renderer";
import PDFfile from "./PDFfile";
import { LoadingButton } from "@mui/lab";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import {
  InspectionUpdate,
  SaveTemplate,
  saveUncomepleted,
} from "../requests/services/template";
import { useDispatch, useSelector } from "react-redux";
import {
  inspectionApproveRejectRequest,
  inspectionReportRequest,
  FetchReport5why,
} from "../Redux/features/InspectionSlice";
import InspectionReportPDF from "./InspectionReportPDF";
import {
  clearChildQuestions,
  clearData,
} from "../Redux/features/FiveWhysTemplate";

const TemplateLayout5whys = ({
  showPage = { start: 0, end: 1 },
  pageIncluded = false,
  children,
  data = [],
  onClose = () => {},
  showSaveClose = false,
  showClose = true,
  type = "template",
  answers,
  questions,
  setShowPage,
  userInfo,
  createdAt,
  reason,
  approved_status,
  report_id,
  fetchData,
  fetchdata5Why,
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

  useEffect(() => {
    if (userPermissionData) {
      if (locationURL.pathname === `/inspection-report/${parameter}`) {
        const hasPermission = !!userPermissionData.find(
          (item) => item.name === "5Why Inspection Approval"
        );
        setPermissionName(hasPermission);
      } else {
        const hasPermission = !!userPermissionData.find(
          (item) => item.name === "5Why Inspection Approval"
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
        localStorage.setItem("questionArray", JSON.stringify({}));
        await saveUncomepleted({
          inspection_id: inspection?.id,
          template_id: parameter,
          reason: reason,
          questions: retrievedDataJSON,
        });
      }
      localStorage.setItem("questionArray", JSON.stringify({}));
      navigate("/templates-5whys");
      dispatch(clearChildQuestions());
      dispatch(clearData());
      // console.log("ok");
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const inspectionApproveRejected = async ({ report_id, status }) => {
    setApproveStatus(status);
    dispatch(inspectionApproveRejectRequest({ report_id, status }))
      .then(() => {
        dispatch(inspectionReportRequest(report_id));
        // dispatch(FetchReport5why(report_id));
      })
      .catch((error) => {
        console.error("Error:", error);
      });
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
                      showPage={showPage}
                      pageIncluded={pageIncluded}
                      setShowPage={setShowPage}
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
                  <Box sx={{ display: "flex", margin: "0 auto" }}>
                    <NavigationTop
                      data={data}
                      showPage={showPage}
                      pageIncluded={pageIncluded}
                      setShowPage={setShowPage}
                      nested={false}
                    />
                  </Box>

                  <PDFDownloadLink
                    document={
                      <PDFfile
                        answersData={data}
                        myAnswers={answers}
                        userInfo={userInfo}
                        reason={reason}
                        createdBy={createdAt}
                        fetchData={fetchData}
                      />
                    }
                    fileName={"Report.pdf"}
                  >
                    {({ loading }) => (
                      <Button
                        disabled={loading}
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
                        {loading ? "Loading..." : "Save as PDF"}
                      </Button>
                    )}
                  </PDFDownloadLink>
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

              {type == "5whyPDF" && (
                <>
                  <PDFDownloadLink
                    document={
                      <InspectionReportPDF
                        questions={questions}
                        answers={answers}
                        userInfo={userInfo}
                        reason={reason}
                        createdBy={createdAt}
                        type={"5whyPDF"}
                        fetchdata5Why={fetchdata5Why}
                      />
                    }
                    fileName={"Report-5why.pdf"}
                  >
                    {({ loading }) => (
                      <Button
                        disabled={loading}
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
                        {loading ? "Loading..." : "Save as PDF"}
                      </Button>
                    )}
                  </PDFDownloadLink>
                </>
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

export default TemplateLayout5whys;
