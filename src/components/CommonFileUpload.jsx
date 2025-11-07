/* eslint-disable react/no-unescaped-entities */
/* eslint-disable react/prop-types */
import { useState, useCallback, useMemo } from "react";
import { useDropzone } from "react-dropzone";
import CommonClickableSlider from "./CommonClickableSlider";
import { IconButton, Box, Stack } from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import {
  InspectionDeleteAnswerFile,
  InspectionUploadAnswerFile,
} from "../requests/services/template";

// const uploadFile = (file) => {
//   // for (let i = 0; i < files.length; i++) {
//     // if (files[i].size > 1024) {
//     //   setFileSize(false);
//     //   setFileUploadProgress(false);
//     //   setFileUploadResponse(null);
//     //   return;
//     // }

//     formData.append(`file`, file)

//     // const formData = new FormData();
//     // formData.append('files', files[i]);

//     InspectionUploadAnswerFile({ id: props.id , files:formData}).then(response => {
//       console.log('response file upload',files);
//     });

//   // }

//   const requestOptions = {
//     method: 'POST',
//     body: formData
//   };
//   // fetch(FILE_UPLOAD_BASE_ENDPOINT+'/upload', requestOptions)
//   //   .then(async response => {
//   //       const isJson = response.headers.get('content-type')?.includes('application/json');
//   //       const data = isJson && await response.json();

//   //       // check for error response
//   //       if (!response.ok) {
//   //           // get error message
//   //           const error = (data && data.message) || response.status;
//   //           setFileUploadResponse(data.message);
//   //           return Promise.reject(error);
//   //       }

//   //      console.log(data.message);
//   //      setFileUploadResponse(data.message);
//   //   })
//   //   .catch(error => {
//   //       console.error('Error while uploading file!', error);
//   //   });
//   // setFileUploadProgress(false);
// };

const baseStyle = {
  flex: 1,
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  padding: "20px",
  borderWidth: 2,
  borderRadius: 2,
  borderColor: "#eeeeee",
  borderStyle: "dashed",
  backgroundColor: "#fafafa",
  color: "#bdbdbd",
  outline: "none",
  transition: "border .24s ease-in-out",
};

const focusedStyle = {
  borderColor: "#2196f3",
};

const acceptStyle = {
  borderColor: "#00e676",
};

const rejectStyle = {
  borderColor: "#ff1744",
};

