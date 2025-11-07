/* eslint-disable react/prop-types */
import TemplateQuestions from "./TemplateQuestions";
import FMEASectionQuestion from "./FMEASectionQuestion";

const SectionNestedQuestion = (props) => {
  return (
    <>
      {props.objectChild.id.split(" ")[0] == "section" ? (
        <FMEASectionQuestion
          nestedChild={props.nestedChild}
          title={props.objectChild.title}
          answers={props.answers}
          key={`sections-${props.objectChild.uId}`}
          navId={props.navId}
          setRiskLevel={props.setRiskLevel}
          isAnswerEmpty={props.isAnswerEmpty}
          setIsAnswerEmpty={props.setIsAnswerEmpty}
          dropDownFormulaValue={props.dropDownFormulaValue}
        />
      ) : (
        <TemplateQuestions
          key={`questions-${props.objectChild.uId}`}
          label={props.objectChild.title}
          type={props.objectChild.data_type}
          options={props.objectChild.options}
          id={props.objectChild.uId}
          questionId={props.objectChild.run_time}
          nestedChild={props.nestedChild}
          logic={props.objectChild.have_logic}
          answers={props.answers}
          answer={
            props.answers && props.answers[props.objectChild.uId]
              ? props.answers[props.objectChild.uId]
              : {}
          }
          data={props.objectChild.data}
          setRiskLevel={props.setRiskLevel}
          isAnswerEmpty={props.isAnswerEmpty}
          setIsAnswerEmpty={props.setIsAnswerEmpty}
          dropDownFormulaValue={props.dropDownFormulaValue}
        />
      )}
    </>
  );
};

export default SectionNestedQuestion;
