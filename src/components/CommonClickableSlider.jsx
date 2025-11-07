/* eslint-disable no-unused-vars */
/* eslint-disable react/prop-types */
import { useState } from "react";
import { Dialog, IconButton, Stack } from "@mui/material";
import { Close, PlayCircle } from "@mui/icons-material";
import Carousel from "react-material-ui-carousel";
import DeleteIcon from "@mui/icons-material/Delete";
import CommonVideoPlayer from "./CommonVideoPlayer";
import BaseUrl from "../requests/api";

const CommonClickableSlider = ({
  images = [],
  videos = [],
  removeFile = () => {},
  report = false,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedVideo, setSelectedVideo] = useState("");

  const openImageSlider = (index) => {
    setCurrentIndex(index);
    setIsOpen(true);
  };

  const closeImageSlider = (reason) => {
    if (reason && reason == "backdropClick") return;
    setIsOpen(false);
  };

  // const navigateImages = (direction) => {
  //   if (direction === "prev") {
  //     setCurrentIndex((prevIndex) => Math.max(prevIndex - 1, 0));
  //   } else if (direction === "next") {
  //     setCurrentIndex((prevIndex) =>
  //       Math.min(prevIndex + 1, images.length - 1)
  //     );
  //   }
  // };

  const closeVideo = () => {
    setSelectedVideo("");
  };

  const imageChangeLoad = (now, previous) => {
    setCurrentIndex(now);
  };

  return (
    <Stack direction={"row"} py={2} gap={2}>
      {images.map((image, index) => (
        <div
          key={`${image.name}-image-${index}`}
          style={{
            width: "56px",
            height: "56px",
            overflow: "hidden",
            objectFit: "contain",
            display: "flex",
            justifyContent: "center",
            borderRadius: "8px",
            alignItems: "center",
            backgroundColor: "#EEEEEE",
            boxShadow: "0px 0px 4px rgba(0,0,0,0.4)",
          }}
        >
          <img
            key={`${image.name}-image-preview-${index}`}
            src={`${BaseUrl}/storage/uploads/${image.path.split("/")[1]}`}
            alt={`Image ${index + 1}`}
            onClick={() => openImageSlider(index)}
            // style={{ cursor: 'pointer', maxWidth: '50px', maxHeight: '50px' }}
            style={{
              cursor: "pointer",
              width: "auto",
              maxWidth: "100%",
              objectFit: "cover",
            }}
          />
        </div>
      ))}

      {images.length > 0 && (
        <Dialog
          open={isOpen}
          onClose={closeImageSlider}
          maxWidth="md"
          fullWidth
          sx={{
            "& .MuiPaper-root": {
              backgroundColor: "transparent",
            },
          }}
        >
          <IconButton
            style={{
              zIndex: "9999",
              display: "flex",
              width: "40px",
              height: "40px",
              position: "fixed",
              right: 0,
              marginRight: "20px",
            }}
            onClick={closeImageSlider}
          >
            <Close fontSize="large" />
          </IconButton>
          {!report && (
            <IconButton
              style={{
                zIndex: "9999",
                display: "flex",
                width: "40px",
                height: "40px",
                position: "fixed",
                right: 0,
                marginRight: "80px",
              }}
              onClick={() => {
                images.length == 1 ? closeImageSlider() : "";
                removeFile(images[currentIndex].id);
              }}
            >
              <DeleteIcon />
            </IconButton>
          )}
          <Carousel
            onChange={imageChangeLoad}
            index={currentIndex}
            changeOnFirstRender={true}
            className="carousel test"
          >
            {images.map((image, i) => (
              <img
                key={`${image.name}-image-slider-${i}`}
                src={`${BaseUrl}/storage/uploads/${image.path.split("/")[1]}`}
                style={{ objectFit: "cover", margin: "auto" }}
              />
            ))}
          </Carousel>
          {/* <SwipeableDrawer
          anchor="top"
          open={isOpen}
          onClose={closeImageSlider}
          onOpen={() => {}}
          disableBackdropTransition
          disableDiscovery
        > 
        
          <div>
            <IconButton onClick={() => navigateImages('prev')}>
      <ArrowBackIos></ArrowBackIos>*/}
          {/* <i className="material-icons">chevron_left</i> */}
          {/*</IconButton>
            <img
              src={images[currentIndex].preview}
              alt={`Image ${currentIndex + 1}`}
              style={{ maxWidth: '100%', maxHeight: '80vh', zIndex:100 }}
            />
            <IconButton onClick={() => navigateImages('next')}>
              <ArrowForwardIos></ArrowForwardIos> */}
          {/* <i className="material-icons">chevron_right</i> */}
          {/*</IconButton>
          </div>
        </SwipeableDrawer> */}
        </Dialog>
      )}
      {videos.length > 0 && (
        <>
          {videos.map((video, index) => (
            <div
              key={`${video.name}-video-${index}`}
              style={{
                margin: "2px",
                width: "50px",
                height: "50px",
                display: "flex",
                justifyContent: "center",
                borderRadius: "12px",
                alignItems: "center",
                backgroundColor: "grey",
                border: "2px solid black",
              }}
              onClick={() => setSelectedVideo(video)}
            >
              <PlayCircle />
            </div>
          ))}
          <Dialog
            open={selectedVideo !== "" ? true : false}
            onClose={closeVideo}
            maxWidth="md"
            fullWidth
          >
            <IconButton
              style={{
                display: "flex",
                width: "40px",
                height: "40px",
                position: "fixed",
                right: 0,
                marginRight: "20px",
              }}
              onClick={closeVideo}
            >
              <Close fontSize="large" />
            </IconButton>
            {!report ? (
              <IconButton
                style={{
                  display: "flex",
                  width: "40px",
                  height: "40px",
                  position: "fixed",
                  right: 0,
                  marginRight: "80px",
                }}
                onClick={() => {
                  selectedVideo("");
                  removeFile(selectedVideo.id);
                }}
              >
                <DeleteIcon />
              </IconButton>
            ) : (
              ""
            )}
            {selectedVideo ? (
              <CommonVideoPlayer
                src={`${BaseUrl}/storage/uploads/${
                  selectedVideo ? selectedVideo.path.split("/")[1] : ""
                }`}
              ></CommonVideoPlayer>
            ) : (
              ""
            )}
          </Dialog>
        </>
      )}
    </Stack>
  );
};

export default CommonClickableSlider;
