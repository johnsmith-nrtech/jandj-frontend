/* eslint-disable react/prop-types */
import { useState } from "react";
import {
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Typography,
  Box,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import TemplateStep1Field from "./TemplateStep1Field";
import RepeateSection from "./RepeateSection";

const AccordionTemplateSteps = (props) => {
  const [isExpanded, setIsExpanded] = useState(true);

  const handleAccordionChange = () => {
    setIsExpanded((prevIsExpanded) => !prevIsExpanded);
  };

  return (
    <>
      {props.repeat_section === 1 ? (
        <RepeateSection props={props} />
      ) : (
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
                <Typography fontWeight={"600"}>{props.title} </Typography>
                {/* {props?.isScore?.have_score && (
                  <Box component={"span"} pr={"1rem"}>
                    0 / 1 (0%)
                  </Box>
                )} */}
              </Box>
            </AccordionSummary>
            <AccordionDetails>
              {props.children.map((question, index) => (
                <Box className="something" key={`question-${index}`}>
                  <TemplateStep1Field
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
                    isAnswerEmpty={props.isAnswerEmpty}
                    setIsAnswerEmpty={props.setIsAnswerEmpty}
                    answer={
                      props.answers[question.uId]
                        ? props.answers[question.uId]
                        : {}
                    }
                  />
                </Box>
              ))}
            </AccordionDetails>
          </Accordion>
        </>
      )}
    </>
  );
};

export default AccordionTemplateSteps;