const CommonFileUpload = ({
  display = "none",
  uFiles = [],
  changeUFiles = () => {},
  report = false,
}) => {
  // const [files, setFiles] = useState([]);
  // const [insideUploadedFiles, setInsideUploadedFiles] = useState([]);
  const [errorMessage, setErrorMessage] = useState("");
  const imagesAcceptedType = [
    "image/jpeg",
    "image/jpg",
    "image/png",
    "jpeg",
    "jpg",
    "png",
    "jfif",
  ];
  const videosAcceptedType = ["video/mp4", "mp4"];
  const documentsAcceptedType = ["application/pdf", "pdf"];
  const acceptedTypes = [
    "application/pdf",
    "image/jpeg",
    "image/jpg",
    "image/png",
    "video/mp4",
  ];

  const uploadFile = (file) => {
    // console.log(file);
    const formData = new FormData();
    formData.append(`file`, file);
    InspectionUploadAnswerFile(formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }).then((response) => {
      // setInsideUploadedFiles((prev) => [...prev, response.data.data]);
      changeUFiles(response.data.data);
    });
  };

  const deleteFile = (id) => {
    console.log("id to be removed", id);
    if (id) {
      InspectionDeleteAnswerFile({ id: id })
        .then((response) => {
          console.log("response file delete", response);
          changeUFiles(id, false);
        })
        .catch((error) => {
          console.error(error);
        });
    }
  };

  const onDrop = useCallback((acceptedFiles) => {
    // Define accepted file types and size limitations
    // const acceptedTypes = ["application/pdf", "image/jpeg", "image/jpg", "image/png", "video/mp4"];
    const maxSize = {
      "application/pdf": 20 * 1024 * 1024, // 20 MB
      "image/jpeg": 10 * 1024 * 1024, // 10 MB
      "image/jpg": 10 * 1024 * 1024, // 10 MB
      "image/png": 10 * 1024 * 1024, // 10 MB
      // "video/*": 3 * 1024 * 1024, // 3 MB
      "video/mp4": 3 * 1024 * 1024,
    };

    const filteredFiles = acceptedFiles.filter((file) => {
      const fileType = file.type;
      const fileSize = file.size;

      if (acceptedTypes.includes(fileType) && fileSize <= maxSize[fileType]) {
        setErrorMessage("");
        return true;
      } else {
        setErrorMessage("Invalid file type or size exceeded.");
        return false;
      }
    });

    // acceptedFiles.forEach((file) => {
    //     const reader = new FileReader()

    //     reader.onabort = () => console.log('file reading was aborted')
    //     reader.onerror = () => console.log('file reading has failed')
    //     reader.onload = () => {
    //     // Do whatever you want with the file contents
    //       const binaryStr = reader.result
    //       console.log(binaryStr)
    //     }
    //     reader.readAsArrayBuffer(file)
    //   })

    // setFiles((prev) => [
    //   ...prev,
    //   ...filteredFiles.map((file) =>
    //     Object.assign(file, {
    //       preview: URL.createObjectURL(file),
    //     })
    //   ),
    // ]);

    // console.log('filtered uploaded file',filteredFiles);
    if (filteredFiles[0]) {
      uploadFile(filteredFiles[0]);
    }
  }, []);

  const {
    getRootProps,
    getInputProps,
    isDragActive,
    isFocused,
    isDragAccept,
    isDragReject,
  } = useDropzone({
    onDrop,
    accept: {
      "image/png": [".png"],
      "image/jpeg": [".jpg", ".jpeg"],
      "application/pdf": [".pdf"],
      "video/mp4": [".mp4"],
    },
    multiple: true,
  });

  const style = useMemo(
    () => ({
      ...baseStyle,
      ...(isFocused ? focusedStyle : {}),
      ...(isDragAccept ? acceptStyle : {}),
      ...(isDragReject ? rejectStyle : {}),
    }),
    [isFocused, isDragAccept, isDragReject]
  );

  // console.log(uFiles);

  return (
    <Box sx={{ marginTop: "10px", display: display }}>
      <Box {...getRootProps({ style })} className="dropzone">
        <input {...getInputProps()} />
        {/* <p>Drag &amp; drop files here, or click to select files</p> */}
        {/* <p>Accepted file types: PDF, JPEG, JPG, PNG, and video (3MB max)</p> */}
        {isDragActive ? (
          <p>Drop the files here ...</p>
        ) : (
          <p>Drag 'n' drop some files here, or click to select files</p>
        )}
        {errorMessage && <p className="error">{errorMessage}</p>}
      </Box>
      <Box className="thumbnails">
        <CommonClickableSlider
          report={report}
          removeFile={deleteFile}
          videos={uFiles
            .map((file) => (videosAcceptedType.includes(file.type) ? file : ""))
            .filter((f) => f)}
          images={uFiles
            .map((file) => (imagesAcceptedType.includes(file.type) ? file : ""))
            .filter((f) => f)}
        />
        {uFiles.map((file, index) => (
          <Box
            key={`${file.original_name}-file-${index}`}
            className="thumbnail"
          >
            {console.log(file.type)}
            <Box sx={{ padding: "5px" }}>
              {documentsAcceptedType.includes(file.type) && (
                <Stack
                  direction={"row"}
                  padding={2}
                  justifyContent={"space-between"}
                  borderRadius={2}
                  sx={{
                    border: "2px dashed black",
                  }}
                >
                  <Box className="text-center">{file.original_name}</Box>
                  <Box>
                    {!report && (
                      <IconButton
                        sx={{
                          display: "flex",
                          width: "30px",
                          height: "30px",
                        }}
                        onClick={() => deleteFile(file.id)}
                      >
                        <DeleteIcon />
                      </IconButton>
                    )}
                  </Box>
                </Stack>
              )}
            </Box>
          </Box>
        ))}
      </Box>
    </Box>
  );
};

export default CommonFileUpload;
