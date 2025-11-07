import React, { useEffect, useState } from "react";
import { Box, Container, Stack } from "@mui/material";
import KeyboardArrowRightIcon from "@mui/icons-material/KeyboardArrowRight";
import { useLocation, useParams, useSearchParams } from "react-router-dom";
import {
  LoadTemplateUpdated,
  ResumeInspection5why,
} from "../../requests/services/template";
import CommonDialog from "../../components/ComonDailogue";
import { generateUUID, hasNotEmptyKeys } from "../../helpers/check";
import Loader from "../../components/Loader";
import { LoadingButton } from "@mui/lab";
import ReviewFlaggedItems from "../../components/ReviewFlaggedItems";
import TemplateSubmitConfirmation from "../../components/TemplateSubmitConfirmation";
import { useSelector } from "react-redux";
import TemplatePage5Whys from "../../components/TemplatePage5Whys";
import TemplateLayout5whys from "../../components/TemplateLayout5whys";
import toast from "react-hot-toast";

const StartInspection = () => {
  const { currentUserInfo } = useSelector((state) => state.user);
  const [searchParams, setSearchParams] = useSearchParams();
  const { parameter, inspectionId } = useParams();
  const [dailogOpen, setDailogOpen] = useState(false);
  const [flaggedItems, setFlaggedItems] = useState([]);

  const [loading, setLoading] = useState(true);
  const [submitPopupOpen, setIsSubmitPopupOpne] = useState(false);
  const [reason, setReason] = useState("");
  const [openDrawer, setOpenDrawer] = useState(false);
  const [pages, setPages] = useState([]);
  const [answers, setAnswers] = useState([]);
  const [showPage, setShowPage] = useState({
    start: 0,
    end: 1,
  });
  // console.log("answers == >", answers);
  // console.log("pages == >",pages);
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
    setLoading(true);
    localStorage.setItem("questionArray", JSON.stringify({}));

    if (inspectionId) {
      console.log("inspectionId IF", inspectionId);
      await ResumeInspection5why(parameter, inspectionId)
        .then((response) => {
          setPages(response.data.data.pages);
          setAnswers(response.data.data.answers);
          setupQuestionArray(
            response.data.data.pages,
            true,
            response.data.data.answers
          );
        })
        .catch((error) => {
          console.error(error);
        });
    } else {
      console.log("inspectionId elseelseelse", inspectionId);
      await LoadTemplateUpdated(parameter)
        .then((response) => {
          setPages(response.data.data.pages);
          setupQuestionArray(response.data.data.pages);
        })
        .catch((error) => {
          console.error(error);
        });
    }
    setLoading(false);
  };

  useEffect(() => {
    checkUniqueId();
    loadPageApis();
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const [isAnswerEmpty, setIsAnswerEmpty] = useState(false);
  const location = useLocation();
  const [emptyAnswerIds, setEmptyAnswerIds] = useState([]);

  const submitTemplate = () => {
    const localStorageQuestion =
      JSON.parse(localStorage.getItem("questionArray")) || {};
    const emptyAnswerIds = [];
    Object.values(localStorageQuestion).forEach((question) => {
      if (!question.data.answer) {
        emptyAnswerIds.push(question.data.questionId);
        setEmptyAnswerIds((prevIds) => [...prevIds, question.data.questionId]);
      }
    });

    const isAnswerEmpty = emptyAnswerIds.length > 0;

    setIsAnswerEmpty(isAnswerEmpty);

    if (isAnswerEmpty) {
      toast.error("Please answer all questions");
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

  const getQuestionsArray = (
    questionArray,
    section,
    resumed,
    answers,
    repeat_section
  ) => {
    if (section?.id?.split(" ")[0] == "question") {
      const answer = answers[section.uId];
      const ques = {
        data: {
          questionId: section.uId,
          answer: resumed ? answers[section?.uId]?.answer : "",
          answerNote: resumed ? answer?.notes : "",
          signature: null,
          media: resumed ? answer.files : [],
          actions: null,
        },
        type: "normal",
      };
      if (resumed) {
        ques.id = answer.id;
      }
      questionArray[section?.uId] = ques;
    }
    if (section?.children?.length > 0) {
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
        p?.children?.forEach((s) => {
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
  // console.log("allAnswers555", answers);

  useEffect(() => {
    getQuestionsArray();
    setupQuestionArray();
  }, []);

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
        type={"template-5whys"}
      >
        Do you want to close Inspection?
      </CommonDialog>
      <TemplateSubmitConfirmation
        open={submitPopupOpen}
        handleClose={() => setIsSubmitPopupOpne(false)}
        reason={reason}
        setReason={setReason}
      />

      {loading ? (
        <Box height={"100vh"}>
          <Loader />
        </Box>
      ) : (
        <>
          <TemplateLayout5whys
            pageIncluded={true}
            showPage={showPage}
            data={pages}
            onClose={() => setDailogOpen(true)}
            showSaveClose="true"
            setShowPage={setShowPage}
          >
            <Container style={{ maxWidth: "1400px" }}>
              {pages
                .slice(showPage.start, showPage.end)
                .map((pageObj, index) => (
                  <React.Fragment key={`page-${index}`}>
                    <TemplatePage5Whys
                      key={`render-page-${index}`}
                      pageNumber={showPage.start}
                      pageObj={pageObj}
                      pageLength={pages.length}
                      answers={answers}
                      flaggedItems={flaggedItems}
                      setFlaggedItems={setFlaggedItems}
                      userInfo={currentUserInfo}
                      type={"template-5whys"}
                      isAnswerEmpty={isAnswerEmpty}
                      setIsAnswerEmpty={setIsAnswerEmpty}
                      emptyAnswerIds={emptyAnswerIds}
                      setPages={setPages}
                    />
                    {scrollToTop()}

                    <Stack
                      direction={"row"}
                      justifyContent={"space-between"}
                      mb={4}
                    >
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
                  </React.Fragment>
                ))}
            </Container>
          </TemplateLayout5whys>
        </>
      )}
    </>
  );
};

export default StartInspection;
