/* eslint-disable react/no-children-prop */
/* eslint-disable react/prop-types */
import { useEffect, useState } from "react";
import {
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Typography,
  Box,
  Stack,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import TemplateStep1Field5Why from "./TemplateStep1Field5Why";
import {
  createFiveWhysInspectionQuestion,
  delChildQuestionById,
  delQuestionChild,
} from "../Redux/features/FiveWhysTemplate";
import { useDispatch, useSelector } from "react-redux";
import { LoadingButton } from "@mui/lab";
import { CircularProgress } from "@mui/material";
import toast from "react-hot-toast";
import { useLocation, useParams } from "react-router-dom";

const AccordionTemplateSteps5Whys = (props) => {
  const dispatch = useDispatch();
  const [questions, setQuestions] = useState([...props.children]);
  const inspection = useSelector(
    (state) => state?.fivewhystartinspection?.data?.data
  );
  const { childQuestions, childQuestionsLoader } = useSelector(
    (state) => state?.fivewhystartinspection
  );

  const [isExpanded, setIsExpanded] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [errorIds, setErrorIds] = useState([]);
  const locationURL = useLocation();
  const { parameter, inspectionId } = useParams();
  const handleAccordionChange = () => {
    setIsExpanded((prevIsExpanded) => !prevIsExpanded);
  };

  let cardStyles = [];
  if (locationURL.pathname === `/template-5whys/${parameter}`) {
    const cardStyless = [
      { marginLeft: "10px" },
      { marginLeft: "70px" },
      { marginLeft: "130px" },
      { marginLeft: "200px" },
      { marginLeft: "270px" },
      { marginLeft: "340px" },
      { marginLeft: "388px" },
      { marginLeft: "388px" },
      { marginLeft: "388px" },
      { marginLeft: "388px" },
      { marginLeft: "388px" },
      { marginLeft: "388px" },
      { marginLeft: "388px" },
      { marginLeft: "388px" },
      { marginLeft: "388px" },
      { marginLeft: "388px" },
      { marginLeft: "388px" },
      { marginLeft: "388px" },
      { marginLeft: "388px" },
      { marginLeft: "388px" },
    ];
    cardStyles = cardStyless;
  } else if (
    locationURL.pathname ===
    `/template-5whys-resume/${parameter}/${inspectionId}`
  ) {
    const cardStyless = [
      { marginLeft: "10px" },
      { marginLeft: "70px" },
      { marginLeft: "130px" },
      { marginLeft: "200px" },
      { marginLeft: "288px" },
      { marginLeft: "388px" },
      { marginLeft: "388px" },
      { marginLeft: "388px" },
      { marginLeft: "388px" },
      { marginLeft: "388px" },
      { marginLeft: "388px" },
      { marginLeft: "388px" },
      { marginLeft: "388px" },
      { marginLeft: "388px" },
      { marginLeft: "388px" },
      { marginLeft: "388px" },
      { marginLeft: "388px" },
      { marginLeft: "388px" },
      { marginLeft: "388px" },
      { marginLeft: "388px" },
    ];
    cardStyles = cardStyless;
  } else {
    const cardStyless = [
      { marginLeft: "10px" },
      { marginLeft: "70px" },
      { marginLeft: "130px" },
      { marginLeft: "200px" },
      { marginLeft: "288px" },
      { marginLeft: "388px" },
      { marginLeft: "388px" },
      { marginLeft: "388px" },
      { marginLeft: "388px" },
      { marginLeft: "388px" },
      { marginLeft: "388px" },
      { marginLeft: "388px" },
      { marginLeft: "388px" },
      { marginLeft: "388px" },
      { marginLeft: "388px" },
      { marginLeft: "388px" },
      { marginLeft: "388px" },
      { marginLeft: "388px" },
      { marginLeft: "388px" },
      { marginLeft: "388px" },
    ];
    cardStyles = cardStyless;
  }

  // let cardStyles = [];
  // const setCardStyles = () => {
  //     const initialMargins = [
  //         // { marginLeft: "20px" },
  //         { marginLeft: "70px" },
  //         { marginLeft: "130px" },
  //         { marginLeft: "200px" },
  //         { marginLeft: "288px" }
  //     ];

  //     // Fill in the initial margins
  //     for (let i = 0; i < initialMargins.length; i++) {
  //         cardStyles.push(initialMargins[i]);
  //     }

  //     // Fill in the remaining margins with "388px"
  //     for (let i = initialMargins.length; i < 20; i++) {
  //         cardStyles.push({ marginLeft: "388px" });
  //     }
  // };
  // const setCardStylesResume = () => {
  //     const initialMargins = [
  //         { marginLeft: "20px" },
  //         { marginLeft: "70px" },
  //         { marginLeft: "130px" },
  //         { marginLeft: "200px" },
  //         { marginLeft: "288px" },
  //         { marginLeft: "388px" }
  //     ];

  //     // Fill in the initial margins
  //     for (let i = 0; i < initialMargins.length; i++) {
  //         cardStyles.push(initialMargins[i]);
  //     }

  //     // Fill in the remaining margins with "388px"
  //     for (let i = initialMargins.length; i < 20; i++) {
  //         cardStyles.push({ marginLeft: "388px" });
  //     }
  // };

  // // if (locationURL.pathname === `/template-5whys/${parameter}` ||
  // //     locationURL.pathname === `/template-5whys-resume/${parameter}/${inspectionId}` ||  true) {
  // //     setCardStyles();
  // // }
  // if (locationURL.pathname === `/template-5whys/${parameter}`) {
  //     setCardStyles();
  // }
  // else if (locationURL.pathname === `/template-5whys-resume/${parameter}/${inspectionId}`){
  //     setCardStylesResume()
  // }

  // console.log("cardStyles", cardStyles);

  const addNewQuestion = async () => {
    if (locationURL.pathname === `/template-5whys/${parameter}`) {
      setIsLoading(true);
      const ss = JSON.parse(localStorage.getItem("questionArray"));
      if (
        ss[questions[0]?.uId]?.data?.answer &&
        ss[childQuestions[childQuestions?.length - 1].id]?.data?.answer &&
        ss[childQuestions[childQuestions?.length - 2].id]?.data?.answer
      ) {
        let lastQuestionAnswer =
          ss[childQuestions[childQuestions?.length - 1].id]?.data?.answer;

        try {
          await dispatch(
            createFiveWhysInspectionQuestion({
              title: `Reason Why you gave this answer (${lastQuestionAnswer})`,
              description: "",
              parent_id: 0,
              sort_order: 1,
              inspection_id: inspection?.id,
              del_id: 1,
            })
          );

          setIsLoading(false);
        } catch (error) {
          console.error("Error creating question:", error);
          setIsLoading(false);
        }
      } else {
        setIsLoading(false);
        setErrorIds(Object.keys(ss));
        toast.error("Please answer all questions");
      }
    } else {
      setIsLoading(true);
      const ss = JSON.parse(localStorage.getItem("questionArray"));
      // console.log("ss", ss);
      // console.log("questions", questions.length);
      if (
        ss[questions[0]?.uId]?.data?.answer &&
        ss[questions[1]?.uId]?.data?.answer &&
        ss[questions[2]?.uId]?.data?.answer
      ) {
        let lastQuestionAnswer2 = [];
        if (childQuestions.length > 0) {
          let lastQuestionAnswer =
            ss[childQuestions[childQuestions?.length - 1].id]?.data?.answer;
          lastQuestionAnswer2 = lastQuestionAnswer;
        } else {
          let lastQuestionAnswer =
            ss[questions[questions.length - 2].uId]?.data?.answer;
          lastQuestionAnswer2 = lastQuestionAnswer;
        }

        try {
          await dispatch(
            createFiveWhysInspectionQuestion({
              title: `Reason Why you gave this answer (${lastQuestionAnswer2})`,
              description: "",
              parent_id: 0,
              sort_order: 1,
              inspection_id: inspection?.id ? inspection?.id : inspectionId,
              del_id: 1,
            })
          );

          setIsLoading(false);
        } catch (error) {
          console.error("Error creating question:", error);
          setIsLoading(false);
        }
      } else {
        setIsLoading(false);
        setErrorIds(Object.keys(ss));
        toast.error("Please answer all questions");
      }

      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (locationURL.pathname === `/template-5whys/${parameter}`) {
      dispatch(
        createFiveWhysInspectionQuestion({
          title: "Why ?",
          description: "",
          parent_id: 0,
          sort_order: 1,
          inspection_id: inspection?.id,
          del_id: 0,
        })
      );
      dispatch(
        createFiveWhysInspectionQuestion({
          title: "Why ?",
          description: "",
          parent_id: 0,
          sort_order: 1,
          inspection_id: inspection?.id,
          del_id: 0,
        })
      );
    }
    // localStorage.setItem("questionArray", JSON.stringify(childQuestions));
  }, []);

  const something = (id) => {
    dispatch(delQuestionChild(id));
    dispatch(delChildQuestionById(id));
  };

  return (
    <>
      <Accordion
        expanded={isExpanded}
        onChange={handleAccordionChange}
        id={props.navId}
        sx={{
          mb: 1,
          bgcolor: "rgb(233, 238, 246)",
          borderRadius: 2,
          border: 1,
          borderColor: "rgb(191, 198, 212)",
          boxShadow: "none",
          "&:before": {
            content: "unset",
          },
        }}
      >
        <AccordionSummary
          expandIcon={<ExpandMoreIcon />}
          aria-controls="panel1a-content"
          id="panel1a-header"
          bgcolor={"#FDE767"}
          border={"5px solid"}
        >
          <Box
            width={"100%"}
            display={"flex"}
            alignItems={"center"}
            justifyContent={"space-between"}
            fontWeight={"600"}
          >
            <Typography
              fontWeight={"600"}
              sx={{ mt: "10px", ml: "80px", fontSize: "20px" }}
            >
              {props.children[0].title}
            </Typography>
          </Box>
        </AccordionSummary>
        <AccordionDetails>
          {questions.length === 2 &&
            questions.length <= 2 &&
            questions?.map((question, index) => {
              if (index !== props.children?.length - 1) {
                return (
                  <Box key={`question-${index}`}>
                    <TemplateStep1Field5Why
                      label={question.title}
                      type={question.type}
                      id={question.uId}
                      question={question}
                      questionId={question.run_time}
                      children={question.children}
                      ids={[
                        props.children[0]?.uId,
                        props.children[1]?.uId,
                        props.children[1]?.children[0]?.uId,
                      ]}
                      key={`template-steps-${index}`}
                      data={question.data}
                      answers={props.answers}
                      hasLogics={props.hasLogics}
                      isScore={props.isScore}
                      setIsScore={props.setIsScore}
                      questionDataForRepeat={props.questionDataForRepeat}
                      setQuestionDataForRepeat={props.setQuestionDataForRepeat}
                      flaggedItems={props.flaggedItems}
                      setFlaggedItems={props.setFlaggedItems}
                      answer={
                        props.answers[question.uId]
                          ? props.answers[question.uId]
                          : {}
                      }
                      type5Why={props.type}
                      isAnswerEmpty={props.isAnswerEmpty}
                      setIsAnswerEmpty={props.setIsAnswerEmpty}
                      childQuestions={childQuestions}
                      staticWhyForQuestion={". Why ?"}
                    />
                  </Box>
                );
              }
            })}

          {questions.length > 3 &&
            questions?.map((question, index) => {
              if (index !== props.children?.length - 1) {
                return (
                  <Box
                    key={`question-${index}`}
                    style={{
                      ...(questions.length < 1 && cardStyles[0]),
                      ...(questions.length > 2 &&
                        cardStyles[(index + 1) % cardStyles.length]),
                    }}
                  >
                    <TemplateStep1Field5Why
                      label={question.title}
                      type={question.type}
                      id={question.uId}
                      question={question}
                      questionId={question.run_time}
                      children={question.children}
                      ids={[
                        props.children[0]?.uId,
                        props.children[1]?.uId,
                        props.children[1]?.children[0]?.uId,
                      ]}
                      key={`template-steps-${index}`}
                      indexitem={index}
                      data={question.data}
                      answers={props.answers}
                      hasLogics={props.hasLogics}
                      isScore={props.isScore}
                      setIsScore={props.setIsScore}
                      questionDataForRepeat={props.questionDataForRepeat}
                      setQuestionDataForRepeat={props.setQuestionDataForRepeat}
                      flaggedItems={props.flaggedItems}
                      setFlaggedItems={props.setFlaggedItems}
                      answer={
                        props.answers[question.uId]
                          ? props.answers[question.uId]
                          : {}
                      }
                      type5Why={props.type}
                      isAnswerEmpty={props.isAnswerEmpty}
                      setIsAnswerEmpty={props.setIsAnswerEmpty}
                      childQuestions={childQuestions}
                      staticWhyForQuestion={". Why ?"}
                      typeforResume={"Ruseme"}
                    />
                  </Box>
                );
              }
            })}

          {/* child question */}
          {childQuestions?.map((question, index) => {
            return (
              <Box
                key={`question-${index}`}
                style={cardStyles[index + (5 % cardStyles.length)]}
              >
                <TemplateStep1Field5Why
                  label={question.title}
                  type={question.type}
                  errorIds={errorIds}
                  id={question.id}
                  question={question}
                  questionId={question.run_time}
                  deleteButton={() => something(question.id)}
                  children={question.children}
                  ids={[
                    props.children[0]?.uId,
                    props.children[1]?.uId,
                    props.children[1]?.children[0]?.uId,
                  ]}
                  key={`template-steps-${index}`}
                  data={question.data}
                  answers={props.answers}
                  hasLogics={props.hasLogics}
                  isScore={props.isScore}
                  setIsScore={props.setIsScore}
                  questionDataForRepeat={props.questionDataForRepeat}
                  setQuestionDataForRepeat={props.setQuestionDataForRepeat}
                  flaggedItems={props.flaggedItems}
                  setFlaggedItems={props.setFlaggedItems}
                  answer={
                    props.answers[question.uId]
                      ? props.answers[question.uId]
                      : {}
                  }
                  type5Why={props.type}
                  isAnswerEmpty={props.isAnswerEmpty}
                  setIsAnswerEmpty={props.setIsAnswerEmpty}
                  questionDel={question.del_id}
                />
              </Box>
            );
          })}

          <Box position={"relative"}>
            <LoadingButton
              loading={isLoading}
              sx={{
                marginLeft: "1090px",
                border: "1px solid",
                padding: "10px",
                marginTop: "10px",
                width: "220px",
                fontSize: "13px",
                height: "50px",
                backgroundColor: "#7470F5",
                color: "white",
                borderRadius: "10px",
                "&:hover": {
                  backgroundColor: "#675DF4",
                },
              }}
              onClick={addNewQuestion}
            >
              continue investigation
            </LoadingButton>
            {isLoading ||
              (childQuestionsLoader && (
                <CircularProgress
                  size={24}
                  sx={{
                    position: "absolute",
                    top: "50%",
                    left: "50%",
                    marginTop: "-12px",
                    marginLeft: "-12px",
                    color: "#7470F5",
                  }}
                />
              ))}
          </Box>

          {/* default last question counter measured */}

          <Stack direction={"row"} justifyContent={"end"}>
            <TemplateStep1Field5Why
              label={props.children[props.children?.length - 1]?.title}
              type={props.children[props.children?.length - 1]?.type}
              id={props.children[props.children?.length - 1]?.uId}
              question={props.children[props.children?.length - 1]}
              questionId={props.children[props.children?.length - 1]?.run_time}
              children={props.children[props.children?.length - 1]?.children}
              ids={[
                props.children[0]?.uId,
                props.children[1]?.uId,
                props.children[1]?.children[0]?.uId,
              ]}
              key={`template-steps-${props.children?.length - 1}`}
              data={props.children[props.children?.length - 1]?.data}
              answers={props.answers}
              answer={
                props.answers[props.children[props.children?.length - 1]?.uId]
                  ? props.answers[
                      props.children[props.children?.length - 1]?.uId
                    ]
                  : {}
              }
              type5Why={props.type}
              isAnswerEmpty={props.isAnswerEmpty}
              setIsAnswerEmpty={props.setIsAnswerEmpty}
            />
          </Stack>
        </AccordionDetails>
      </Accordion>
    </>
  );
};

export default AccordionTemplateSteps5Whys;
