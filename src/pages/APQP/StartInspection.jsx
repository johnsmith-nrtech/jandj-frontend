import React, { useEffect, useState } from "react";
import TemplatePage from "../../components/TemplatePage";
import { Box, Button, Container, Stack } from "@mui/material";
import KeyboardArrowRightIcon from "@mui/icons-material/KeyboardArrowRight";
import { useParams, useSearchParams } from "react-router-dom";
import TemplateLayout from "../../components/TemplateLayout";
import { KeyboardArrowLeft } from "@mui/icons-material";
import CommonDialog from "../../components/ComonDailogue";
import { generateUUID, hasNotEmptyKeys } from "../../helpers/check";
import Loader from "../../components/Loader";
import { LoadingButton } from "@mui/lab";
import ReviewFlaggedItems from "../../components/ReviewFlaggedItems";
import TemplateSubmitConfirmation from "../../components/TemplateSubmitConfirmation";
import {
  getTemplateDataRequest,
  resumeAPQPInspectionRequest,
} from "../../Redux/features/TemplateSlice";
import { useDispatch, useSelector } from "react-redux";

const StartInspection = () => {
  const dispatch = useDispatch();
  const { currentUserInfo } = useSelector((state) => state.user);

  const { templateLaoder } = useSelector((state) => state.template);
  const [searchParams, setSearchParams] = useSearchParams();

  const { parameter, inspectionId } = useParams();

  const [pages, setPages] = useState([]);
  const [answers, setAnswers] = useState([]);
  const [showPage, setShowPage] = useState({
    start: 0,
    end: 1,
  });
  const [dailogOpen, setDailogOpen] = useState(false);
  const [flaggedItems, setFlaggedItems] = useState([]);

  const [submitPopupOpen, setIsSubmitPopupOpne] = useState(false);
  const [reason, setReason] = useState("");

  // for Review Flagged
  const [openDrawer, setOpenDrawer] = useState(false);

  const checkUniqueId = () => {
    const uniqueId = generateUUID();

    if (
      !searchParams.get("uId") ||
      JSON.parse(localStorage.getItem("uId")) == null
    ) {
      setSearchParams({ uId: uniqueId });
      localStorage.setItem("uId", JSON.stringify(uniqueId));
      localStorage.setItem("questionArray", JSON.stringify({}));
    } else if (
      searchParams.get("uId") !== JSON.parse(localStorage.getItem("uId"))
    ) {
      setSearchParams({ uId: uniqueId });
      localStorage.setItem("uId", JSON.stringify(uniqueId));
      localStorage.setItem("questionArray", JSON.stringify({}));
    }
  };

  const loadPageApis = async () => {
    localStorage.setItem("questionArray", JSON.stringify({}));

    if (inspectionId) {
      await dispatch(resumeAPQPInspectionRequest({ parameter, inspectionId }))
        .unwrap()
        .then((originalPromiseResult) => {
          setPages(originalPromiseResult.pages);
          setupQuestionArray(
            originalPromiseResult.pages,
            true,
            originalPromiseResult.answers
          );
          setAnswers(originalPromiseResult.answers);
        })
        .catch((rejectedValueOrSerializedError) => {
          console.log(rejectedValueOrSerializedError);
        });
    } else {
      await dispatch(getTemplateDataRequest(parameter))
        .unwrap()
        .then((originalPromiseResult) => {
          setPages(originalPromiseResult.pages);
          setupQuestionArray(originalPromiseResult.pages);
        })
        .catch((rejectedValueOrSerializedError) => {
          console.log(rejectedValueOrSerializedError);
        });
    }
  };

  useEffect(() => {
    checkUniqueId();
    loadPageApis();
  }, []);

  useEffect(() => {
    const preLoadedPage = searchParams.get("page");
    if (preLoadedPage) {
      const index = pages.findIndex((p) => p.id == preLoadedPage);
      if (index) {
        setShowPage((prevState) => ({
          ...prevState,
          start: index,
          end: index + 1,
        }));
      }
    }
  }, [pages]);

  // Function to scroll to the top
  // const scrollToTop = () => {
  //   window.scrollTo({
  //     top: 0,
  //     behavior: "smooth",
  //   });
  // };

  const [isAnswerEmpty, setIsAnswerEmpty] = useState(false);

  const submitTemplate = () => {
    if (flaggedItems.length > 0) {
      setOpenDrawer(true);
    } else {
      setOpenDrawer(false);
      setIsSubmitPopupOpne(true);
    }
  };

  const getQuestionsArray = (
    questionArray,
    section,
    resumed,
    answers,
    repeat_section
  ) => {
    // console.log(questionArray, section, resumed, answers, repeat_section);
    if (section.id.split(" ")[0] == "question") {
      const answer = answers[section.uId];
      // console.log("answer=========..==.=.=.",answer);
      const ques = {
        data: {
          questionId: section.uId,
          answer: resumed ? answers[section.uId].answer : "",
          answerNote: resumed ? answer.notes : "",
          signature: null,
          media: resumed ? answer.files : [],
          actions: null,
        },
        type: "normal",
      };
      if (resumed) {
        ques.id = answer.id;
      }
      questionArray[section.uId] = ques;
    }
    if (section.children.length > 0) {
      section.children.forEach((child) => {
        getQuestionsArray(
          questionArray,
          child,
          resumed,
          answers,
          repeat_section
        );
      });
    }

    return questionArray;
  };

  const setupQuestionArray = (pages, resumed = false, answers = []) => {
    var questionArray = JSON.parse(localStorage.getItem("questionArray")) || {};
    if (!hasNotEmptyKeys(questionArray)) {
      pages.forEach((p) => {
        p.children.forEach((s) => {
          getQuestionsArray(
            questionArray,
            s,
            resumed,
            answers,
            s.repeat_section
          );
        });
      });
      localStorage.setItem("questionArray", JSON.stringify(questionArray));
    }
  };

  return (
    <>
      <ReviewFlaggedItems
        flaggedItems={flaggedItems}
        openDrawer={openDrawer}
        setFlaggedItems={setFlaggedItems}
        submitFunction={() => setIsSubmitPopupOpne(true)}
      />
      <CommonDialog
        open={dailogOpen}
        handleClose={() => setDailogOpen(false)}
        type={"template-APQP"}
      >
        Do you want to close Inspection?
      </CommonDialog>
      <TemplateSubmitConfirmation
        open={submitPopupOpen}
        handleClose={() => setIsSubmitPopupOpne(false)}
        reason={reason}
        setReason={setReason}
      />

      {templateLaoder ? (
        <Box height={"100vh"}>
          <Loader />
        </Box>
      ) : (
        <>
          <TemplateLayout
            pageIncluded={true}
            showPage={showPage}
            data={pages}
            onClose={() => setDailogOpen(true)}
            showSaveClose="true"
            setShowPage={setShowPage}
          >
            <Container style={{ maxWidth: "900px" }}>
              {pages
                .slice(showPage.start, showPage.end)
                .map((pageObj, index) => (
                  <React.Fragment key={`page-${index}`}>
                    <TemplatePage
                      key={`render-page-${index}`}
                      pageNumber={showPage.start}
                      pageObj={pageObj}
                      pageLength={pages.length}
                      answers={answers}
                      flaggedItems={flaggedItems}
                      setFlaggedItems={setFlaggedItems}
                      userInfo={currentUserInfo}
                      type={"template-APQP"}
                      isAnswerEmpty={isAnswerEmpty}
                      setIsAnswerEmpty={setIsAnswerEmpty}
                    />
                    {/* {scrollToTop()} */}
                    {showPage.end < pages.length ? (
                      <Stack
                        direction={"row"}
                        justifyContent={"space-between"}
                        mb={4}
                      >
                        {showPage.end !== 1 && (
                          <Button
                            startIcon={<KeyboardArrowLeft />}
                            onClick={() => {
                              setShowPage((prevState) => ({
                                ...prevState,
                                start: --prevState.start,
                                end: --prevState.end,
                              }));
                            }}
                            sx={{
                              textTransform: "none",
                              color: "#4740D4",
                              backgroundColor: "#FFFFFF",
                              borderRadius: "8px",
                              border: "1px solid #BFC6D4",
                              padding: "8px 16px",
                            }}
                          >
                            Previous Page
                          </Button>
                        )}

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
                            marginLeft: "auto",
                          }}
                          variant="contained"
                          color="primary"
                          className="next-step-btn"
                          endIcon={<KeyboardArrowRightIcon />}
                          onClick={() => {
                            setShowPage((prevState) => ({
                              ...prevState,
                              start: ++prevState.start,
                              end: ++prevState.end,
                            }));
                          }}
                          key={`page-${index}`}
                        >
                          Next Page
                        </Button>
                      </Stack>
                    ) : (
                      <Stack
                        direction={"row"}
                        justifyContent={"space-between"}
                        mb={4}
                      >
                        {showPage.end !== 1 && (
                          <Button
                            startIcon={<KeyboardArrowLeft />}
                            onClick={() => {
                              setShowPage((prevState) => ({
                                ...prevState,
                                start: --prevState.start,
                                end: --prevState.end,
                              }));
                            }}
                            sx={{
                              textTransform: "none",
                              color: "#4740D4",
                              backgroundColor: "#FFFFFF",
                              borderRadius: "8px",
                              border: "1px solid #BFC6D4",
                              padding: "8px 16px",
                            }}
                          >
                            Previous Page
                          </Button>
                        )}
                        <LoadingButton
                          endIcon={<KeyboardArrowRightIcon />}
                          key={`submit-${index}`}
                          onClick={submitTemplate}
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
                            marginLeft: "auto",
                          }}
                        >
                          Submit
                        </LoadingButton>
                      </Stack>
                    )}
                  </React.Fragment>
                ))}
            </Container>
          </TemplateLayout>
        </>
      )}
    </>
  );
};

export default StartInspection;
