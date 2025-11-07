import { useState, useEffect } from "react";
import { Box, TextField, Typography } from "@mui/material";
// import { uploadFile } from "../../requests/services/file";
import { addVideo } from "../../Redux/features/VideoSlice";
import { useDispatch, useSelector } from "react-redux";
import { LoadingButton } from "@mui/lab";
import toast from "react-hot-toast";
import { uploadFile } from "../../Redux/features/filesSlice";

const AddVideo = ({ setAddVideoPopup }) => {
  // Add setAddVideoPopup as a parameter
  const dispatch = useDispatch();
  const { videos, status } = useSelector((state) => state.video);

  const [videoData, setVideoData] = useState({
    title: "",
    path: "",
  });
  const [isTitleValid, setIsTitleValid] = useState(false); // State to track title validity

  const handleChange = (e) => {
    const { name, value } = e.target;
    setVideoData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
    setIsTitleValid(value.trim() !== ""); // Check if the title is not empty
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];

    const formData = new FormData();
    formData.append(`file`, file);
    // uploadFile(formData).then((response) => {
    //   setVideoData({
    //     ...videoData,
    //     path: response.data.data.path,
    //   });
    // });

    dispatch(uploadFile(formData)).then((response) => {
      setVideoData({
        ...videoData,
        path: response.payload.data.path,
      });
    });
  };


  // console.log(videoData);
  const handleSubmit = () => {
    if (isTitleValid) {
      // Only dispatch if title is valid
      dispatch(addVideo(videoData));
    }
  };

  useEffect(() => {
    if (videos.message) {
      toast.success(videos.message);
      setVideoData({
        title: "",
        path: "",
      });
      //   setAddVideoPopup(true);
    }
  }, [videos]);

  return (
    <Box p={2}>
      <Typography variant="h6">Add Video</Typography>
      <Box mt={2}>
        <TextField
          label="Title"
          variant="outlined"
          fullWidth
          name="title"
          value={videoData.title}
          onChange={handleChange}
          error={!isTitleValid} // Apply error state based on title validity
          helperText={!isTitleValid ? "Title is required" : ""}
        />
      </Box>

      <Box mt={2}>
        <input type="file" accept="video/*" onChange={handleFileChange} />
      </Box>
      <Box mt={2} textAlign="right">
        <LoadingButton
          loading={status}
          variant="contained"
          color="primary"
          onClick={handleSubmit}
          disabled={!isTitleValid} // Disable button if title is not valid
        >
          Upload
        </LoadingButton>
      </Box>
    </Box>
  );
};

export default AddVideo;
