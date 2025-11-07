/* eslint-disable react/no-children-prop */
/* eslint-disable react/prop-types */
import AccordionTemplateSteps from "./AccordionTemplateSteps";
import TemplateStep1Field from "./TemplateStep1Field";

const SectionQuestion = (props) => {
  return (
    <>
      {props.objectChild.id.split(" ")[0] == "section" ? (
        <AccordionTemplateSteps
          children={props.children}
          title={props.objectChild.title}
          answers={props.answers}
          key={`sections-${props.objectChild.uId}`}
          navId={props.navId}
          hasLogics={props.hasLogics}
          logicAnswer={props.logicAnswer}
          isScore={props.isScore}
          setIsScore={props.setIsScore}
          questionDataForRepeat={props.questionDataForRepeat}
          setQuestionDataForRepeat={props.setQuestionDataForRepeat}
          isAnswerEmpty={props.isAnswerEmpty}
          setIsAnswerEmpty={props.setIsAnswerEmpty}
        />
      ) : (
        <TemplateStep1Field
          key={`questions-${props.objectChild.uId}`}
          label={props.objectChild.title}
          type={props.objectChild.type}
          id={props.objectChild.uId}
          questionId={props.objectChild.run_time}
          children={props.children}
          answers={props.answers}
          answer={
            props.answers[props.objectChild.uId]
              ? props.answers[props.objectChild.uId]
              : {}
          }
          data={props.objectChild.data}
          hasLogics={props.objectChild.have_logic}
          logicAnswer={props.logicAnswer}
          repeat_Section_data={props?.repeat_Section_data}
          flaggedItems={props.flaggedItems}
          setFlaggedItems={props.setFlaggedItems}
          isScore={props.isScore}
          setIsScore={props.setIsScore}
          questionDataForRepeat={props.questionDataForRepeat}
          setQuestionDataForRepeat={props.setQuestionDataForRepeat}
          isAnswerEmpty={props.isAnswerEmpty}
          setIsAnswerEmpty={props.setIsAnswerEmpty}
        />
      )}
    </>
  );
};

export default SectionQuestion;
