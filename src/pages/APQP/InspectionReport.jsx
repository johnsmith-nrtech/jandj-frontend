import React, { useEffect } from "react";
import TemplateLogo from "../../assets/imgs/jnj-logo.png";
import { useNavigate, useParams } from "react-router-dom";
import AnswerCard from "../../components/AnswerCard";
import AnswerSectionWise from "../../components/AnswerSectionWise";
import { Box, Stack, Typography, Container } from "@mui/material";
import TemplateLayout from "../../components/TemplateLayout";
import dayjs from "dayjs";
import { useDispatch, useSelector } from "react-redux";
import { inspectionReportRequest } from "../../Redux/features/InspectionSlice";
import { fetchUserPermissions } from "../../Redux/features/permissionsSlice";

const InspectionReport = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { parameter } = useParams();
  const { fetchReportLoading, fetchData } = useSelector(
    (state) => state.inspection
  );
  // console.log("fetchReportLoading",fetchReportLoading);

  useEffect(() => {
    dispatch(inspectionReportRequest(parameter));
    dispatch(fetchUserPermissions());
  }, [dispatch, parameter]);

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
          onClose={() => navigate("/inspections")}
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
        >
          <Container
            maxWidth="md"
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

            {fetchData?.pages?.map((page, index) => {
              return (
                <React.Fragment key={index}>
                  {page?.sections?.map((section, sectionIndex) => {
                    return section.withSection ? (
                      <AnswerSectionWise
                        questionsArray={section}
                        answersArray={fetchData?.answers}
                        sectionName={section.title}
                        key={`section-${sectionIndex}`}
                        sectionId={section.id}
                        repeat_section={section.repeat_section}
                      />
                    ) : (
                      <AnswerCard
                        answerFiles={
                          fetchData?.answers[section.questions[0].id].data
                            ? fetchData?.answers[section.questions[0].id].data
                                .files
                            : ""
                        }
                        answerOfQuestion={
                          fetchData?.answers[section.questions[0].id]?.data
                            .answer === null
                            ? ""
                            : fetchData?.answers[section.questions[0].id]?.data
                                .answer
                        }
                        noteOfQuestion={
                          fetchData?.answers[section.questions[0].id]?.data
                            .notes === null
                            ? ""
                            : fetchData?.answers[section.questions[0].id]?.data
                                .notes
                        }
                        givenQuestion={
                          section.questions[0].title === null
                            ? ""
                            : section.questions[0].title
                        }
                        signature={
                          fetchData?.answers[section.questions[0].id]?.data
                            .signature
                        }
                        key={`question-${sectionIndex}`}
                      />
                    );
                  })}

                  {page?.questions && (
                    <AnswerCard
                      answerFiles={
                        fetchData?.answers[page.questions.id]
                          ? fetchData?.answers[page.questions.id].data?.files
                          : ""
                      }
                      answerOfQuestion={
                        fetchData?.answers[page.questions.id]?.data?.answer ===
                        null
                          ? ""
                          : fetchData?.answers[page.questions.id]?.data?.answer
                      }
                      noteOfQuestion={
                        fetchData?.answers[page.questions.id]?.data?.notes ===
                        null
                          ? ""
                          : fetchData?.answers[page.questions.id]?.data?.notes
                      }
                      givenQuestion={
                        page.questions.title === null
                          ? ""
                          : page.questions.title
                      }
                      signature={
                        fetchData?.answers[page.questions.id]?.data?.signature
                      }
                    />
                  )}
                </React.Fragment>
              );
            })}
          </Container>
        </TemplateLayout>
      )}
    </>
  );
};

export default InspectionReport;
