/* eslint-disable react/no-children-prop */
/* eslint-disable react/prop-types */
import { useState } from "react";
import { Stack, Box, Typography } from "@mui/material";
import AccordionTemplateSteps from "./AccordionTemplateSteps";
import TemplateStep1Field from "./TemplateStep1Field";
import { useSelector } from "react-redux";
import BaseUrl from "../requests/api";
import SectionForAddMenber from "./SectionForAddMenber";

const TemplatePage = (props) => {
  const { disclaimerImage } = useSelector((state) => state.generalSettings);
  const [isScore, setIsScore] = useState({
    have_score: false,
  });

  return (
    <>
      <Box pb={4}>
        <Stack
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            position: "sticky",
            zIndex: 1,
            top: 58,
            backgroundColor: "#E9EEF6",
            border: "1px solid rgb(191, 198, 212)",
            marginBottom: "3px",
            padding: "12px",
            paddingY: "1.3px",
            boxShadow: "1px 1px 1px rgba(0, 0, 0, 0.1)",
          }}
        >
          <Box>
            <Typography variant="body2">
              Page {props.pageNumber + 1} of {props.pageLength}
            </Typography>
            <Typography variant="body1">{props.pageObj.title}</Typography>
          </Box>
          <Box className="score"></Box>
        </Stack>
        {props.pageObj.children.length > 0 &&
          props.pageObj.children.map((objPageSection, index) => {
            if (objPageSection.id.split(" ")[0] === "section") {
              return (
                <AccordionTemplateSteps
                  key={`sections-${index}`}
                  children={objPageSection.children}
                  title={objPageSection.title}
                  answers={props.answers}
                  navId={objPageSection.id.split(" ")[1]}
                  hasLogics={objPageSection.have_logic}
                  repeat_section={objPageSection.repeat_section}
                  isScore={isScore}
                  setIsScore={setIsScore}
                  questionDataForRepeat={props.questionDataForRepeat}
                  setQuestionDataForRepeat={props.setQuestionDataForRepeat}
                  flaggedItems={props.flaggedItems}
                  setFlaggedItems={props.setFlaggedItems}
                  type={props.type}
                  isAnswerEmpty={props.isAnswerEmpty}
                  setIsAnswerEmpty={props.setIsAnswerEmpty}
                />
              );
            } else {
              return (
                <TemplateStep1Field
                  key={`questions-${index}`}
                  label={objPageSection.title}
                  type={objPageSection.type}
                  id={objPageSection.uId}
                  questionId={objPageSection.run_time}
                  children={objPageSection.children}
                  data={objPageSection.data}
                  hasLogics={objPageSection.have_logic}
                  isScore={isScore}
                  setIsScore={setIsScore}
                  answers={props.answers}
                  questionDataForRepeat={props.questionDataForRepeat}
                  setQuestionDataForRepeat={props.setQuestionDataForRepeat}
                  flaggedItems={props.flaggedItems}
                  setFlaggedItems={props.setFlaggedItems}
                  answer={
                    props.answers[objPageSection.uId]
                      ? props.answers[objPageSection.uId]
                      : {}
                  }
                />
              );
            }
          })}
        {props.type === "template-FMEA" && (
          <SectionForAddMenber members={props.members} />
        )}

        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
          }}
        >
          {disclaimerImage && (
            <img
              width={200}
              src={`${BaseUrl}/storage/${disclaimerImage.image}`}
              alt="Disclaimer"
            />
          )}

          <img width={150} src={props.userInfo?.signature} alt="signature" />
        </Box>
      </Box>
    </>
  );
};

export default TemplatePage;
