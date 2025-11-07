import { useEffect } from "react";
import TemplateLogo from "../../assets/imgs/jnj-logo.png";
import { useNavigate, useParams } from "react-router-dom";
import {
  Box,
  Stack,
  Typography,
  Container,
  Table,
  TableBody,
  TableContainer,
  TableHead,
  TableCell,
  TableRow,
  Paper,
} from "@mui/material";
import TemplateLayout from "../../components/TemplateLayout";
import dayjs from "dayjs";
import { useDispatch, useSelector } from "react-redux";
import { inspectionReportRequest } from "../../Redux/features/InspectionSlice";
import { fetchUserPermissions } from "../../Redux/features/permissionsSlice";
import * as XLSX from "xlsx";
import {
  designHeaders1,
  designHeaders2,
  fmeaHeaders1,
  fmeaHeaders2,
} from "./DefaultQuestionForXL";

const InspectionReport = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { parameter } = useParams();
  const { fetchReportLoading, fetchData } = useSelector(
    (state) => state.inspection
  );

  useEffect(() => {
    dispatch(inspectionReportRequest(parameter));
    dispatch(fetchUserPermissions());
  }, [dispatch, parameter]);

  // Function to download the table as Excel
  const downloadExcel = () => {
    let headers1;
    let headers2;
    if (fetchData?.title === "Process FMEA Template") {
      headers1 = fmeaHeaders1;
      headers2 = fmeaHeaders2;
    } else {
      headers1 = designHeaders1;
      headers2 = designHeaders2;
    }

    const data = [];
    const questionsData = fetchData?.pages[0].sections[0].questions || [];

    Object.keys(fetchData?.answers || {}).forEach((answerRow, rowIndex) => {
      const row = [];
      questionsData.forEach((question) => {
        if (
          question.title === "Before Risk Control" ||
          question.title === "After Risk Control"
        ) {
          question.children.forEach((child) => {
            const childAnswer =
              fetchData?.answers[answerRow]?.[child.id]?.data?.answer || "";
            row.push(childAnswer);
          });
        } else {
          const answer =
            fetchData?.answers[answerRow]?.[question.id]?.data?.answer || "";
          row.push(answer);

          // Add child answers, if any
          if (question.children?.length > 0) {
            question.children.forEach((child) => {
              const childAnswer =
                fetchData?.answers[answerRow]?.[child.id]?.data?.answer || "";
              row.push(childAnswer);
            });
          }
        }
      });
      data.push(row);
    });

    // Create a worksheet with the headers
    const worksheet = XLSX.utils.aoa_to_sheet([headers1, headers2, ...data]);

    // Define the merges for the columns that span across two rows
    const merges = [];

    if (fetchData?.title === "Process FMEA Template") {
      // Loop through the headers and create row spans
      headers1.forEach((header, idx) => {
        if (idx < 11 || idx > 13) {
          // Apply row span to all except 11-13
          if (idx < 18 || idx > 20) {
            // Apply row span to all except 18-20
            merges.push({ s: { r: 0, c: idx }, e: { r: 1, c: idx } });
          }
        }
      });
      // Add specific merges for "Before Risk Control" and "After Risk Control"
      merges.push({ s: { r: 0, c: 11 }, e: { r: 0, c: 13 } });
      merges.push({ s: { r: 0, c: 18 }, e: { r: 0, c: 20 } });
    } else {
      headers1.forEach((header, idx) => {
        if (idx < 10 || idx > 12) {
          // Apply row span to all except 10-12
          if (idx < 17 || idx > 19) {
            // Apply row span to all except 17-19
            merges.push({ s: { r: 0, c: idx }, e: { r: 1, c: idx } });
          }
        }
      });
      // Add specific merges for "Before Risk Control" and "After Risk Control"
      merges.push({ s: { r: 0, c: 10 }, e: { r: 0, c: 12 } });
      merges.push({ s: { r: 0, c: 17 }, e: { r: 0, c: 19 } });
    }

    worksheet["!merges"] = merges;

    // Apply styles to the header cells
    const range = XLSX.utils.decode_range(worksheet["!ref"]);
    for (let R = 0; R <= 1; ++R) {
      for (let C = 0; C <= range.e.c; ++C) {
        const cell = worksheet[XLSX.utils.encode_cell({ r: R, c: C })];
        if (cell) {
          cell.s = {
            font: { bold: true }, // Make text bold
            alignment: { horizontal: "center", vertical: "center" }, // Center the text
          };
        }
      }
    }

    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Inspection Report");

    // Generate and download the Excel file
    XLSX.writeFile(workbook, "Inspection_Report.xlsx");
  };
  return (
    <>
      {fetchReportLoading ? (
        <Stack
          direction={"row"}
          justifyContent={"center"}
          alignItems={"center"}
          sx={{ width: "100%", height: "100vh" }}
        >
          <img src={TemplateLogo} alt="Logo" width="250" />
        </Stack>
      ) : (
        <TemplateLayout
          onClose={() => navigate("/inspections-fmea")}
          type="report"
          data={fetchData?.pages}
          answers={fetchData?.answers}
          userInfo={fetchData?.user}
          fetchData={fetchData}
          createdAt={
            dayjs(fetchData?.createdAt).format("D MMM YYYY") +
            dayjs(fetchData?.createdAt).format("hh:mm A")
          }
          reason={fetchData?.reason}
          approved_status={fetchData?.approved_status}
          report_id={parameter}
          templateType={"fmea"}
          fmeaTemplateName={
            fetchData?.title === "Process FMEA Template"
              ? "Process FMEA"
              : "Design FMEA"
          }
          downloadExcel={downloadExcel}
        >
          <Container
            maxWidth="lg"
            style={{
              margin: "0 auto",
              borderRadius: "10px",
              marginTop: "10px",
              backgroundColor: "#e9eef6",
              padding: "16px",
            }}
          >
            <Stack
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
                    fetchData?.approved_status === 0
                      ? "#F0AD4E"
                      : fetchData?.approved_status === 1
                      ? "green"
                      : "red",
                  maxWidth: "fit-content",
                  borderRadius: "6px",
                }}
              >
                {fetchData?.approved_status === 0
                  ? "Submission Pending"
                  : fetchData?.approved_status === 1
                  ? "Approved"
                  : "Rejected"}
              </Box>
              <Box
                sx={{
                  padding: "5px 7px",
                  fontSize: "14px",
                  color: "white",
                  background:
                    fetchData?.status == "progress" ? "#25a1f8" : "green",
                  maxWidth: "fit-content",
                  borderRadius: "6px",
                }}
              >
                {fetchData?.status}
              </Box>
            </Stack>
            <Stack
              className="card p-4"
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
                  src={fetchData?.user?.signature}
                  alt="signature"
                />
                <Box maxWidth={200} sx={{ fontStyle: "italic" }}>
                  <Typography
                    variant="caption"
                    lineHeight={1.4}
                    display={"block"}
                  >
                    <b>Electronically signed by:</b>{" "}
                    {`${fetchData?.user.first_name} ${fetchData?.user.last_name}`}
                  </Typography>
                  <Typography
                    variant="caption"
                    display={"block"}
                    lineHeight={1.4}
                  >
                    <b>Reason:</b> {fetchData?.reason}
                  </Typography>
                  <Typography
                    variant="caption"
                    display={"block"}
                    lineHeight={1.4}
                  >
                    <b>Date:</b>{" "}
                    {dayjs(fetchData?.createdAt).format("D MMM YYYY")}{" "}
                    {dayjs(fetchData?.createdAt).format("hh:mm A")}
                  </Typography>
                </Box>
              </Stack>
            </Stack>

            <TableContainer
              component={Paper}
              sx={{
                mt: 5,
              }}
            >
              <Table aria-label="simple table">
                <TableHead>
                  <TableRow>
                    {fetchData?.pages[0].sections[0].questions?.map(
                      (question, index) => (
                        <TableCell
                          rowSpan={question.children?.length > 0 ? 1 : 2}
                          colSpan={
                            question.children?.length > 0
                              ? question.children?.length
                              : undefined
                          }
                          key={index}
                          sx={{ fontWeight: "600", border: 1 }}
                          align={"center"}
                        >
                          {question.title}
                        </TableCell>
                      )
                    )}
                  </TableRow>

                  <TableRow>
                    {fetchData?.pages[0].sections[0].questions?.map(
                      (question) =>
                        question.children?.map((child, childIndex) => (
                          <TableCell
                            key={childIndex}
                            align="center"
                            sx={{ fontWeight: "600", border: 1 }}
                          >
                            {child.title}
                          </TableCell>
                        ))
                    )}
                  </TableRow>
                </TableHead>

                <TableBody>
                  {fetchData?.answers &&
                    Object.keys(fetchData?.answers).map(
                      (answerRow, rowIndex) => (
                        <TableRow key={rowIndex}>
                          {fetchData?.pages[0].sections[0].questions?.map(
                            (question, index) => (
                              <TableCell
                                key={index}
                                sx={{ border: 1 }}
                                colSpan={
                                  question.children?.length > 0
                                    ? question.children?.length
                                    : undefined
                                }
                              >
                                {fetchData?.answers[answerRow][question.id]
                                  ?.data?.answer === "Before Risk Control" ||
                                fetchData?.answers[answerRow][question.id]?.data
                                  ?.answer === "After Risk Control"
                                  ? " "
                                  : fetchData?.answers[answerRow][question.id]
                                      ?.data?.answer}

                                {question.children?.map((child, childIndex) => (
                                  <TableCell
                                    key={childIndex}
                                    sx={{ border: 0 }}
                                  >
                                    {fetchData?.answers[answerRow][child.id]
                                      ?.data?.answer ?? ""}
                                  </TableCell>
                                ))}
                              </TableCell>
                            )
                          )}
                        </TableRow>
                      )
                    )}
                </TableBody>
              </Table>
            </TableContainer>
          </Container>
        </TemplateLayout>
      )}
    </>
  );
};

export default InspectionReport;
