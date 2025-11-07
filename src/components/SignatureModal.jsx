/* eslint-disable react/prop-types */
import { useState, useRef } from "react";
import { IconButton, Box, Button, Modal, Typography } from "@mui/material";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import CloseIcon from "@mui/icons-material/Close";
import CloudUploadOutlinedIcon from "@mui/icons-material/CloudUploadOutlined";
import DrawIcon from "@mui/icons-material/Draw";
import { useSelector } from "react-redux";
import SignaturePad from "react-signature-canvas";
import BaseUrl from "../requests/api";
import {
  //   InspectionDeleteAnswerFile,
  InspectionUploadAnswerFile,
} from "../requests/services/template";
import { forRepeatSection } from "./Utilites";

const SignatureModal = ({
  props,
  openMapModal,
  setOpenMapModal,
  setSignaturePreview,
  setSignatureImg,
  setQuestionData,
  setLocalStorage,
  repeat_Section_data,
  duplicateQuestionId,
  questionDataForRepeat,
  setQuestionDataForRepeat,
}) => {
  const displayModalState = useSelector((state) => state.displayModalState);
  const [displaySignatureModal, setDisplaySignatureModal] = useState(false);
  const signatureRef = useRef();

  const handleTrim = () => {
    const trimmedSignature = signatureRef.current
      .getTrimmedCanvas()
      .toDataURL("image/png");
    setSignaturePreview(trimmedSignature);
    setDisplaySignatureModal(false);
    setOpenMapModal(false);
    // update on state
    updateOnState(trimmedSignature);
  };

  const handleFileInputChange = (event) => {
    const file = event.target.files[0];
    const formData = new FormData();
    formData.append(`file`, file);

    InspectionUploadAnswerFile(formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }).then((response) => {
      // update on state
      updateOnState(`${BaseUrl}/storage/${response.data.data.path}`);

      setSignatureImg(response.data.data.path);
      setOpenMapModal(false);
    });
  };

  const updateOnState = (signature) => {
    if (repeat_Section_data) {
      forRepeatSection(
        "signature",
        signature,
        duplicateQuestionId,
        questionDataForRepeat,
        setQuestionDataForRepeat,
        setLocalStorage
      );
    } else {
      setQuestionData((prevData) => {
        const newData = {
          ...prevData,
          data: {
            ...prevData.data,
            signature: signature,
          },
        };
        setLocalStorage({ ...newData });
        return newData;
      });
    }
  };

  return (
    <>
      {(props?.type?.title === "Location" ||
        props?.type?.title === "Signature") && (
        <Modal
          className="ga-modal"
          open={openMapModal}
          onClose={() => setOpenMapModal(!displayModalState)}
        >
          <Box
            className={
              props.type.title === "Location"
                ? "modal-box-map"
                : "modal-box-signature"
            }
          >
            {props.type.title === "Location" && (
              <>
                <Box className="modal-upper">
                  <Typography
                    id="modal-modal-title"
                    variant="h5"
                    component="h2"
                    className="modal-head"
                  >
                    Select Location
                  </Typography>

                  <IconButton
                    className="close-icon-btn"
                    onClick={() => setOpenMapModal(false)}
                  >
                    <CloseIcon />
                  </IconButton>
                </Box>
                <Box className="map-fields">
                  <Box style={{ width: "85%" }}>
                    <Box className="form-group">
                      <input type="text" className="form-control" />
                    </Box>
                  </Box>
                  <Button variant="contained">Search</Button>
                  <Button variant="outlined" startIcon={<LocationOnIcon />}>
                    Location
                  </Button>
                </Box>
                <Typography id="modal-modal-description" sx={{ mt: 2 }}>
                  Map will be here...
                </Typography>
              </>
            )}
            {props.type.title === "Signature" && (
              <>
                <Box className="modal-upper">
                  <Typography
                    id="modal-modal-title"
                    variant="h5"
                    className="modal-head"
                  >
                    {displaySignatureModal ? "Draw" : "Add"} Signature
                  </Typography>

                  <IconButton
                    className="close-icon-btn"
                    onClick={() => {
                      setOpenMapModal(false);
                      setDisplaySignatureModal(false);
                    }}
                  >
                    <CloseIcon />
                  </IconButton>
                </Box>

                {!displaySignatureModal ? (
                  <>
                    <label htmlFor={"sign-image" + props.id}>
                      <CloudUploadOutlinedIcon className="icon" /> Upload
                      Signature
                      <input
                        className="d-none"
                        type="file"
                        id={"sign-image" + props.id}
                        onChange={handleFileInputChange}
                      />
                    </label>
                    <Button
                      onClick={() => setDisplaySignatureModal(true)}
                      startIcon={<DrawIcon className="icon" />}
                    >
                      Draw Signature
                    </Button>
                  </>
                ) : (
                  <Box className="signature-section">
                    <Box className="signature-pad">
                      <SignaturePad canvasProps={{}} ref={signatureRef} />
                    </Box>

                    <Box className="signature-btns">
                      <Button variant="contained" onClick={handleTrim}>
                        Save
                      </Button>
                      <Button
                        variant="outlined"
                        onClick={() => {
                          signatureRef.current.clear();
                          setSignaturePreview("");
                        }}
                      >
                        Clear
                      </Button>
                    </Box>
                  </Box>
                )}
              </>
            )}
          </Box>
        </Modal>
      )}
    </>
  );
};

export default SignatureModal;
