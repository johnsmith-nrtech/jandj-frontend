import { useState } from "react";
import {
  IconButton,
  Modal,
  Typography,
  Box,
  TextField,
  Stack,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { LoadingButton } from "@mui/lab";
import { useDispatch, useSelector } from "react-redux";
import PropTypes from "prop-types";
import {
  addTemplateQuestionRequest,
  setFetchTemplateData,
} from "../../Redux/features/TemplateSlice";
import { useParams } from "react-router-dom";

const FishBoneAddQuestion = ({ open, setOpen, sectionId }) => {
  const dispatch = useDispatch();
  const { addTemplateQuestionLoader, fetchTemplateData } = useSelector(
    (state) => state.template
  );
  const { parameter, inspectionId } = useParams();
  const inspection = useSelector(
    (state) => state?.fivewhystartinspection?.data?.data
  );
  const [text, setText] = useState("");
  const [error, setError] = useState(false);
  const addQuestionInSection = (templateData, question) => {
    const clonedTemplateData = JSON.parse(JSON.stringify(templateData));
    for (let i = 0; i < clonedTemplateData[0].children.length; i++) {
      if (clonedTemplateData[0].children[i].uId === sectionId) {
        clonedTemplateData[0].children[i].children.push(question);
      }
    }

    return { ...fetchTemplateData, pages: clonedTemplateData };
  };

  // console.log("inspection?id.",inspection.id);
  const handleAddQuestion = async () => {
    if (text.trim() === "") {
      setError(true);
      return;
    }
    try {
      if (location.pathname === `/template-fishbone/${parameter}`) {
        //  console.log("parameterparameter",parameter);
        const originalPromiseResult = await dispatch(
          addTemplateQuestionRequest({
            inspection_id: inspection?.id,
            section_id: sectionId,
            title: text,
            description: text,
          })
        ).unwrap();

        try {
          const newData = addQuestionInSection(
            fetchTemplateData.pages,
            originalPromiseResult
          );
          dispatch(setFetchTemplateData(newData));
          setOpen();
        } catch (rejectedValueOrSerializedError) {
          console.log(rejectedValueOrSerializedError);
        }
      }

      if (
        location.pathname ===
        `/template-fishbone-resume/${parameter}/${inspectionId}`
      ) {
        // console.log("inspectionIdinspectionId",inspectionId);
        const originalPromiseResult = await dispatch(
          addTemplateQuestionRequest({
            inspection_id: inspectionId,
            section_id: sectionId,
            title: text,
            description: text,
          })
        ).unwrap();

        try {
          const newData = addQuestionInSection(
            fetchTemplateData.pages,
            originalPromiseResult
          );
          dispatch(setFetchTemplateData(newData));
          setOpen();
        } catch (rejectedValueOrSerializedError) {
          console.log(rejectedValueOrSerializedError);
        }
      }
    } catch (rejectedValueOrSerializedError) {
      console.log(rejectedValueOrSerializedError);
    }
    setText("");
  };

  return (
    <Modal open={open} onClose={setOpen}>
      <Box
        sx={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: 600,
          bgcolor: "background.paper",
          border: "2px solid #000",
          boxShadow: 24,
          p: 4,
        }}
      >
        <>
          <Stack direction={"row"} justifyContent={"end"}>
            <IconButton className="close-icon-btn" onClick={setOpen}>
              <CloseIcon />
            </IconButton>
          </Stack>

          <Box className="feedback-section w-100">
            <Typography mb={2} component="legend">
              Please Enter Question
            </Typography>
            <TextField
              size="small"
              sx={{ width: "100%" }}
              onChange={(e) => {
                setText(e.target.value);
                setError(false);
              }}
              error={error}
              helperText={error ? "Please enter a question" : ""}
              value={text}
            />

            <Stack direction={"row"} justifyContent={"end"} mt={2}>
              <LoadingButton
                loading={addTemplateQuestionLoader}
                variant="contained"
                color="primary"
                onClick={handleAddQuestion}
              >
                done
              </LoadingButton>
            </Stack>
          </Box>
        </>
      </Box>
    </Modal>
  );
};

FishBoneAddQuestion.propTypes = {
  open: PropTypes.bool,
  setOpen: PropTypes.func,
  sectionId: PropTypes.number,
};

export default FishBoneAddQuestion;
