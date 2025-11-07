/* eslint-disable react-hooks/exhaustive-deps */
import React, { useEffect, useState } from "react";
import { Box, Container, Stack, Button } from "@mui/material";
import KeyboardArrowRightIcon from "@mui/icons-material/KeyboardArrowRight";
import { useLocation, useParams, useSearchParams } from "react-router-dom";
import CommonDialog from "../components/ComonDailogue";
import { generateUUID, hasNotEmptyKeys } from "../helpers/check";
import Loader from "../components/Loader";
import ReviewFlaggedItems from "../components/ReviewFlaggedItems";
import TemplateSubmitConfirmation from "../components/TemplateSubmitConfirmation";
import { useDispatch, useSelector } from "react-redux";
import TemplateLayoutFishBone from "../components/TemplateLayoutFishBone";
import TemplatePageFishBone from "../components/TemplatePageFishBone";
import FishBoneAddQuestion from "../components/FishBone/FishBoneAddQuestion";
import {
  getTemplateDataRequest,
  resumeInspectionRequest,
} from "../Redux/features/TemplateSlice";
import toast from "react-hot-toast";
const TemplateFishBone = () => {
  const dispatch = useDispatch();
  const { currentUserInfo } = useSelector((state) => state.user);

  const {
    fetchTemplateData,
    // fetchTemplateDataResume,
    templateLaoder,
    resumeInspectionAnswers,
  } = useSelector((state) => state.template);
  // console.log();
  const [searchParams, setSearchParams] = useSearchParams();
  const { parameter, inspectionId } = useParams();
  const [dailogOpen, setDailogOpen] = useState(false);
  const [flaggedItems, setFlaggedItems] = useState([]);

  const [submitPopupOpen, setIsSubmitPopupOpne] = useState(false);
  const [reason, setReason] = useState("");
  const [sectionId, setSectionId] = useState(null);
  const [openDrawer, setOpenDrawer] = useState(false);

  const [openAddMessage, setOpenAddMessage] = useState(false);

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
  useEffect(() => {
    checkUniqueId();
    localStorage.setItem("questionArray", JSON.stringify({}));

    if (inspectionId) {
      console.log(inspectionId);
      dispatch(resumeInspectionRequest({ parameter, inspectionId }));
    } else {
      dispatch(getTemplateDataRequest(parameter));
    }
  }, []);

  useEffect(() => {
    if (fetchTemplateData) {
      if (inspectionId) {
        setupQuestionArray(
          fetchTemplateData.pages,
          true,
          resumeInspectionAnswers
        );
      }
      setupQuestionArray(fetchTemplateData.pages);
    }
  }, [fetchTemplateData]);

  const [isAnswerEmpty, setIsAnswerEmpty] = useState(false);
  const location = useLocation();
  const [emptyAnswerIds, setEmptyAnswerIds] = useState([]);

  const submitTemplate = () => {
    const localStorageQuestion =
      JSON.parse(localStorage.getItem("questionArray")) || {};
    const emptyAnswerIds = [];
    if (Object.keys(localStorageQuestion).length === 0) {
      toast.error("Please add factors before submitting.");
      return; // Exit function early
    }
    Object.values(localStorageQuestion).forEach((question) => {
      if (question.data.answer.trim() === "") {
        emptyAnswerIds.push(question.data.questionId);
        setEmptyAnswerIds((prevIds) => [...prevIds, question.data.questionId]);
        // toast.error(" submitting.");
      }
    });

    const isAnswerEmpty = emptyAnswerIds.length > 0;

    setIsAnswerEmpty(isAnswerEmpty);

    if (isAnswerEmpty) {
      toast.error(" Please fill all required fields.");
      // console.log(" Please fill all required fields.");
    } else {
      if (flaggedItems.length > 0) {
        setOpenDrawer(true);
      } else {
        setOpenDrawer(false);
        setIsSubmitPopupOpne(true);
      }
    }

    if (location.pathname === `/template/${parameter}`) {
      if (flaggedItems.length > 0) {
        setOpenDrawer(true);
      } else {
        setOpenDrawer(false);
        setIsSubmitPopupOpne(true);
      }
    }
  };

  const getQuestionsArray = (questionArray, question, resumed, answers) => {
    // console.log("question==========", question);
    if (question.id_1?.split(" ")[0] == "question") {
      const answer = answers[question?.uId];
      const ques = {
        data: {
          questionId: question?.id,
          answer: resumed
            ? answers[question?.uId]?.answer
              ? answers[question?.uId]?.answer
              : ""
            : "test",
          answerNote: resumed ? answer?.notes : "",
          signature: null,
          media: resumed ? answer?.files : [],
          actions: null,
        },
        type: "normal",
      };
      if (resumed) {
        ques.id = answer?.id;
      }
      questionArray[question?.id] = ques;
    }
    if (question?.children && question?.children?.length > 0) {
      question?.children?.forEach((child) => {
        getQuestionsArray(questionArray, child, resumed, answers);
      });
    }
    // console.log("question==========", question);
    return questionArray;
  };

  const setupQuestionArray = (pages, resumed = false, answers = []) => {
    var questionArray = JSON.parse(localStorage.getItem("questionArray")) || {};
    if (!hasNotEmptyKeys(questionArray)) {
      pages?.forEach((p) => {
        p?.children?.forEach((question) => {
          getQuestionsArray(questionArray, question, resumed, answers);
        });
      });
      localStorage.setItem("questionArray", JSON.stringify(questionArray));
    }
  };

  const addQuestionModal = (open, sectionId) => {
    setOpenAddMessage(open);
    setSectionId(sectionId);
  };
  // console.log("resumeInspectionAnswers",resumeInspectionAnswers);
  // console.log("{fetchTemplateData?.pages",fetchTemplateData);

  // console.log("fetchTemplateData",fetchTemplateData);
  // console.log("fetchTemplateDataResume",fetchTemplateDataResume);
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
        type={"template-fishbone"}
      >
        Do you want to close Inspection?
      </CommonDialog>
      <TemplateSubmitConfirmation
        open={submitPopupOpen}
        handleClose={() => setIsSubmitPopupOpne(false)}
        reason={reason}
        setReason={setReason}
      />
      <FishBoneAddQuestion
        open={openAddMessage}
        setOpen={() => setOpenAddMessage(false)}
        sectionId={sectionId}
      />
      {templateLaoder ? (
        <Box height={"100vh"}>
          <Loader />
        </Box>
      ) : (
        <>
          <TemplateLayoutFishBone
            pageIncluded={true}
            data={[]}
            onClose={() => setDailogOpen(true)}
            showSaveClose="true"
          >
            <Container style={{ maxWidth: "900px" }}>
              {fetchTemplateData?.pages?.map((pageObj, index) => (
                <React.Fragment key={`page-${index}`}>
                  <TemplatePageFishBone
                    key={`render-page-${index}`}
                    pageObj={pageObj}
                    pageLength={fetchTemplateData.pages.length}
                    answers={resumeInspectionAnswers}
                    flaggedItems={flaggedItems}
                    setFlaggedItems={setFlaggedItems}
                    userInfo={currentUserInfo}
                    isAnswerEmpty={isAnswerEmpty}
                    setIsAnswerEmpty={setIsAnswerEmpty}
                    emptyAnswerIds={emptyAnswerIds}
                    addQuestionModal={addQuestionModal}
                  />

                  <Stack
                    direction={"row"}
                    justifyContent={"space-between"}
                    mb={4}
                  >
                    <Button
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
                    </Button>
                  </Stack>
                </React.Fragment>
              ))}
            </Container>
          </TemplateLayoutFishBone>
        </>
      )}
    </>
  );
};

export default TemplateFishBone;
