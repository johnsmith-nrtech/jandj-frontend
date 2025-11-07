/* eslint-disable react/prop-types */
// eslint-disable-next-line react/prop-types

import { useState } from "react";
import {
  Box,
  Typography,
  Accordion,
  AccordionSummary,
  AccordionDetails,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import TemplateQuestions from "./TemplateQuestions";

const FMEASectionQuestion = ({
  props,
  isAnswerEmpty,
  setIsAnswerEmpty,
  setOccuranceLevel,
  answers,
  dropDownFormulaValue,
  setRiskLevel,
}) => {
  const [isExpanded, setIsExpanded] = useState(true);

  const handleAccordionChange = () => {
    setIsExpanded((prevIsExpanded) => !prevIsExpanded);
  };

  return (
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
          <Typography fontWeight={"600"}>{props.title} </Typography>
        </Box>
      </AccordionSummary>
      <AccordionDetails>
        {props.children?.map((question, index) => (
          <Box className="something" key={`question-${index}`}>
            <TemplateQuestions
              label={question.title}
              type={question.data_type}
              options={question.options}
              id={question.uId}
              question={question}
              questionId={question.run_time}
              nestedChild={question.children}
              logic={question.have_logic}
              key={`template-steps-${index}`}
              data={question.data}
              answers={answers}
              isAnswerEmpty={isAnswerEmpty}
              setIsAnswerEmpty={setIsAnswerEmpty}
              setOccuranceLevel={setOccuranceLevel}
              setRiskLevel={setRiskLevel}
              dropDownFormulaValue={dropDownFormulaValue}
              answer={
                answers && answers[question.uId] ? answers[question.uId] : {}
              }
            />
          </Box>
        ))}
      </AccordionDetails>
    </Accordion>
  );
};

export default FMEASectionQuestion;
