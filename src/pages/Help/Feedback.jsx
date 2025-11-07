import {
  IconButton,
  Box,
  Stack,
  TextField,
  Typography,
  Dialog,
  RadioGroup,
  FormControlLabel,
  Radio,
  Select,
  MenuItem,
} from "@mui/material";

import { Close } from "@mui/icons-material";
import { useState } from "react";
import { FeedBackStore } from "../../requests/services/feedback";
import FileUploadIcon from "@mui/icons-material/FileUpload";
import DeleteIcon from "@mui/icons-material/Delete";
import { LoadingButton } from "@mui/lab";
import toast from "react-hot-toast";

const Feedback = () => {
  const [text, setText] = useState("");
  const [screenShots, setScreenShots] = useState([]);
  const [value, setValue] = useState("medium");
  const [isOpen, setIsOpen] = useState(false);
  const [selectedImageIndex, setSelectedImageIndex] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedOption, setSelectedOption] = useState("");

  const handleFieldFocus = (fieldName) => {
    setFeedbackerror((prevErrors) => ({
      ...prevErrors,
      [fieldName]: "",
    }));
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
        toast.success(response.data.message);
        console.log("Feedback saved successfully");
        setText("");
        setIsLoading(false);
      } else {
        console.error("Error saving feedback:", response.statusText);
      }
    } catch (error) {
      console.error("Error saving feedback:", error.message);
    }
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
    <Box p={4}>
      <>
        <Box className="modal-upper" mb={3}>
          <Typography
            id="modal-modal-title"
            variant="h5"
            component="h2"
            className="modal-head"
          >
            Send Feedback
          </Typography>
        </Box>

        <Box bgcolor={"white"} p={4}>
          <Box>
            <Typography component="h4">Select Option:</Typography>

            <Select
              value={selectedOption}
              id={"outlined-required-status"}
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

          <Typography className="mt-4" component="h4">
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
          <Box>
            <Typography className="mt-3" component="h4">
              Priority:
            </Typography>

            <RadioGroup
              row
              aria-labelledby="demo-row-radio-buttons-group-label"
              name="row-radio-buttons-group"
              onChange={(event) => setValue(event.target.value)}
              value={value}
            >
              <FormControlLabel value="low" control={<Radio />} label="Low" />
              <FormControlLabel
                value="medium"
                control={<Radio />}
                label="Medium"
              />
              <FormControlLabel value="high" control={<Radio />} label="High" />
            </RadioGroup>
          </Box>

          <Box mt={3} width={"100%"}>
            <Typography component="h4">Capture and Share:</Typography>

            <label htmlFor="raised-button-file" className="w-100">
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
                <Close fontSize="large" />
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
                <DeleteIcon color="white" />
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
  );
};

export default Feedback;
