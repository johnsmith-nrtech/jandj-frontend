/* eslint-disable react/no-children-prop */
/* eslint-disable react/prop-types */
import { useEffect, useState, useRef } from "react";
import {
  Card,
  IconButton,
  Box,
  Button,
  TextField,
  Typography,
  Stack,
  Drawer,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import { hasNotEmptyKeys } from "../helpers/check";
import CommonFileUpload from "./CommonFileUpload";
import SectionQuestion from "./SectionQuestion";
import CreateAction from "./ActionComponents/CreateAction";
import QuestionStep from "./QuestionStep";
import SignatureModal from "./SignatureModal";
import { forRepeatSection } from "./Utilites";

const TemplateStep1Field = (props) => {
  const { questionDataForRepeat, setQuestionDataForRepeat } = props;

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
  const [openUploader, setOpenUploader] = useState(false);
  const [openDrawer, setOpenDrawer] = useState(false);
  const [openMapModal, setOpenMapModal] = useState(false);
  const [signatureImg, setSignatureImg] = useState(null);
  const [logicAnswer, setLogicAnswer] = useState(null);

  const [signaturePreview, setSignaturePreview] = useState("");
  const textFieldRef = useRef(null);

  // set data in local storage
  const setLocalStorage = (object) => {
    let retrievedDataArray = JSON.parse(localStorage.getItem("questionArray"));
    if (object.type === "duplicate") {
      const separatedData = {};

      object?.data?.forEach((item) => {
        if (!separatedData[item.questionId]) {
          separatedData[item.questionId] = {
            data: [],
            type: "duplicate",
          };
        }

        separatedData[item.questionId].data.push(item);
      });
      retrievedDataArray = { ...retrievedDataArray, ...separatedData };
    } else {
      retrievedDataArray[props.id] = object;
    }
    localStorage.setItem("questionArray", JSON.stringify(retrievedDataArray));
  };

  const uploadedFile = (uFile, addFile = true) => {
    if (props?.repeat_Section_data) {
      forRepeatSection(
        "media",
        addNotes.noteText,
        props.duplicateQuestionId,
        questionDataForRepeat,
        setQuestionDataForRepeat,
        setLocalStorage,
        addFile,
        uFile
      );
    } else {
      setQuestionData((prevData) => {
        let updatedMedia;
        if (addFile) {
          updatedMedia = [...prevData.data.media, uFile];
        } else {
          updatedMedia = [...prevData.data.media.filter((f) => f.id !== uFile)];
        }
        const newData = {
          ...prevData,
          data: {
            ...prevData.data,
            media: updatedMedia,
          },
        };
        setLocalStorage({ ...newData });
        return newData;
      });
    }
  };

  const handleFocus = () => {
    // Scroll to the focused TextField
    if (textFieldRef.current) {
      textFieldRef.current.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    }
  };

  const [addNotes, setAddNotes] = useState({
    saveBtn: true,
    displayNotes:
      hasNotEmptyKeys(props.answer) && props.answer.notes ? true : false,
    displayDelete: false,
    noteText:
      hasNotEmptyKeys(props.answer) && props.answer.notes
        ? props.answer.notes
        : "",
    callBtnText: "Add",
    questionId: "",
  });

  // for note
  function addNoteFun() {
    setAddNotes((prevNotes) => ({
      ...prevNotes,
      displayDelete: true,
      displayNotes: false,
      callBtnText: "Edit",
      questionId: props.id,
    }));

    if (props?.repeat_Section_data) {
      forRepeatSection(
        "answerNote",
        addNotes.noteText,
        props.duplicateQuestionId,
        questionDataForRepeat,
        setQuestionDataForRepeat,
        setLocalStorage
      );
    } else {
      setQuestionData((prevData) => ({
        ...prevData,
        data: {
          ...prevData.data,
          answerNote: addNotes.noteText,
        },
      }));
      setLocalStorage({
        ...questionData,
        data: { ...questionData.data, answerNote: addNotes.noteText },
      });
    }
  }

  function cancleNoteFun() {
    if (props?.repeat_Section_data) {
      forRepeatSection(
        "answerNote",
        "",
        props.duplicateQuestionId,
        questionDataForRepeat,
        setQuestionDataForRepeat,
        setLocalStorage
      );
    } else {
      setQuestionData((prevData) => ({
        ...prevData,
        data: {
          ...prevData.data,
          answerNote: "",
        },
      }));
      setLocalStorage({
        ...questionData,
        data: { ...questionData.data, answerNote: "" },
      });
    }
  }

  useEffect(() => {
    if (props?.type?.have_score === 0) {
      props?.setIsScore({ have_score: false });
    } else {
      props?.setIsScore({ have_score: true });
    }

    if (props?.repeat_Section_data) {
      if (props.answer.data) {
        for (let i = 0; i < props.answer.data.length; i++) {
          setQuestionDataForRepeat((prevData) => ({
            ...prevData,
            data: Array.isArray(prevData.data)
              ? [
                  ...prevData.data,
                  {
                    duplicateSectionId:
                      props.answer.data[i].duplicateSectionId * 1,
                    dublicateId: props.answer.data[i].dublicateId,
                    questionId: props.answer.data[i]?.question_id,
                    answer: props.answer.data[i]?.answer,
                    answerNote: "",
                    signature: null,
                    media: [],
                    actions: null,
                  },
                ]
              : [
                  {
                    duplicateSectionId:
                      props.answer.data[i].duplicateSectionId * 1,
                    dublicateId: props.answer.data[i].dublicateId,
                    questionId: props.answer.data[i]?.question_id,
                    answer: props.answer.data[i]?.answer,
                    answerNote: "",
                    signature: null,
                    media: [],
                    actions: null,
                  },
                ],
            type: "duplicate",
          }));
        }
      } else {
        setQuestionDataForRepeat((prevData) => ({
          ...prevData,
          data: Array.isArray(prevData.data)
            ? [
                ...prevData.data,
                {
                  duplicateSectionId: props.duplicateSectionId,
                  dublicateId: props.duplicateQuestionId,
                  questionId: props?.id,
                  answer: "",
                  answerNote: "",
                  signature: null,
                  media: [],
                  actions: null,
                },
              ]
            : [
                {
                  duplicateSectionId: props.duplicateSectionId,
                  dublicateId: "0.0",
                  questionId: props?.id,
                  answer: "",
                  answerNote: "",
                  signature: null,
                  media: [],
                  actions: null,
                },
              ],
          type: "duplicate",
        }));
      }
    } else {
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
    }
  }, []);

  useEffect(() => {}, [questionData]);

  const getAnswerValue = () => {
    let answer;
    if (props.duplicateQuestionId) {
      const indexToUpdate = Array.isArray(questionDataForRepeat.data)
        ? questionDataForRepeat.data.find(
            (item) => item.dublicateId === props.duplicateQuestionId
          )?.answer
        : questionDataForRepeat.data.answer;
      answer = indexToUpdate;
    } else {
      answer =
        props?.id === questionData?.data.questionId
          ? questionData?.data?.answer
          : "";
    }

    return answer;
  };
  // console.log(props.duplicateQuestionId);

  // console.log(getAnswerValue());
  return (
    <>
      <Card
        for_test={props?.hasLogics}
        id={props?.id}
        dublicate_data_id={props?.duplicateQuestionId}
        sx={{
          p: 3,
          mb: 3,
          marginTop: "24px",
          display:
            !props?.hasLogics ||
            props?.hasLogics === "false" ||
            props?.logicAnswer === "question " + props?.questionId
              ? "block"
              : "none",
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

        <QuestionStep
          props={props}
          questionData={questionData}
          setQuestionData={setQuestionData}
          questionDataForRepeat={questionDataForRepeat}
          setQuestionDataForRepeat={setQuestionDataForRepeat}
          setLocalStorage={setLocalStorage}
          setLogicAnswer={setLogicAnswer}
          setOpenMapModal={setOpenMapModal}
          signatureImg={signatureImg}
          setSignatureImg={setSignatureImg}
          signaturePreview={signaturePreview}
          setSignaturePreview={setSignaturePreview}
          repeat_Section_data={props?.repeat_Section_data}
          duplicateQuestionId={props?.duplicateQuestionId}
          setIsScore={props?.setIsScore}
          answerValue={getAnswerValue()}
          isAnswerEmpty={props.isAnswerEmpty}
          setIsAnswerEmpty={props.setIsAnswerEmpty}
        />

        <SignatureModal
          props={props}
          openMapModal={openMapModal}
          setOpenMapModal={setOpenMapModal}
          setSignatureImg={setSignatureImg}
          setSignaturePreview={setSignaturePreview}
          setQuestionData={setQuestionData}
          questionDataForRepeat={questionDataForRepeat}
          setQuestionDataForRepeat={setQuestionDataForRepeat}
          setLocalStorage={setLocalStorage}
          repeat_Section_data={props?.repeat_Section_data}
          duplicateQuestionId={props?.duplicateQuestionId}
        />

        {addNotes.noteText.length > 0 && !addNotes.displayNotes && (
          <Stack
            direction={"row"}
            justifyContent={"space-between"}
            alignItems={"center"}
            className="note-text"
          >
            <Typography
              variant="h5"
              component="h5"
              className="modal-head"
              color={"rgb(31, 37, 51)"}
              fontSize={"1rem"}
              textTransform={"capitalize"}
            >
              {addNotes.questionId === props.id && addNotes.noteText}
            </Typography>
            {addNotes.noteText.length > 0 && (
              <IconButton
                className="delete-btn"
                onClick={() => {
                  setAddNotes((prevNotes) => ({
                    ...prevNotes,
                    noteText: "",
                    displayNotes: false,
                    callBtnText: "Add",
                  }));
                  cancleNoteFun();
                }}
                color="danger"
              >
                <DeleteIcon />
              </IconButton>
            )}
          </Stack>
        )}

        {addNotes.displayNotes && (
          <Box className="form-group add-notes" pt={2}>
            <TextField
              value={addNotes.questionId === props.id && addNotes.noteText}
              multiline
              onFocus={handleFocus}
              id="addNotes"
              rows="3"
              size="small"
              onChange={(e) => {
                e.target.value.length > 0
                  ? setAddNotes((prevObj) => ({
                      ...prevObj,
                      noteText: e.target.value,
                      saveBtn: false,
                    }))
                  : setAddNotes((prevObj) => ({
                      ...prevObj,
                      noteText: "",
                      saveBtn: true,
                      callBtnText: "Add",
                    }));
              }}
              fullWidth
            />

            <Box className="btns-box" pt={2}>
              <Stack direction={"row"} gap={2}>
                <Button
                  variant="contained"
                  className="save-btn"
                  disabled={addNotes.saveBtn}
                  onClick={() => addNoteFun()}
                >
                  Save
                </Button>
                <Button
                  variant="outlined"
                  className="cancel-btn"
                  onClick={() => {
                    setAddNotes((prevNotes) => ({
                      ...prevNotes,
                      displayNotes: false,
                    }));
                  }}
                >
                  Cancel
                </Button>
              </Stack>
            </Box>
          </Box>
        )}

        <CommonFileUpload
          changeUFiles={uploadedFile}
          uFiles={
            props?.repeat_Section_data &&
            Array.isArray(questionDataForRepeat.data)
              ? questionDataForRepeat.data.find(
                  (item) => item.dublicateId === props.duplicateQuestionId
                )?.media
              : questionData?.data?.media
          }
          display={openUploader ? "block" : "none"}
        />

        <Stack direction={"row"} justifyContent={"end"} pt={2} gap={1}>
          <Button
            variant="outlined"
            onClick={() => {
              setAddNotes((prevObj) => ({
                ...prevObj,
                displayNotes: true,
                questionId: props.id,
              }));
            }}
          >
            {addNotes.questionId === props.id ? addNotes.callBtnText : "Add"}{" "}
            Note
          </Button>
          <Button
            variant="outlined"
            onClick={() => setOpenUploader(!openUploader)}
          >
            Add Attachment
          </Button>
          {/* <Button
                variant="outlined"
                onClick={() => setOpenDrawer(!openDrawer)}
              >
                Create Action
              </Button> */}
        </Stack>
      </Card>

      {props.children.length > 0 &&
        props.children.map((objChild) => (
          <SectionQuestion
            navId={objChild.id.split(" ")[1]}
            objectChild={objChild}
            title={objChild.title}
            answers={props.answers}
            children={objChild.children}
            key={`child-${objChild.uId}`}
            logicAnswer={logicAnswer}
            repeat_Section_data={props?.repeat_Section_data}
            isScore={props.isScore}
            setIsScore={props.setIsScore}
            questionData={questionData}
            // setQuestionData={setQuestionData}
            // questionDataForRepeat={questionDataForRepeat}
            setQuestionDataForRepeat={setQuestionDataForRepeat}
          />
        ))}

      <Drawer
        anchor={"right"}
        open={openDrawer}
        onClose={() => setOpenDrawer(false)}
      >
        <CreateAction setToggleDrawer={setOpenDrawer} actionId={""} />
      </Drawer>
    </>
  );
};

export default TemplateStep1Field;
