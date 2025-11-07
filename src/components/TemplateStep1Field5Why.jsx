/* eslint-disable react/no-children-prop */
/* eslint-disable react/prop-types */
import { useEffect, useState } from "react";
import { Card, Typography, Button, Box, TextField } from "@mui/material";

import CloseIcon from "@mui/icons-material/Close";
import { useSelector } from "react-redux";

const TemplateStep1Field5Why = (props) => {
  const inspection = useSelector(
    (state) => state?.fivewhystartinspection?.data?.data
  );
  const [questionData, setQuestionData] = useState({
    data: {
      questionId: props.id,
      answer: "",
      answerNote: "",
      signature: null,
      media: [],
      actions: null,
    },
    type: "normal",
  });

  const setLocalStorage = (object) => {
    // console.log("object",object);
    let retrievedDataArray = JSON.parse(localStorage.getItem("questionArray"));
    retrievedDataArray[props.id] = object;
    localStorage.setItem("questionArray", JSON.stringify(retrievedDataArray));
  };

  useEffect(() => {
    setQuestionData({
      data: {
        questionId: props?.id,
        answer: props.answer.answer,
        answerNote: "",
        signature: null,
        media: [],
        actions: null,
      },
      type: "normal",
    });
  }, []);

  useEffect(() => {}, [questionData]);

  const getAnswerValue = () => {
    let answer =
      props?.id === questionData?.data.questionId
        ? questionData?.data?.answer
        : "";

    // console.log("answer",answer);
    return answer;
  };

  function onChangeAnswerHandle(e) {
    setQuestionData((prevData) => ({
      ...prevData,
      data: {
        ...prevData.data,
        answer: e.target.value,
        questionId: props.id,
        inspection_id: inspection?.id,
      },
      type: "normal",
    }));
    setLocalStorage({
      ...questionData,
      data: {
        ...questionData.data,
        answer: e.target.value,
        questionId: props.id,
        inspection_id: inspection?.id,
      },
      type: "normal",
    });
  }

  useEffect(() => {
    if (questionData) {
      setLocalStorage(questionData);
    }
  }, [questionData]);

  const returnCardComponent = (props) => {
    return (
      <Card
        id={props?.id}
        sx={{
          p: 3,
          width: "820px",
          marginTop: "44px",
        }}
      >
        <Typography
          variant="h5"
          component="h5"
          className="modal-head"
          pb={2}
          color={"rgb(31, 37, 51)"}
          fontSize={"1rem"}
          textTransform={"capitalize"}
        >
          {/* {props.label}{" "}
          {props.staticWhyForQuestion ? props.staticWhyForQuestion : ""} */}
          {/* {props.typeforResume !== "Ruseme" &&
            props.staticWhyForQuestion ?"why ?":
            props.label
          } */}
          {props.typeforResume === "Ruseme"
            ? props.indexitem === 0
              ? props.staticWhyForQuestion && props.staticWhyForQuestion
              : props.label
            : props.staticWhyForQuestion
            ? "why ?"
            : props.label}
        </Typography>
        {props.questionDel === 1 && (
          <Button
            sx={{
              marginTop: "-95px",
              marginLeft: " 740px",
            }}
            onClick={props.deleteButton}
          >
            <CloseIcon />
          </Button>
        )}
        <Box className="form-group">
          <TextField
            value={getAnswerValue()}
            autoComplete="off"
            required={props.data && JSON.parse(props.data).required}
            type="text"
            size="small"
            onChange={(e) => onChangeAnswerHandle(e)}
            fullWidth
            // helperText={
            //   props.id &&
            //   props.isAnswerEmpty && (
            //     <span style={{ color: "red" }}>This field is required</span>
            //   )
            // }
            // error={props.id && props.isAnswerEmpty}
          />
        </Box>
      </Card>
    );
  };

  return (
    <>
      {props.type5Why !== "template-APQP" && (
        <Box sx={{ marginLeft: "60px" }}>{returnCardComponent(props)}</Box>
      )}
    </>
  );
};

export default TemplateStep1Field5Why;
