/* eslint-disable react/prop-types */
import { useEffect, useState } from "react";
import {
  Stack,
  Card,
  Typography,
  TextField,
  Select,
  MenuItem,
} from "@mui/material";
import { LoadingButton } from "@mui/lab";
import SectionNestedQuestion from "./SectionNestedQuestion";
import { useDispatch, useSelector } from "react-redux";
import { StoreFMEATypeConfig } from "../../Redux/features/FMEAConfiguration";
import { useParams } from "react-router-dom";
import {
  forReAddFMEAInspectionRequest,
  forReAddResumeFMEAInspectionRequest,
} from "../../Redux/features/FMEASlice";

const TemplateQuestions = (props) => {
  const dispatch = useDispatch();
  const { parameter, inspectionId } = useParams();
  const { fetchTemplateData } = useSelector((state) => state.template);
  const { fmeaConfigStoreLoading } = useSelector((state) => state.fmeaConfig);
  const [questionData, setQuestionData] = useState({
    data: {
      questionId: props.id,
      answer: "",
    },
    type: "normal",
  });
  const [newDropDownType, setNewDropDownType] = useState("");

  // set data in local storage
  const setLocalStorage = (object) => {
    let retrievedDataArray =
      JSON.parse(localStorage.getItem("questionArray")) || {};
    retrievedDataArray[props.id] = object;
    localStorage.setItem("questionArray", JSON.stringify(retrievedDataArray));
  };

  useEffect(() => {
    setQuestionData({
      data: {
        questionId: props?.id,
        answer: props.answer.answer,
      },
      type: "normal",
    });
  }, [props.id, props.answer.answer]);

  const getAnswerValue = () => {
    let answer =
      props?.id === questionData?.data.questionId
        ? questionData?.data?.answer
        : "";

    return answer;
  };

  const onChangeAnswerHandle = (e) => {
    setQuestionData((prevData) => ({
      ...prevData,
      data: {
        ...prevData.data,
        answer: e.target.value,
        questionId: props.id,
      },
      type: "normal",
    }));
    setLocalStorage({
      ...questionData,
      data: {
        ...questionData.data,
        answer: e.target.value,
        questionId: props.id,
      },
      type: "normal",
    });
    props.setIsAnswerEmpty(e.target.value.trim() === "");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const data = {
      name: newDropDownType,
      type: props.label,
      template_name:
        fetchTemplateData?.title === "Process FMEA Template"
          ? "ProcessFMEA"
          : "DesignFMEA",
    };

    await dispatch(StoreFMEATypeConfig(data))
      .unwrap()
      .then(() => {
        if (inspectionId) {
          dispatch(
            forReAddResumeFMEAInspectionRequest({ parameter, inspectionId })
          ).unwrap();
        } else {
          const type =
            fetchTemplateData?.title === "Process FMEA Template"
              ? "fmea_process"
              : "fmea_design";
          dispatch(forReAddFMEAInspectionRequest(type)).unwrap();
        }
      })
      .finally(() => {
        setNewDropDownType("");
      });
  };

  useEffect(() => {
    if (props.dropDownFormulaValue) {
      if (props.label === "Occurance Level=P1*P2") {
        if (
          props?.dropDownFormulaValue.risk_control === "br_c" &&
          props.logic === "BR_logic_OL"
        ) {
          setQuestionData((prevData) => ({
            ...prevData,
            data: {
              ...prevData.data,
              answer: props?.dropDownFormulaValue.value,
              questionId: props.id,
            },
            type: "normal",
          }));
          setLocalStorage({
            ...questionData,
            data: {
              ...questionData.data,
              answer: props?.dropDownFormulaValue.value,
              questionId: props.id,
            },
            type: "normal",
          });
          props.setRiskLevel((repeatData) => ({
            ...repeatData,
            risk_control: "br_rl",
            p1: props?.dropDownFormulaValue.value,
          }));
        } else if (
          props?.dropDownFormulaValue.risk_control === "ar_c" &&
          props.logic === "AR_logic_OL"
        ) {
          setQuestionData((prevData) => ({
            ...prevData,
            data: {
              ...prevData.data,
              answer: props?.dropDownFormulaValue.value,
              questionId: props.id,
            },
            type: "normal",
          }));
          setLocalStorage({
            ...questionData,
            data: {
              ...questionData.data,
              answer: props?.dropDownFormulaValue.value,
              questionId: props.id,
            },
            type: "normal",
          });

          props.setRiskLevel((repeatData) => ({
            ...repeatData,
            risk_control: "ar_rl",
            p1: props?.dropDownFormulaValue.value,
          }));
        }
      }

      if (props.label === "Risk Level") {
        console.log(props);
        if (
          props?.dropDownFormulaValue.risk_control === "br_rl" &&
          props.logic === "BR_logic_RL"
        ) {
          setQuestionData((prevData) => ({
            ...prevData,
            data: {
              ...prevData.data,
              answer: props?.dropDownFormulaValue.value,
              questionId: props.id,
            },
            type: "normal",
          }));
          setLocalStorage({
            ...questionData,
            data: {
              ...questionData.data,
              answer: props?.dropDownFormulaValue.value,
              questionId: props.id,
            },
            type: "normal",
          });
        } else if (
          props?.dropDownFormulaValue.risk_control === "ar_rl" &&
          props.logic === "AR_logic_RL"
        ) {
          setQuestionData((prevData) => ({
            ...prevData,
            data: {
              ...prevData.data,
              answer: props?.dropDownFormulaValue.value,
              questionId: props.id,
            },
            type: "normal",
          }));
          setLocalStorage({
            ...questionData,
            data: {
              ...questionData.data,
              answer: props?.dropDownFormulaValue.value,
              questionId: props.id,
            },
            type: "normal",
          });
        }
      }
    }
  }, [props.dropDownFormulaValue, props.id, props.label, props.logic]);

  return (
    <>
      {props.nestedChild.length > 0 ? (
        <>
          <Typography fontWeight={"600"}>{props.label}</Typography>
          {props.nestedChild.map((objChild) => (
            <SectionNestedQuestion
              navId={objChild.id.split(" ")[1]}
              objectChild={objChild}
              title={objChild.title}
              answers={props.answers}
              isAnswerEmpty={props.isAnswerEmpty}
              setIsAnswerEmpty={props.setIsAnswerEmpty}
              nestedChild={objChild.children}
              key={`child-${objChild.uId}`}
              questionData={questionData}
              setRiskLevel={props.setRiskLevel}
              setOccuranceLevel={props.setOccuranceLevel}
              loadPageApis={props.loadPageApis}
              dropDownFormulaValue={props.dropDownFormulaValue}
            />
          ))}
        </>
      ) : (
        <Card
          id={props?.id}
          sx={{
            p: 3,
            mb: 3,
            marginTop: "24px",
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
            {props.label}
          </Typography>

          {props.type === "regular" ? (
            <TextField
              value={getAnswerValue() || ""}
              autoComplete="off"
              type="text"
              size="small"
              onChange={(e) => onChangeAnswerHandle(e)}
              fullWidth
            />
          ) : props.type === "dropdown" ? (
            <Select
              value={getAnswerValue() || ""}
              disabled={
                props.logic === "BR_logic_OL" ||
                props.logic === "AR_logic_OL" ||
                props.label === "Risk Level"
              }
              onChange={
                props.logic === "BR_logic_p1" || props.logic === "AR_logic_p1"
                  ? (e) => {
                      props.setOccuranceLevel((repeatData) => ({
                        ...repeatData,
                        risk_control:
                          props.logic === "BR_logic_p1" ? "br_c" : "ar_c",
                        p1: e.target.value,
                      }));
                      onChangeAnswerHandle(e);
                    }
                  : props.logic === "BR_logic_p2" ||
                    props.logic === "AR_logic_p2"
                  ? (e) => {
                      props.setOccuranceLevel((repeatData) => ({
                        ...repeatData,
                        risk_control:
                          props.logic === "BR_logic_p2" ? "br_c" : "ar_c",
                        p2: e.target.value,
                      }));
                      onChangeAnswerHandle(e);
                    }
                  : props.logic === "BR_logic_OL" ||
                    props.logic === "AR_logic_OL"
                  ? (e) => {
                      props.setRiskLevel((repeatData) => ({
                        ...repeatData,
                        risk_control:
                          props.logic === "BR_logic_OL" ? "br_rl" : "ar_rl",
                        p1: e.target.value,
                      }));
                      onChangeAnswerHandle(e);
                    }
                  : props.logic === "BR_logic_SL" ||
                    props.logic === "AR_logic_SL"
                  ? (e) => {
                      props.setRiskLevel((repeatData) => ({
                        ...repeatData,
                        risk_control:
                          props.logic === "BR_logic_SL" ? "br_rl" : "ar_rl",
                        p2: e.target.value,
                      }));
                      onChangeAnswerHandle(e);
                    }
                  : (e) => onChangeAnswerHandle(e)
              }
              fullWidth
              size="small"
              displayEmpty
            >
              <MenuItem value="">
                <em>Select Option</em>
              </MenuItem>
              {props.options?.length > 0 ? (
                props.options.map((option) => (
                  <MenuItem value={option.value} key={option.name}>
                    {option.name}
                  </MenuItem>
                ))
              ) : (
                <MenuItem disabled value="">
                  <em>No Data</em>
                </MenuItem>
              )}
            </Select>
          ) : props.type === "dropdown_regular" ? (
            <>
              <Stack
                mb={3}
                direction={"row"}
                gap={3}
                component={"form"}
                onSubmit={handleSubmit}
              >
                <TextField
                  value={newDropDownType}
                  autoComplete="off"
                  type="text"
                  size="small"
                  onChange={(e) => setNewDropDownType(e.target.value)}
                  fullWidth
                />
                <LoadingButton
                  variant="contained"
                  type="submit"
                  loading={fmeaConfigStoreLoading}
                >
                  Add
                </LoadingButton>
              </Stack>

              <Select
                value={getAnswerValue() || ""}
                onChange={(e) => onChangeAnswerHandle(e)}
                fullWidth
                size="small"
                displayEmpty
              >
                <MenuItem value="">
                  <em>Select Option</em>
                </MenuItem>
                {props.options?.length > 0 ? (
                  props.options.map((option) => (
                    <MenuItem value={option.name} key={option.name}>
                      {option.name}
                    </MenuItem>
                  ))
                ) : (
                  <MenuItem disabled value="">
                    <em>No Data</em>
                  </MenuItem>
                )}
              </Select>
            </>
          ) : null}
        </Card>
      )}
    </>
  );
};

export default TemplateQuestions;
