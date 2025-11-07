/* eslint-disable react/prop-types */
import { Box, Stack } from "@mui/material";
import { useSelector } from "react-redux";
import BaseUrl from "../../requests/api";
import TemplateQuestions from "./TemplateQuestions";
import FMEASectionQuestion from "./FMEASectionQuestion";

const InspectionPage = (props) => {
  const { disclaimerImage } = useSelector((state) => state.generalSettings);

  return (
    <>
      <Box pb={4}>
        {props.pageObj.children.length > 0 &&
          props.pageObj.children.map((objPageSection, index) => {
            if (objPageSection.id.split(" ")[0] === "section") {
              return (
                <FMEASectionQuestion
                  key={`sections-${index}`}
                  props={objPageSection}
                  answers={props.answers}
                  isAnswerEmpty={props.isAnswerEmpty}
                  setIsAnswerEmpty={props.setIsAnswerEmpty}
                  setOccuranceLevel={props.setOccuranceLevel}
                  setRiskLevel={props.setRiskLevel}
                  dropDownFormulaValue={props.dropDownFormulaValue}
                />
              );
            } else {
              return (
                <TemplateQuestions
                  key={`questions-${index}`}
                  label={objPageSection.title}
                  type={objPageSection.data_type}
                  options={objPageSection.options}
                  id={objPageSection.uId}
                  questionId={objPageSection.run_time}
                  nestedChild={objPageSection.children}
                  isAnswerEmpty={props.isAnswerEmpty}
                  setIsAnswerEmpty={props.setIsAnswerEmpty}
                  setOccuranceLevel={props.setOccuranceLevel}
                  data={objPageSection.data}
                  answers={props.answers}
                  answer={
                    props.answers[objPageSection.uId]
                      ? props.answers[objPageSection.uId]
                      : {}
                  }
                />
              );
            }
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
    </>
  );
};

export default InspectionPage;
