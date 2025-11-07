/* eslint-disable react/no-children-prop */
/* eslint-disable react/prop-types */
import { useEffect, useState } from "react";
import { Card, Typography, Box, TextField } from "@mui/material";
import { LoadingButton } from "@mui/lab";
import CloseIcon from "@mui/icons-material/Close";
import { useSelector } from "react-redux";

const TemplateStep1FieldFishBone = (props) => {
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
    let retrievedDataArray = JSON.parse(localStorage.getItem("questionArray"));
    retrievedDataArray[props.id] = object;
    localStorage.setItem("questionArray", JSON.stringify(retrievedDataArray));
  };

  useEffect(() => {
    setQuestionData({
      data: {
        questionId: props?.id,
        answer: props?.answer?.answer,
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
    // if (props?.id === questionData?.data.questionId) {
    //   if (questionData?.data?.answer) {
    //     return questionData?.data?.answer;
    //   } else {
    //     return props?.label;
    //   }
    // }
    let answer =
      props?.id === questionData?.data.questionId
        ? questionData?.data?.answer
        : "";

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

  return (
    <>
      <Card
        id={props?.id}
        sx={{
          position: "relative",
          width: "820px",
          p: 2,
        }}
      >
        <LoadingButton
          loading={props.crossLoader}
          color="primary"
          onClick={props.deleteButton}
          sx={{
            position: "absolute",
            right: -6,
            top: 1,
          }}
        >
          <CloseIcon />
        </LoadingButton>
        <Typography
          variant="h5"
          component="h5"
          className="modal-head"
          pb={2}
          color={"rgb(31, 37, 51)"}
          fontSize={"1rem"}
          textTransform={"capitalize"}
        >
          {/* {props.typeforResume === "Ruseme"
            ? props.indexitem === 0
              ? props.staticWhyForQuestion && props.staticWhyForQuestion
              : props.label
            : props.staticWhyForQuestion
            ? "why ?"
            : props.label} */}
        </Typography>

        <Box className="form-group">
          <TextField
            value={getAnswerValue()}
            autoComplete="off"
            required={props.data && JSON.parse(props.data).required}
            type="text"
            size="small"
            onChange={(e) => onChangeAnswerHandle(e)}
            fullWidth
            placeholder="Please enter the factor/sub-cause"
            sx={{
              maxWidth: "80%",
            }}
            // helperText={
            //   props.id &&
            //   props.isAnswerEmpty && (
            //     <span style={{ color: "red" }}>This field is required</span>
            //   )
            // }
            error={props.id && props.isAnswerEmpty}
          />
        </Box>
      </Card>
    </>
  );
};

export default TemplateStep1FieldFishBone;
