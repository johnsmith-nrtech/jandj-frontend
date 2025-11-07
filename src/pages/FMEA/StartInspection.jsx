import React, { useEffect, useState } from "react";
import { Box, Container, Stack } from "@mui/material";
import KeyboardArrowRightIcon from "@mui/icons-material/KeyboardArrowRight";
import { useParams } from "react-router-dom";
import TemplateLayout from "../../components/TemplateLayout";
import CommonDialog from "../../components/ComonDailogue";
import { hasNotEmptyKeys } from "../../helpers/check";
import Loader from "../../components/Loader";
import { LoadingButton } from "@mui/lab";
import TemplateSubmitConfirmation from "../../components/TemplateSubmitConfirmation";
import {
  startFMEAInspectionRequest,
  resumeFMEAInspectionRequest,
  saveNextFMEAInspection,
} from "../../Redux/features/FMEASlice";
import { useDispatch, useSelector } from "react-redux";
import InspectionPage from "../../components/FMEA/InspectionPage";
import PropTypes from "prop-types";
import {
  calculateComputedLevel,
  calculateRiskLevel,
} from "../../helpers/check";

const StartInspection = ({ type }) => {
  const dispatch = useDispatch();
  const { parameter, inspectionId } = useParams();
  const { currentUserInfo } = useSelector((state) => state.user);
  const inspection = useSelector(
    (state) => state?.fivewhystartinspection?.data?.data
  );

  const {
    startInspectionDataLoading,
    startInspectionData,
    saveNextFMEAInspectionDataLoading,
  } = useSelector((state) => state.fmea);

  const [pages, setPages] = useState([]);
  const [answers, setAnswers] = useState([]);
  const [showPage, setShowPage] = useState({
    start: 0,
    end: 1,
  });
  const [dailogOpen, setDailogOpen] = useState(false);

  const [submitPopupOpen, setIsSubmitPopupOpne] = useState(false);
  const [reason, setReason] = useState("");
  const [occuranceLevel, setOccuranceLevel] = useState({
    risk_control: null,
    p1: null,
    p2: null,
  });

  const [riskLevel, setRiskLevel] = useState({
    risk_control: null,
    p1: null,
    p2: null,
  });

  const [dropDownFormulaValue, setDropdownFormulaValues] = useState({
    risk_control: null,
    value: null,
  });

  const loadPageApis = async () => {
    setOccuranceLevel({
      risk_control: null,
      p1: null,
      p2: null,
    });

    localStorage.setItem("questionArray", JSON.stringify({}));

    if (inspectionId) {
      await dispatch(
        resumeFMEAInspectionRequest({ type, parameter, inspectionId })
      ).unwrap();
    } else {
      await dispatch(startFMEAInspectionRequest(type)).unwrap();
    }
  };

  useEffect(() => {
    if (!startInspectionDataLoading) {
      if (inspectionId) {
        setPages(startInspectionData?.pages);
        setupQuestionArray(
          startInspectionData?.pages,
          true,
          startInspectionData?.answers
        );
        setAnswers(startInspectionData?.answers);
      } else {
        setPages(startInspectionData?.pages);
        setupQuestionArray(startInspectionData?.pages);
      }
    }
  }, [startInspectionDataLoading, startInspectionData, inspectionId]);

  useEffect(() => {
    loadPageApis();
  }, []);

  const [isAnswerEmpty, setIsAnswerEmpty] = useState(false);

  const getQuestionsArray = (
    questionArray,
    section,
    resumed,
    answers,
    repeat_section
  ) => {
    if (section.id.split(" ")[0] == "question") {
      const answer = answers[section.uId];
      let ques;
      if (
        section.title === "Before Risk Control" ||
        section.title === "After Risk Control"
      ) {
        ques = {
          data: {
            questionId: section.uId,
            answer: resumed ? answer?.answer : section.title,
          },
          type: "normal",
        };
      } else {
        ques = {
          data: {
            questionId: section.uId,
            answer: resumed ? answer?.answer : "",
          },
          type: "normal",
        };
      }

      // if (resumed) {
      //   ques.id = answer.id;
      // }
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
      pages?.forEach((p) => {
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

  useEffect(() => {
    calculateComputedLevel(occuranceLevel, setDropdownFormulaValues);
  }, [occuranceLevel]);

  useEffect(() => {
    calculateRiskLevel(riskLevel, setDropdownFormulaValues);
  }, [riskLevel]);

  // Save & Next submit inspection
  const handleSubmitInspection = async () => {
    const retrievedArray = localStorage.getItem("questionArray");
    const parent_id = localStorage.getItem("FMEA_parent_id");

    const retrievedDataJSON = JSON.parse(retrievedArray);

    // Validate answers
    const hasEmptyAnswer = Object.values(retrievedDataJSON).some((question) => {
      return !question.data.answer || question.data.answer.trim() === "";
    });

    if (hasEmptyAnswer) {
      alert("Please fill in all answers before submitting.");
      return;
    }

    const templateData = {
      template_id: parameter ? parameter : startInspectionData?.id,
      reason: "",
      questions: retrievedDataJSON,
      status: "completed",
      inspection_id: inspectionId || inspection?.id,
      parent_id: parent_id && Number(parent_id),
    };

    try {
      const response = await dispatch(
        saveNextFMEAInspection(templateData)
      ).unwrap();
      localStorage.setItem(
        "FMEA_parent_id",
        JSON.stringify(
          response.parent_id ? response.parent_id : response.inspection_id
        )
      );
      localStorage.setItem("questionArray", JSON.stringify({}));
      window.location.reload();
    } catch (error) {
      console.error("Error during inspection submission:", error);
    }
  };

  return (
    <>
      <CommonDialog
        open={dailogOpen}
        handleClose={() => setDailogOpen(false)}
        type={"template-FMEA"}
      >
        Do you want to close Inspection?
      </CommonDialog>
      <TemplateSubmitConfirmation
        open={submitPopupOpen}
        handleClose={() => setIsSubmitPopupOpne(false)}
        reason={reason}
        setReason={setReason}
        templateId={startInspectionData?.id}
      />

      {startInspectionDataLoading ? (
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
            type="template"
            templateType="fmea"
            fmeaTemplateName={
              startInspectionData?.title === "Process FMEA Template"
                ? "Process FMEA"
                : "Design FMEA"
            }
            templateId={startInspectionData?.id}
          >
            <Container style={{ maxWidth: "900px" }}>
              {pages
                ?.slice(showPage.start, showPage.end)
                .map((pageObj, index) => (
                  <React.Fragment key={`page-${index}`}>
                    <InspectionPage
                      key={`render-page-${index}`}
                      pageNumber={showPage.start}
                      pageObj={pageObj}
                      pageLength={pages?.length}
                      answers={answers}
                      userInfo={currentUserInfo}
                      type={"template-FMEA"}
                      isAnswerEmpty={isAnswerEmpty}
                      setIsAnswerEmpty={setIsAnswerEmpty}
                      setOccuranceLevel={setOccuranceLevel}
                      setRiskLevel={setRiskLevel}
                      dropDownFormulaValue={dropDownFormulaValue}
                    />

                    <Stack
                      direction={"row"}
                      justifyContent={"space-between"}
                      mb={4}
                    >
                      <LoadingButton
                        loading={saveNextFMEAInspectionDataLoading}
                        endIcon={<KeyboardArrowRightIcon />}
                        onClick={handleSubmitInspection}
                        variant="outlined"
                        sx={{
                          textTransform: "unset",
                          borderRadius: "8px",
                          marginLeft: "auto",
                        }}
                      >
                        Save & Next
                      </LoadingButton>

                      <LoadingButton
                        endIcon={<KeyboardArrowRightIcon />}
                        onClick={() => setIsSubmitPopupOpne(true)}
                        variant="contained"
                        sx={{
                          backgroundColor: "#675DF4",
                          textTransform: "unset",
                          borderRadius: "8px",
                          "&:hover": {
                            backgroundColor: "#7470F5",
                          },
                          marginLeft: 3,
                        }}
                      >
                        Submit & Exit
                      </LoadingButton>
                    </Stack>
                  </React.Fragment>
                ))}
            </Container>
          </TemplateLayout>
        </>
      )}
    </>
  );
};

StartInspection.propTypes = {
  type: PropTypes.string,
};

export default StartInspection;
