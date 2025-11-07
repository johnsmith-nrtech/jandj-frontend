/* eslint-disable react/no-children-prop */
/* eslint-disable react/prop-types */
import { useState, useEffect } from "react";
import {
  Box,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Typography,
  Button,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import TemplateStep1Field from "./TemplateStep1Field";

const RepeateSection = ({ props }) => {
  const [accordionSections, setAccordionSections] = useState([]);

  const handleAccordionChange = (index) => {
    setAccordionSections((prevSections) =>
      prevSections.map((expanded, i) => (i === index ? !expanded : expanded))
    );
  };

  const handleAddAccordion = () => {
    setAccordionSections((prevSections) => [...prevSections, true]);
  };

  const handleDeleteAccordion = (id) => {
    // console.log(id);
    setAccordionSections((prevSections) =>
      prevSections.filter((_, i) => i !== id)
    );

    props.setQuestionDataForRepeat((prevData) => ({
      ...prevData,
      data: prevData.data?.filter((item) => item.duplicateSectionId !== id),
    }));
  };

  const resumeRepeatQuestion = (answers) => {
    // console.log(props);
    for (const key in answers) {
      if (answers.hasOwnProperty(key)) {
        const item = answers[key];
        console.log(item);

        if (item.data) {
          Array.isArray(item.data) &&
            item.data.forEach((dataItem) => {
              setAccordionSections((prevSections) => [...prevSections, true]);
              // console.log(
              //   `Key: ${key}, Data ID: ${dataItem.id}, Answer: ${dataItem.answer}`
              // );
            });
        }
      }
    }
  };

  useEffect(() => {
    if (props.answers) {
      resumeRepeatQuestion(props.answers);
    }
  }, [props.answers]);

  // console.log(props.questionDataForRepeat);

  return (
    <>
      {accordionSections.map((isExpanded, index) => (
        <Accordion
          key={index}
          expanded={isExpanded}
          onChange={() => handleAccordionChange(index)}
          id={index}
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
            sx={{
              flexDirection: "row-reverse",
              "& .MuiAccordionSummary-content": {
                alignItems: "center",
                justifyContent: "space-between",
              },
            }}
          >
            <Typography>
              {props.title} ({index + 1})
            </Typography>
            <Button
              variant="contained"
              color="error"
              sx={{
                minWidth: "32px",
                color: "#fff",
                mr: "0.51rem",
              }}
              onClick={() => handleDeleteAccordion(index)}
            >
              <DeleteIcon />
            </Button>
          </AccordionSummary>
          <AccordionDetails>
            {props?.children?.map((question, childIndex) => (
              <TemplateStep1Field
                label={question.title}
                type={question.type}
                id={question.uId}
                questionId={question.run_time}
                children={question.children}
                key={`template-steps-${childIndex}`}
                data={question.data}
                answers={props.answers}
                hasLogics={props.hasLogics}
                isScore={props.isScore}
                setIsScore={props.setIsScore}
                repeat_Section_data={index + 1}
                questionDataForRepeat={props.questionDataForRepeat}
                setQuestionDataForRepeat={props.setQuestionDataForRepeat}
                duplicateSectionId={index}
                duplicateQuestionId={index + "." + childIndex}
                flaggedItems={props.flaggedItems}
                setFlaggedItems={props.setFlaggedItems}
                answer={
                  props.answers[question.uId] ? props.answers[question.uId] : {}
                }
              />
            ))}
          </AccordionDetails>
        </Accordion>
      ))}
      <Box
        my={2}
        p={2}
        rounded={2}
        borderRadius={2}
        bgcolor={"rgb(233, 238, 246)"}
        border={1}
        borderColor={"rgb(191, 198, 212)"}
      >
        <Button
          sx={{
            bgcolor: "rgb(0, 122, 82)",
            borderRadius: "100%",
            minWidth: "32px",
            height: "32px",
            color: "#fff",
            mr: "0.51rem",
            "&:hover": {
              bgcolor: "rgb(9, 143, 99)",
            },
          }}
          onClick={handleAddAccordion}
        >
          +
        </Button>
        {props.title}
      </Box>
    </>
  );
};

export default RepeateSection;
