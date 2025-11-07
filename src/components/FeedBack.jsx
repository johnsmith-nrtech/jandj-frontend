/* eslint-disable no-unused-vars */
/* eslint-disable react/prop-types */
import {
  IconButton,
  Box,
  Stack,
  TextField,
  Button,
  Modal,
  Typography,
  Dialog,
  RadioGroup,
  FormControlLabel,
  Radio,
  Select,
  MenuItem,
} from "@mui/material";
import Snackbar from "@mui/material/Snackbar";
import MuiAler from "@mui/material/Alert";
import CloseIcon from "@mui/icons-material/Close";
import { Close } from "@mui/icons-material";
import { useState } from "react";
import { FeedBackStore } from "../requests/services/feedback";
import FileUploadIcon from "@mui/icons-material/FileUpload";
import DeleteIcon from "@mui/icons-material/Delete";
import { LoadingButton } from "@mui/lab";

const FeedBackModal = ({
  open = false,
  setOpen = () => {},
  type = "modal-box-signature",
}) => {
  const [text, setText] = useState("");
  const [screenShots, setScreenShots] = useState([]);
  const [value, setValue] = useState("medium");
  const [isOpen, setIsOpen] = useState(false);
  const [selectedImageIndex, setSelectedImageIndex] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [focusedField, setFocusedField] = useState(null);
  const [selectedOption, setSelectedOption] = useState("");
  const [feedbackResponeMassge, SetfeedbackResponeMassge] = useState([]);
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  // console.log("feedbackResponeMassge:", feedbackResponeMassge);
  const handleFieldFocus = (fieldName) => {
    setFocusedField(fieldName);

    setFeedbackerror((prevErrors) => ({
      ...prevErrors,
      [fieldName]: "",
    }));
  };

  const openHandle = () => {
    setOpen(!open);
  };

  const handleImageChange = (e) => {
    const files = e.target.files;

    if (files.length > 0) {
      const newScreenShots = [];

      for (let i = 0; i < files.length; i++) {
        const reader = new FileReader();

        reader.onloadend = () => {
          const base64Image = reader.result;
          newScreenShots.push(base64Image);
          setScreenShots([...screenShots, ...newScreenShots]);
        };

        reader.readAsDataURL(files[i]);
      }
    }
  };

  const [feedbackerror, setFeedbackerror] = useState({
    Feedback_massage: "",
  });

  const saveFeedBack = async () => {
    setIsLoading(true);
    const errors = {};
    let hasError = false;

    if (!text.trim()) {
      setIsLoading(false);
      errors.Feedback_massage = "Feedback is required.";
      hasError = true;
    }

    if (hasError) {
      setFeedbackerror(errors);
      return;
    }

    try {
      const feedbackData = {
        text: text,
        priority: value,
        media: screenShots,
        selectedOption: selectedOption,
      };

      const response = await FeedBackStore(feedbackData);

      if (response.status === 200) {
        SetfeedbackResponeMassge(response.data.message);
        setSnackbarOpen(true); // Open the Snackbar on success
        console.log("Feedback saved successfully");
        setText("");
        setIsLoading(false);
        openHandle();
        // setTimeout(() => {
        // }, 2000);

        // SetfeedbackResponeMassge(response.data.message)
        // console.log("response",response.data.message);
        // // console.log("Feedback saved successfully");
        // openHandle();
        // setText("");
        // setIsLoading(false);
      } else {
        console.error("Error saving feedback:", response.statusText);
      }
    } catch (error) {
      console.error("Error saving feedback:", error.message);
    }
  };

  const handleSnackbarClose = () => {
    setSnackbarOpen(false);
  };
  const handleText = (e) => {
    setText(e.target.value);
  };

  const openImageSlider = (index) => {
    setIsOpen(true);
    setSelectedImageIndex(index);
  };

  const closeImageSlider = () => {
    setIsOpen(false);
    setSelectedImageIndex(null);
  };

  const handleDropdownChange = (event) => {
    setSelectedOption(event.target.value);
  };

  const deleteImage = () => {
    if (selectedImageIndex !== null) {
      const updatedScreenShots = [...screenShots];
      updatedScreenShots.splice(selectedImageIndex, 1);
      setScreenShots(updatedScreenShots);
      closeImageSlider();
    }
  };

  return (
    <>
      <Modal
        className="feedback-modal"
        sx={{ overflow: "scroll" }}
        open={open}
        onClose={openHandle}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box className="feedback-modal-box" sx={{ overflowY: "auto" }}>
          <>
            <Box className="modal-upper">
              <Typography
                id="modal-modal-title"
                variant="h5"
                component="h2"
                className="modal-head"
              >
                Send Feedback
              </Typography>

              <IconButton onClick={openHandle}>
                <CloseIcon />
              </IconButton>
            </Box>

            <Box className="feedback-section w-100">
              <Box className="d-flex flex-column mt-3">
                <Typography component="legend">Select Option:</Typography>
                <Select
                  value={selectedOption}
                  onChange={handleDropdownChange}
                  fullWidth
                  size="small"
                  displayEmpty
                >
                  <MenuItem value="">
                    <em>Select Feedback Option</em>
                  </MenuItem>
                  <MenuItem value={"Feedback"}>Feedback</MenuItem>
                  <MenuItem value={"Bug Report"}>Bug Report</MenuItem>
                  <MenuItem value={"Change Request"}>Change Request</MenuItem>
                  <MenuItem value={"New Request"}>New Request</MenuItem>
                </Select>
              </Box>

              <Typography className="mt-4" component="legend">
                Message For Us:
              </Typography>
              <TextField
                sx={{ width: "100%" }}
                onChange={handleText}
                error={Boolean(feedbackerror.Feedback_massage)}
                helperText={feedbackerror.Feedback_massage}
                onFocus={() => handleFieldFocus("Feedback_massage")}
                value={text}
                multiline
                rows={2}
              ></TextField>
              <Typography className="mt-3" component="legend">
                Priority:
              </Typography>
              <Box className="d-flex justify-content-center">
                <RadioGroup
                  row
                  aria-labelledby="demo-row-radio-buttons-group-label"
                  name="row-radio-buttons-group"
                  onChange={(event) => setValue(event.target.value)}
                  value={value}
                >
                  <FormControlLabel
                    value="low"
                    control={<Radio />}
                    label="Low"
                  />
                  <FormControlLabel
                    value="medium"
                    control={<Radio />}
                    label="Medium"
                  />
                  <FormControlLabel
                    value="high"
                    control={<Radio />}
                    label="High"
                  />
                </RadioGroup>
              </Box>

              <Box className="d-flex flex-column mt-3">
                <Typography component="legend">Capture and Share:</Typography>

                <label htmlFor="raised-button-file">
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      padding: "20px",
                      border: "1px dashed grey",
                      borderRadius: "10px",
                      background: "white",
                      width: "100%",
                      height: "150px",
                      overflow: "auto",
                    }}
                  >
                    <FileUploadIcon />
                    <input
                      id="raised-button-file"
                      hidden
                      type="file"
                      accept="image/*"
                      onChange={handleImageChange}
                    />
                  </Box>
                </label>
                <Stack direction={"row"} my={2} gap={2}>
                  {screenShots &&
                    screenShots.length > 0 &&
                    screenShots.map((base64Image, index) => (
                      <img
                        key={index}
                        width={60}
                        src={base64Image}
                        alt={`Uploaded Preview ${index + 1}`}
                        onClick={() => openImageSlider(index)}
                      />
                    ))}
                </Stack>

                <Dialog
                  open={isOpen}
                  onClose={closeImageSlider}
                  maxWidth="md"
                  sx={{ zIndex: "9999", backgroundColor: "transparent" }}
                >
                  <IconButton
                    style={{
                      display: "flex",
                      width: "40px",
                      height: "40px",
                      position: "fixed",
                      top: 30,
                      right: 0,
                      marginRight: "20px",
                    }}
                    onClick={closeImageSlider}
                  >
                    <Close fontSize="large" sx={{ color: "white" }} />
                  </IconButton>
                  <IconButton
                    style={{
                      display: "flex",
                      width: "40px",
                      height: "40px",
                      position: "fixed",
                      top: 30,
                      right: 0,
                      marginRight: "80px",
                    }}
                    onClick={deleteImage}
                  >
                    <DeleteIcon color="white" sx={{ color: "red" }} />
                  </IconButton>
                  {selectedImageIndex !== null && (
                    <img
                      style={{ width: "100%", objectFit: "cover" }}
                      src={screenShots[selectedImageIndex]}
                      alt="Uploaded Preview"
                    />
                  )}
                </Dialog>
              </Box>
              <Box className="feedback-btns">
                <LoadingButton
                  loading={isLoading}
                  variant="contained"
                  color="primary"
                  onClick={saveFeedBack}
                >
                  send
                </LoadingButton>
              </Box>
            </Box>
          </>
        </Box>
      </Modal>
      <Snackbar
        open={snackbarOpen}
        autoHideDuration={6000} // Adjust as needed
        onClose={handleSnackbarClose}
      >
        <MuiAler
          onClose={handleSnackbarClose}
          severity="success"
          elevation={6}
          variant="filled"
        >
          {feedbackResponeMassge}
        </MuiAler>
      </Snackbar>
    </>
  );
};

export default FeedBackModal;
