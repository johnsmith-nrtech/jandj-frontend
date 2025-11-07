import { useEffect } from "react";
import { Box, Container, Stack, Typography } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import TemplateLayoutFishBone from "../../components/TemplateLayoutFishBone";
import { useNavigate, useParams } from "react-router-dom";
import dayjs from "dayjs";
import FishBoneDiagram from "../../components/FishBoneDiagram";
import TemplateLogo from "../../assets/imgs/jnj-logo.png";
import { FetchReportFishBoneAction } from "../../Redux/features/InspectionSlice";
import { usePDF } from "react-to-pdf";

const InspectionReport = () => {
  const navigate = useNavigate();
  const { parameter } = useParams();
  const dispatch = useDispatch();
  const { toPDF, targetRef } = usePDF({ filename: "report.pdf" });
  const { fetchdataFishBone, fetchdataFishBoneLoading } = useSelector(
    (state) => state.inspection
  );

  // const printCanvas1 = () => {
  //   const dataUrl = document.getElementById("myCanvas").toDataURL();
  //   const printWin = window.open("", "", "width=600,height=440");

  //   if (!printWin) {
  //     // Handle case where popup window could not be opened
  //     console.error("Failed to open print window");
  //     return;
  //   }

  //   printWin.document.write(`
  //     <!DOCTYPE html>
  //     <html>
  //     <head>
  //       <title>Print canvas</title>
  //     </head>
  //     <body>
  //       <img src="${dataUrl}">
  //     </body>
  //     </html>
  //   `);

  //   printWin.document.addEventListener(
  //     "load",
  //     () => {
  //       printWin.focus();
  //       printWin.print();
  //       printWin.document.close();
  //       printWin.close();
  //     },
  //     true
  //   );
  // };

  useEffect(() => {
    dispatch(FetchReportFishBoneAction(parameter));
  }, [parameter, dispatch]);

  return fetchdataFishBoneLoading ? (
    <Stack
      direction={"row"}
      justifyContent={"center"}
      alignItems={"center"}
      sx={{ width: "100%", height: "100vh" }}
    >
      <img src={TemplateLogo} alt="Logo" width="250" />
    </Stack>
  ) : (
    <>
      <TemplateLayoutFishBone
        onClose={() => navigate("/inspections-fishbone")}
        type="report"
        data={fetchdataFishBone?.pages}
        userInfo={fetchdataFishBone?.user}
        fetchData={fetchdataFishBone}
        createdAt={
          dayjs(fetchdataFishBone?.createdAt).format("D MMM YYYY") +
          dayjs(fetchdataFishBone?.createdAt).format("hh:mm A")
        }
        reason={fetchdataFishBone?.reason}
        approved_status={fetchdataFishBone?.approved_status}
        report_id={parameter}
        pdfFunc={() => toPDF()}
        dataPdf={fetchdataFishBone?.ouput_array1_data}
      >
        <Container>
          <div className={"row"}>
            <Stack
              className={"col-md-12"}
              direction={"row"}
              justifyContent={"space-between"}
              textTransform={"uppercase"}
              pb={2}
            >
              <Box
                sx={{
                  padding: "5px 7px",
                  fontSize: "14px",
                  color: "white",
                  background:
                    fetchdataFishBone?.approved_status === 0
                      ? "#F0AD4E"
                      : fetchdataFishBone?.approved_status === 1
                      ? "green"
                      : "red",
                  maxWidth: "fit-content",
                  borderRadius: "6px",
                }}
              >
                {fetchdataFishBone?.approved_status === 0
                  ? "Submission Pending"
                  : fetchdataFishBone?.approved_status === 1
                  ? "Approved"
                  : "Rejected"}
              </Box>
              <Box
                sx={{
                  padding: "5px 7px",
                  fontSize: "14px",
                  color: "white",
                  background:
                    fetchdataFishBone?.status == "progress"
                      ? "#25a1f8"
                      : "green",
                  maxWidth: "fit-content",
                  borderRadius: "6px",
                }}
              >
                {fetchdataFishBone?.status}
              </Box>
            </Stack>
          </div>
        </Container>
        <div ref={targetRef}>
          <Container>
            <br />
            <br />
            <div className={"row mt-4"}>
              <Stack
                className="card p-4 col-md-12"
                direction={"row"}
                justifyContent={"space-between"}
              >
                <Box>
                  <img
                    src={TemplateLogo}
                    alt="Logo"
                    className="report-logo"
                    width={250}
                  />
                  <Typography variant="h6">Report Page</Typography>
                </Box>
                <Stack direction={"row"} alignItems={"center"}>
                  <img
                    className="object-fit-contain"
                    width={100}
                    src={fetchdataFishBone?.user?.signature}
                    alt="signature"
                  />
                  <Box maxWidth={200} sx={{ fontStyle: "italic" }}>
                    <Typography
                      variant="caption"
                      lineHeight={1.4}
                      display={"block"}
                    >
                      <b>Electronically signed by:</b>{" "}
                      {`${fetchdataFishBone?.user.first_name} ${fetchdataFishBone?.user.last_name}`}
                    </Typography>
                    <Typography
                      variant="caption"
                      display={"block"}
                      lineHeight={1.4}
                    >
                      <b>Reason:</b> {fetchdataFishBone?.reason}
                    </Typography>
                    <Typography
                      variant="caption"
                      display={"block"}
                      lineHeight={1.4}
                    >
                      <b>Date:</b>{" "}
                      {dayjs(fetchdataFishBone?.createdAt).format("D MMM YYYY")}{" "}
                      {dayjs(fetchdataFishBone?.createdAt).format("hh:mm A")}
                    </Typography>
                  </Box>
                </Stack>
              </Stack>
              <Box
                sx={{
                  width: "100%",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              ></Box>
            </div>
          </Container>
          <div className={"container-fulid"} style={{ overflow: "auto" }}>
            <div className={"row mt-4"}>
              <FishBoneDiagram data={fetchdataFishBone?.ouput_array1_data} />
            </div>
          </div>
        </div>
      </TemplateLayoutFishBone>
    </>
  );
};

export default InspectionReport;
