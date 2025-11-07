import { useEffect, useState } from "react";
import { Box, Container, Stack, Typography } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import dayjs from "dayjs";
import TemplateLogo from "../../assets/imgs/jnj-logo.png";

import TemplateLayout from "../../components/TemplateLayout";
import { fetchUserPermissions } from "../../Redux/features/permissionsSlice";
import { FetchReport5why } from "../../Redux/features/InspectionSlice";
import "../../css/InspectionReport5Whys.css";

const commonStyle = {
  display: "flex",
  marginBottom: "2px",
};

const InspectionReport = () => {
  const dispatch = useDispatch();
  const { parameter } = useParams();
  const navigate = useNavigate();

  const { fetchdata5WhyLoading, fetchdata5Why } = useSelector(
    (state) => state.inspection
  );

  let [questions, setQuestions] = useState([]);
  let [Ques, setQues] = useState([]);

  useEffect(() => {
    dispatch(FetchReport5why(parameter));
    dispatch(fetchUserPermissions());
  }, [dispatch]);

  useEffect(() => {
    if (fetchdata5Why?.pages[0]?.children) {
      const newQuestions = fetchdata5Why.pages[0].children.map((child) => ({
        id: child.id,
        title: child.title,
      }));
      // console.log();
      setQuestions(newQuestions);
    }
  }, [fetchdata5Why]);

  useEffect(() => {
    const newQues = questions.map((question) => question.title);
    setQues(newQues);
  }, [questions]);

  let answers = [];

  if (fetchdata5Why && fetchdata5Why.answers) {
    questions.forEach((question) => {
      const answer = fetchdata5Why.answers[question.id];
      // console.log("answeransweranswer==*()()()(",answer);
      if (answer) {
        answers.push(answer.data.answer);
      } else {
        answers.push(null);
      }
    });
  }

  const questionsForTitle = [fetchdata5Why?.pages[0]?.title];
  const questionsForTitleStatic = [fetchdata5Why?.pages[0]?.children[0]?.title];

  const whyStyles = {};

  whyStyles[1] = {
    ...commonStyle,
    marginTop: "60px",
    marginBottom: "20px",
    marginLeft: "30px",
  };
  whyStyles[2] = { ...commonStyle, marginLeft: 0 };

  for (let i = 3; i <= questions?.length; i++) {
    whyStyles[i] = { ...commonStyle, marginLeft: `${(i - 2) * 144}px` };
  }

  const onPrintReport = () => {
    window.print();
  };
  // let titles = questions.map((question) => question.title);
  return (
    <>
      {fetchdata5WhyLoading ? (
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
          onClose={() => navigate("/inspections-5whys")}
          onPrint={onPrintReport}
          questions={Ques}
          answers={answers}
          type={"5whyPDF"}
          data={fetchdata5Why}
          approved_status={fetchdata5Why?.approved_status}
          userInfo={fetchdata5Why?.user}
          fetchdata5Why={fetchdata5Why}
          createdAt={
            dayjs(fetchdata5Why?.createdAt).format("D MMM YYYY") +
            dayjs(fetchdata5Why?.createdAt).format("hh:mm A")
          }
          reason={fetchdata5Why?.reason}
          report_id={parameter}
        >
          <Box
            sx={{
              display: "grid",
              gap: "16px",
              padding: "24px 48px",
              margin: "0 auto",
              maxWidth: "1440px",
            }}
          >
            <Container sx={{ width: "1100px" }}>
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
                      fetchdata5Why?.approved_status === 0
                        ? "#F0AD4E"
                        : fetchdata5Why?.approved_status === 1
                        ? "green"
                        : "red",
                    maxWidth: "fit-content",
                    borderRadius: "6px",
                  }}
                >
                  {fetchdata5Why?.approved_status === 0
                    ? "Submission Pending"
                    : fetchdata5Why?.approved_status === 1
                    ? "Approved"
                    : "Rejected"}
                </Box>
                <Box
                  sx={{
                    padding: "5px 7px",
                    fontSize: "14px",
                    color: "white",
                    background:
                      fetchdata5Why?.status == "progress" ? "#25a1f8" : "green",
                    maxWidth: "fit-content",
                    borderRadius: "6px",
                  }}
                >
                  {fetchdata5Why?.status}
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
                    src={fetchdata5Why?.user?.signature}
                    alt="signature"
                  />
                  <Box maxWidth={200} sx={{ fontStyle: "italic" }}>
                    <Typography
                      variant="caption"
                      lineHeight={1.4}
                      display={"block"}
                    >
                      <b>Electronically signed by:</b>{" "}
                      {`${fetchdata5Why?.user.first_name} ${fetchdata5Why?.user.last_name}`}
                    </Typography>
                    <Typography
                      variant="caption"
                      display={"block"}
                      lineHeight={1.4}
                    >
                      <b>Reason:</b> {fetchdata5Why?.reason}
                      {/* {console.log(fetchdata5Why)} */}
                    </Typography>
                    <Typography
                      variant="caption"
                      display={"block"}
                      lineHeight={1.4}
                    >
                      <b>Date:</b>{" "}
                      {dayjs(fetchdata5Why?.createdAt).format("D MMM YYYY")}{" "}
                      {dayjs(fetchdata5Why?.createdAt).format("hh:mm A")}
                    </Typography>
                  </Box>
                </Stack>
              </Stack>
            </Container>

            <Container>
              <Box className="problem-style" my={"16px"}>
                <Typography
                  sx={{
                    fontSize: "24px",
                    marginLeft: "-90px",
                    fontWeight: "600",
                    color: "#000000",
                    textAlign: "center",
                  }}
                >
                  {questionsForTitle}
                </Typography>
              </Box>
            </Container>

            {/* <Box  sx={{width:"50%",mt:"20px"}}>
                <Typography
                  sx={{
                    fontSize: "24px",
                    marginLeft: "-90px",
                    fontWeight: "600",
                    color: "#000000",
                    textAlign: "center",
                  }}
                >
                  {questionsForTitle}
                </Typography>
              </Box> */}

            <Box className="question-style-2">
              <Typography
                sx={{
                  fontSize: "18px",
                  minHeight: "5px",
                  fontWeight: "400",
                  color: "#000000",
                  marginTop: "8px",
                }}
              >
                {questionsForTitleStatic}
              </Typography>
            </Box>

            {Object.keys(whyStyles) ? (
              Object.keys(whyStyles)?.map((indexStr) => {
                const index = parseInt(indexStr);
                // console.log(index);
                return (
                  <Box
                    key={index}
                    sx={{
                      ...whyStyles[index],
                    }}
                    className="bottom-flex-style"
                  >
                    {/* {index !== 7 && index !== 1 && index !== 2 && ( */}

                    {index !== Object.keys(whyStyles)?.length ? (
                      <Box sx={commonStyle}>
                        {index !== 1 && (
                          <Box>
                            <Typography
                              sx={{
                                marginTop: "35px",
                                marginLeft: "-65px",
                                position: "absolute",
                                width: "100px",
                                fontSize: "21px",
                              }}
                            >
                              Why ?
                            </Typography>
                            <Box className="arrow-style">
                              <Box className="vertical-style"></Box>
                              <Box className="horizontal-style"></Box>
                            </Box>
                          </Box>
                        )}
                        <Box className="question-style">
                          <Typography
                            sx={{
                              fontSize: "16px",
                              minHeight: "5px",
                              fontWeight: "400",
                              color: "#000000",
                              marginTop: "8px",
                            }}
                          >
                            {/* {Ques[index - 1]} */}
                            {index !== 1 ? Ques[index - 1] : "Why?"}
                          </Typography>
                          <Box className="answer-style">
                            <Typography
                              sx={{
                                fontSize: "16px",
                                fontWeight: "400",
                                color: "#FFFFFF",
                              }}
                            >
                              {answers[index - 1] ? "=>" : ""}{" "}
                              {answers[index - 1]}
                            </Typography>
                          </Box>
                        </Box>
                      </Box>
                    ) : (
                      <Box className="question-last-style">
                        <Typography
                          sx={{
                            fontSize: "16px",
                            minHeight: "5px",
                            fontWeight: "400",
                            color: "#000000",
                            marginTop: "8px",
                          }}
                        >
                          {Ques[index - 1]}
                        </Typography>

                        <Box className="answer-style">
                          <Typography
                            sx={{
                              fontSize: "16px",
                              fontWeight: "400",
                              color: "#FFFFFF",
                            }}
                          >
                            {answers[index - 1] ? "=>" : ""}{" "}
                            {answers[index - 1]}
                          </Typography>
                        </Box>
                      </Box>
                    )}
                  </Box>
                );
              })
            ) : (
              <></>
            )}
          </Box>
        </TemplateLayout>
      )}
    </>
  );
};

export default InspectionReport;
