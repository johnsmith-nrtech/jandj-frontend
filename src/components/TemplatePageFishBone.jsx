/* eslint-disable react/prop-types */
import { useState } from "react";
import {
  Stack,
  Box,
  Typography,
  Accordion,
  AccordionSummary,
  AccordionDetails,
} from "@mui/material";
import { LoadingButton } from "@mui/lab";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { useDispatch, useSelector } from "react-redux";
import BaseUrl from "../requests/api";
import TemplateStep1FieldFishBone from "./TemplateStep1FieldFishBone";

import {
  deleteQuestion,
  deleteQuestionInState,
  addTemplateQuestionRequest,
  setFetchTemplateData,
} from "../Redux/features/TemplateSlice";

import { useParams } from "react-router-dom";

const TemplatePageFishBone = (props) => {
  const dispatch = useDispatch();
  const { parameter, inspectionId } = useParams();
  const { disclaimerImage } = useSelector((state) => state.generalSettings);
  const { fetchTemplateData, deleteQuestionLoader, addTemplateQuestionLoader } =
    useSelector((state) => state.template);
  const inspection = useSelector(
    (state) => state?.fivewhystartinspection?.data?.data
  );

  const [isExpanded, setIsExpanded] = useState(true);
  const [activeBtn, setActiveBtn] = useState(null);
  const [activeClick, setActiveClick] = useState(null);

  const handleAccordionChange = () => {
    setIsExpanded((prevIsExpanded) => !prevIsExpanded);
  };

  const removeQuestionInSection = (templateData, secId, quesId) => {
    const clonedTemplateData = JSON.parse(JSON.stringify(templateData));

    for (let i = 0; i < clonedTemplateData[0].children.length; i++) {
      if (clonedTemplateData[0].children[i].uId === secId) {
        clonedTemplateData[0].children[i].children =
          clonedTemplateData[0].children[i].children.filter(
            (question) => question.id !== quesId
          );
      }
    }
    return { ...fetchTemplateData, pages: clonedTemplateData };
  };

  const handleDeleteQuestion = async (secId, quesId) => {
    setActiveBtn(quesId);
    try {
      await dispatch(deleteQuestion(quesId)).unwrap();

      try {
        const newData = removeQuestionInSection(
          fetchTemplateData.pages,
          secId,
          quesId
        );
        await dispatch(deleteQuestionInState(newData));
      } catch (rejectedValueOrSerializedError) {
        console.log(rejectedValueOrSerializedError);
      }
    } catch (rejectedValueOrSerializedError) {
      console.log(rejectedValueOrSerializedError);
    }
  };

  const addQuestionInSection = (templateData, question, sectionId) => {
    const clonedTemplateData = JSON.parse(JSON.stringify(templateData));
    for (let i = 0; i < clonedTemplateData[0].children.length; i++) {
      if (clonedTemplateData[0].children[i].uId === sectionId) {
        clonedTemplateData[0].children[i].children.push(question);
      }
    }

    return { ...fetchTemplateData, pages: clonedTemplateData };
  };

  const handleAddQuestion = async (sectionId, index) => {
    setActiveClick(index);
    try {
      if (location.pathname === `/template-fishbone/${parameter}`) {
        const originalPromiseResult = await dispatch(
          addTemplateQuestionRequest({
            inspection_id: inspection?.id,
            section_id: sectionId,
            title: "text",
            description: "text",
          })
        ).unwrap();

        try {
          const newData = addQuestionInSection(
            fetchTemplateData.pages,
            originalPromiseResult,
            sectionId
          );
          dispatch(setFetchTemplateData(newData));
        } catch (rejectedValueOrSerializedError) {
          console.log(rejectedValueOrSerializedError);
        }
      }

      if (
        location.pathname ===
        `/template-fishbone-resume/${parameter}/${inspectionId}`
      ) {
        const originalPromiseResult = await dispatch(
          addTemplateQuestionRequest({
            inspection_id: inspectionId,
            section_id: sectionId,
            title: "text",
            description: "text",
          })
        ).unwrap();

        try {
          const newData = addQuestionInSection(
            fetchTemplateData.pages,
            originalPromiseResult,
            sectionId
          );
          dispatch(setFetchTemplateData(newData));
        } catch (rejectedValueOrSerializedError) {
          console.log(rejectedValueOrSerializedError);
        }
      }
    } catch (rejectedValueOrSerializedError) {
      console.log(rejectedValueOrSerializedError);
    }
  };

  console.log(props.pageObj.children);

  return (
    <Box pb={4}>
      <Stack
        style={{
          backgroundColor: "#FFCF96",
          flexDirection: "row",
          justifyContent: "space-between",
          position: "sticky",
          zIndex: 1,
          top: 58,
          bgcolor: "#E9EEF6",
          border: "1px solid rgb(191, 198, 212)",
          marginBottom: "3px",
          padding: "10px",
          paddingY: "6.3px",
          boxShadow: "1px 1px 1px rgba(0, 0, 0, 0.1)",
        }}
      >
        <Box>
          <Typography variant="body1">{props.pageObj.title}</Typography>
        </Box>
        <Box className="score"></Box>
      </Stack>
      {props.pageObj.children.length > 0 &&
        props.pageObj.children.map((objPageSection, index) => {
          return (
            <Accordion
              key={`sections-${index}`}
              expanded={isExpanded}
              onChange={handleAccordionChange}
              id={objPageSection.id.split(" ")[1]}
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
                  <Typography fontWeight={"600"}>
                    {objPageSection.title}
                  </Typography>
                </Box>
              </AccordionSummary>
              <AccordionDetails>
                {objPageSection?.children.map((question, index) => (
                  <TemplateStep1FieldFishBone
                    key={`question-${index}`}
                    label={question.title}
                    id={question.id}
                    test={`${activeBtn} ${question.uId}`}
                    deleteButton={() =>
                      handleDeleteQuestion(objPageSection.uId, question.id)
                    }
                    crossLoader={
                      activeBtn === question.id && deleteQuestionLoader
                    }
                    answers={props?.answers}
                    answer={
                      props?.answers && props?.answers[question?.id]
                        ? props?.answers[question?.id]
                        : {}
                    }
                    setIsAnswerEmpty={props.setIsAnswerEmpty}
                  />
                ))}
              </AccordionDetails>
              <Stack direction={"row"} justifyContent={"end"} p={3}>
                <LoadingButton
                  loading={activeClick === index && addTemplateQuestionLoader}
                  // onClick={() =>
                  //   props.addQuestionModal(true, objPageSection.uId)
                  // }
                  onClick={() => handleAddQuestion(objPageSection.uId, index)}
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
                  Add Factor
                </LoadingButton>
              </Stack>
            </Accordion>
          );
        })}
      <Stack direction={"row"} justifyContent={"space-between"}>
        {disclaimerImage && (
          <img
            width={200}
            src={`${BaseUrl}/storage/${disclaimerImage.image}`}
            alt="Disclaimer"
          />
        )}

        <img width={150} src={props.userInfo?.signature} alt="signature" />
      </Stack>
    </Box>
  );
};

export default TemplatePageFishBone;
