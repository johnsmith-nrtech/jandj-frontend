/* eslint-disable react/prop-types */
import { useState } from "react";
import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import Typography from "@mui/material/Typography";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import AnswerCard from "./AnswerCard";

const AnswerSectionWise = (props) => {
  const [isExpanded, setIsExpanded] = useState(true);

  const handleAccordionChange = () => {
    setIsExpanded((prevIsExpanded) => !prevIsExpanded);
  };

  return (
    <>
      <Accordion
      key={props.index}
        className="ga-accordion answers-section-ga"
        expanded={isExpanded}
        onChange={handleAccordionChange}
        id={props.sectionId}
      >
        <AccordionSummary
          className="ga-accordion-head"
          expandIcon={<ExpandMoreIcon />}
          aria-controls="panel1a-content"
          id="panel1a-header"
        >
          <Typography>{props.sectionName}</Typography>
        </AccordionSummary>
        <AccordionDetails className="ga-accordion-detail">
          {props?.questionsArray?.questions?.map((myanswer, index) => {
            // console.log(props?.answersArray[myanswer.id]);
            if (props?.repeat_section === 1) {
              return Array.isArray(props?.answersArray[myanswer.id]?.data) ? (
                props?.answersArray[myanswer.id]?.data?.map(
                  (answerItem, index) => {
                    // console.log(myanswer.id, myanswer.title, answerItem);

                    return (
                      <AnswerCard
                        answerFiles={answerItem.files ? answerItem.files : ""}
                        answerOfQuestion={
                          answerItem?.answer === null ? "" : answerItem?.answer
                        }
                        noteOfQuestion={
                          answerItem?.notes === null ? "" : answerItem?.notes
                        }
                        givenQuestion={
                          myanswer.title === null
                            ? ""
                            : myanswer.title + "." + (index + 1)
                        }
                        signature={answerItem?.signature}
                        files={answerItem?.files}
                        childrenQuestion={myanswer.children}
                        answersArray={props.answersArray}
                        key={index}
                      />
                    );
                  }
                )
              ) : (
                <AnswerCard
                  answerFiles={
                    props.answersArray[myanswer.id]?.data.files
                      ? props.answersArray[myanswer.id].data?.files
                      : ""
                  }
                  answerOfQuestion={
                    props.answersArray[myanswer.id]?.data.answer === null
                      ? ""
                      : props.answersArray[myanswer.id]?.data.answer
                  }
                  noteOfQuestion={
                    props.answersArray[myanswer.id]?.data.notes === null
                      ? ""
                      : props.answersArray[myanswer.id]?.data?.notes
                  }
                  givenQuestion={myanswer.title === null ? "" : myanswer.title}
                  signature={props.answersArray[myanswer.id]?.data?.signature}
                  files={props.answersArray[myanswer.id]?.data?.files}
                  childrenQuestion={myanswer.children}
                  answersArray={props.answersArray}
                  key={index}
                />
              );
            } else {
              return (
                <AnswerCard
                  answerFiles={
                    props.answersArray[myanswer.id]?.data.files
                      ? props.answersArray[myanswer.id].data?.files
                      : ""
                  }
                  answerOfQuestion={
                    props.answersArray[myanswer.id]?.data.answer === null
                      ? ""
                      : props.answersArray[myanswer.id]?.data.answer
                  }
                  noteOfQuestion={
                    props.answersArray[myanswer.id]?.data.notes === null
                      ? ""
                      : props.answersArray[myanswer.id]?.data?.notes
                  }
                  givenQuestion={myanswer.title === null ? "" : myanswer.title}
                  signature={props.answersArray[myanswer.id]?.data?.signature}
                  files={props.answersArray[myanswer.id]?.data?.files}
                  childrenQuestion={myanswer.children}
                  answersArray={props.answersArray}
                  key={index}
                />
              );
            }
          })}
        </AccordionDetails>
      </Accordion>
    </>
  );
};

export default AnswerSectionWise;
