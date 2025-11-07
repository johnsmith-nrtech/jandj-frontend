/* eslint-disable react/prop-types */
import { useState } from "react";
import { Box, TextField, Button, Stack, IconButton } from "@mui/material";
import TemplateDisplayData from "./TemplateDisplayData";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import DrawIcon from "@mui/icons-material/Draw";
import DeleteIcon from "@mui/icons-material/Delete";

import dayjs from "dayjs";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DateTimePicker } from "@mui/x-date-pickers/DateTimePicker";
import { TimePicker } from "@mui/x-date-pickers/TimePicker";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import BaseUrl from "../requests/api";
import { forRepeatSection } from "./Utilites";

const QuestionStep = ({
  props,
  questionData,
  setQuestionData,
  setLocalStorage,
  setLogicAnswer,
  setOpenMapModal,
  signatureImg,
  signaturePreview,
  setSignatureImg,
  setSignaturePreview,
  repeat_Section_data,
  duplicateQuestionId,
  questionDataForRepeat,
  setQuestionDataForRepeat,
  answerValue,
  isAnswerEmpty,
  setIsAnswerEmpty,
  // emptyAnswerIds,
}) => {
  const [yesNo, setYesNo] = useState(null);

  function onChangeAnswerHandle(e) {
    if (repeat_Section_data) {
      forRepeatSection(
        "answer",
        e.target.value,
        duplicateQuestionId,
        questionDataForRepeat,
        setQuestionDataForRepeat,
        setLocalStorage
      );
    } else {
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
      setIsAnswerEmpty(e.target.value.trim() === "");

      // setAnswerValue(e.target.value);
    }
  }

  // for boolean
  function onChangeYesNoHandle(answer) {
    setYesNo(answer);
    if (repeat_Section_data) {
      forRepeatSection(
        "answer",
        answer,
        duplicateQuestionId,
        questionDataForRepeat,
        setQuestionDataForRepeat,
        setLocalStorage
      );
    } else {
      setQuestionData((prevData) => ({
        ...prevData,
        data: {
          ...prevData.data,
          answer: answer,
        },
        type: "normal",
      }));
      setLocalStorage({
        ...questionData,
        data: { ...questionData.data, answer: answer },
      });
    }
  }

  function onDateChangeAnswerHandle(checkDateTime, value) {
    let checkTimeDate;
    if (checkDateTime === "time") {
      checkTimeDate = dayjs(value).format("h:mm A");
    } else {
      checkTimeDate = dayjs(value);
    }

    if (repeat_Section_data) {
      forRepeatSection(
        "answer",
        checkTimeDate,
        duplicateQuestionId,
        questionDataForRepeat,
        setQuestionDataForRepeat,
        setLocalStorage
      );
    } else {
      setQuestionData((prevData) => ({
        ...prevData,
        data: {
          ...prevData.data,
          answer: checkTimeDate,
        },
        type: "normal",
      }));
      setLocalStorage({
        ...questionData,
        data: { ...questionData.data, answer: value },
      });
    }
  }

  function deleteSignature() {
    setQuestionData((prevData) => ({
      ...prevData,
      signature: null,
    }));
    setLocalStorage({
      ...questionData,
      data: { ...questionData.data, signature: null },
    });
  }

  const renderFormElement = () => {
    switch (props?.type?.title) {
      case "Text Answer":
        switch (JSON.parse(props.data).format) {
          case "short_answer":
            return (
              <TextField
                value={answerValue}
                autoComplete="off"
                required={JSON.parse(props.data).required}
                type="text"
                size="small"
                onChange={(e) => onChangeAnswerHandle(e)}
                fullWidth
              />
            );

          case "paragraph":
            return (
              <TextField
                value={answerValue}
                autoComplete="off"
                required={JSON.parse(props.data).required}
                multiline
                rows="3"
                size="small"
                onChange={(e) => onChangeAnswerHandle(e)}
                fullWidth
              />
            );

          default:
            return null;
        }
      case "Number":
        return (
          <TextField
            value={answerValue}
            required={JSON.parse(props.data).required}
            type="number"
            size="small"
            onChange={(e) => onChangeAnswerHandle(e)}
            fullWidth
          />
        );
      case "MCQ":
        return (
          <TemplateDisplayData
            id={props?.id}
            jsonData={props.data}
            questionName={props.label}
            onChange={onChangeAnswerHandle}
            setLogicAnswer={setLogicAnswer}
            flaggedItems={props.flaggedItems}
            setFlaggedItems={props.setFlaggedItems}
            repeat_Section_data={repeat_Section_data}
            duplicateQuestionId={duplicateQuestionId}
            answerValue={answerValue}
          />
        );
      case "Site":
        return (
          <TextField
            value={answerValue}
            required={JSON.parse(props.data).required}
            type="text"
            size="small"
            onChange={(e) => onChangeAnswerHandle(e)}
            fullWidth
          />
        );
      case "Location":
      case "Inspection Location":
        return (
          <Stack direction={"row"} gap={2}>
            <TextField
              value={answerValue}
              required={JSON.parse(props.data).required}
              multiline
              rows="1"
              size="small"
              onChange={(e) => onChangeAnswerHandle(e)}
              fullWidth
            />

            <Button
              variant="contained"
              startIcon={<LocationOnIcon />}
              onClick={() => setOpenMapModal(true)}
            >
              Map
            </Button>
          </Stack>
        );
      case "Signature":
        return (
          <>
            <Stack direction={"row"} gap={2}>
              <TextField
                value={answerValue}
                required={props.data && JSON.parse(props.data).required}
                multiline
                rows="1"
                size="small"
                onChange={(e) => onChangeAnswerHandle(e)}
                fullWidth
              />

              <Button
                variant="contained"
                startIcon={<DrawIcon />}
                onClick={() => setOpenMapModal(true)}
              >
                Signature
              </Button>
            </Stack>
            {(signatureImg || signaturePreview) && (
              <Box className="signature-img">
                <img
                  src={
                    signatureImg
                      ? `${BaseUrl}/storage/${signatureImg}`
                      : signaturePreview
                  }
                  alt="Signature"
                />

                <IconButton
                  onClick={() => {
                    setSignatureImg(null);
                    setSignaturePreview(null);
                    deleteSignature();
                  }}
                >
                  <DeleteIcon className="icon" />
                </IconButton>
              </Box>
            )}
          </>
        );
      case "Date & Time":
      case "Inspection Date":
        return (
          <>
            <LocalizationProvider dateAdapter={AdapterDayjs}>
              {JSON.parse(props?.data).dateRequired &&
                JSON.parse(props?.data).timeRequired && (
                  <DateTimePicker
                    format="L hh:mm"
                    fullWidth
                    value={answerValue ? dayjs(answerValue) : dayjs()}
                    sx={{
                      "& .MuiOutlinedInput-root": {
                        "& .MuiInputBase-input": {
                          padding: "8.5px 14px",
                        },
                      },
                    }}
                    onChange={(value) =>
                      onDateChangeAnswerHandle("dateTime", value)
                    }
                  />
                )}
              {!JSON.parse(props?.data).dateRequired &&
                !JSON.parse(props?.data).timeRequired && (
                  <DateTimePicker
                    format="L hh:mm"
                    fullWidth
                    value={answerValue ? dayjs(answerValue) : dayjs()}
                    sx={{
                      "& .MuiOutlinedInput-root": {
                        "& .MuiInputBase-input": {
                          padding: "8.5px 14px",
                        },
                      },
                    }}
                    onChange={(value) =>
                      onDateChangeAnswerHandle("dateTime", value)
                    }
                  />
                )}

              {JSON.parse(props?.data).dateRequired &&
                !JSON.parse(props?.data).timeRequired && (
                  <DatePicker
                    format="L hh:mm"
                    fullWidth
                    value={answerValue ? dayjs(answerValue) : dayjs()}
                    sx={{
                      "& .MuiOutlinedInput-root": {
                        "& .MuiInputBase-input": {
                          padding: "8.5px 14px",
                        },
                      },
                    }}
                    onChange={(value) =>
                      onDateChangeAnswerHandle("date", value)
                    }
                  />
                )}

              {!JSON.parse(props?.data).dateRequired &&
                JSON.parse(props?.data).timeRequired && (
                  <TimePicker
                    format="L hh:mm"
                    fullWidth
                    value={answerValue ? dayjs(answerValue) : dayjs()}
                    onChange={(value) =>
                      onDateChangeAnswerHandle("time", value)
                    }
                    sx={{
                      "& .MuiOutlinedInput-root": {
                        "& .MuiInputBase-input": {
                          padding: "8.5px 14px",
                        },
                      },
                    }}
                    disablePast
                  />
                )}
            </LocalizationProvider>
          </>
        );
      case "Boolean":
        return (
          <Stack direction={"row"} gap={2}>
            <Button
              variant={yesNo === "yes" ? "contained" : "outlined"}
              onClick={() => {
                onChangeYesNoHandle("yes");
              }}
            >
              Yes
            </Button>
            <Button
              variant={yesNo === "no" ? "contained" : "outlined"}
              onClick={() => {
                onChangeYesNoHandle("no");
              }}
            >
              No
            </Button>
          </Stack>
        );
      default:
        return (
          <Box className="form-group">
            <TextField
              value={answerValue}
              autoComplete="off"
              required={props.data && JSON.parse(props.data).required}
              type="text"
              size="small"
              onChange={(e) => onChangeAnswerHandle(e)}
              fullWidth
              helperText={
                isAnswerEmpty ? (
                  <span style={{ color: "red" }}>This field is required</span>
                ) : (
                  ""
                )
              }
              error={isAnswerEmpty}
            />
          </Box>
        );
    }
  };

  return renderFormElement();
};

export default QuestionStep;
