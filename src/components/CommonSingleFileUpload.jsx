/* eslint-disable react/prop-types */
import { useState } from "react";
import FileUploadIcon from "@mui/icons-material/FileUpload";
import { Dialog, IconButton, Stack } from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import { Close } from "@mui/icons-material";
// import { uploadFile } from "../requests/services/file";
import { InspectionDeleteAnswerFile } from "../requests/services/template";
import BaseUrl from "../requests/api";
import { uploadFile } from "../Redux/features/filesSlice";
import { useDispatch, useSelector } from "react-redux";
import Loader from "./Loader";
import { LoadingButton } from "@mui/lab";
function CommonSingleFileUpload({
  imageFile,
  setImageFile = () => {},
  width = "150px",
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [error, setError] = useState("");
  const [isHovered, setIsHovered] = useState(false);
  const uploadFileLoading = useSelector((state) => state.file.uploadFileloading);
  const [deleteLoading, setDeleteLoading] = useState(false); 
const dispatch = useDispatch();
  const handleImageChange = (e) => {
    const file = e.target.files[0];

    // Check if a file is selected
    if (!file) {
      setError("Please select an image file.");
      return;
    }

    // Check if the selected file is an image (you can add more specific checks)
    if (!file.type.startsWith("image/")) {
      setError("Please select a valid image file.");
      return;
    }

    // Reset any previous error message
    setError("");

    // const imageUrl = URL.createObjectURL(file);
    uploadFileHandler(file);
  };

  const uploadFileHandler = (file) => {
    const formData = new FormData();
    formData.append(`file`, file);
    
    dispatch(uploadFile(formData)).then((response) => {
      setImageFile(response.payload.data);
    });
  };

  const deleteFileHandler = (id) => {
    console.log(id);
    if (id) {
      setDeleteLoading(true); 
      InspectionDeleteAnswerFile({ id })
        .then((response) => {
          console.log("response file delete", response);
          setImageFile(null);
          setIsOpen(false);
        })
        .catch((error) => {
          setIsOpen(false);
          console.error(error);
        })
        .finally(() => {
          setDeleteLoading(false);
        });
    }
  };

  return (
    <label htmlFor="raised-button-file">
      {
        uploadFileLoading ? (
          <Loader />
        ):(

        
      <Stack
        direction={"row"}
        justifyContent={"center"}
        alignItems={"center"}
        bgcolor={"white"}
        width={width}
        height={"150px"}
        padding={2}
        borderRadius={2}
        position={"relative"}
        sx={{
          border: "1px dashed grey",
        }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {
          
        }


        {!imageFile && <FileUploadIcon />}

        {!imageFile && (
          <input
          
            id="raised-button-file"
            hidden
            type="file"
            accept="image/*"
            onChange={handleImageChange}
          />
        )}

        {error && <div>{error}</div>}

        {imageFile && (
          <img
            src={`${BaseUrl}/storage/uploads/${imageFile.path.split("/")[1]}`}
            alt="Uploaded Preview"
            style={{ width: "100%" }}
          />
        )}

        {imageFile && isHovered && (
          <EditIcon
            onClick={() => setIsOpen(true)}
            style={{
              position: "absolute",
              top: "0%",
              right: "-8%",
              transform: "translate(-50%, -50%)",
              color: "white",
              backgroundColor: "rgba(0, 0, 0, 0.5)",
              borderRadius: "50%",
              padding: "5px",
              cursor: "pointer",
            }}
          />
        )}

        {imageFile && (
          <Dialog
            open={isOpen}
            onClose={() => setIsOpen(false)}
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
                color:"white"
              }}
              onClick={() => setIsOpen(false)}
            >
              <Close fontSize="large" />
            </IconButton>

              <div className="div" style={{color:"white"}}>
            <LoadingButton
            loading={deleteLoading}
            style={{
              display: "flex",
              width: "40px",
              height: "40px",
              position: "fixed",
              top: 30,
              right: 0,
              marginRight: "80px",
              color:"white"
            }}
            onClick={() => deleteFileHandler(imageFile.id)}
            
            >
              {
                !deleteLoading && 
                <DeleteIcon />
              }
            </LoadingButton>
              </div>
            <img
              style={{ width: "100%", objectFit: "cover" }}
              src={`${BaseUrl}/storage/uploads/${imageFile.path.split("/")[1]}`}
              alt="Uploaded Preview"
            />
          </Dialog>
        )}
      </Stack>

)
}
    </label>
  );
}

export default CommonSingleFileUpload;
