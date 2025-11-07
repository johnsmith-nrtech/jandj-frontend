import { useState } from "react";
import { Box, Dialog, Stack, Button, Typography } from "@mui/material";
import JSZip from "jszip";
import Carousel from "react-material-ui-carousel";
import FishBone1 from "../../../assets/FishBone/User Manual Fishbone_page-0001.jpg";
import FishBone2 from "../../../assets/FishBone/User Manual Fishbone_page-0002.jpg";
import FishBone3 from "../../../assets/FishBone/User Manual Fishbone_page-0003.jpg";
import FishBone4 from "../../../assets/FishBone/User Manual Fishbone_page-0004.jpg";
import FishBone5 from "../../../assets/FishBone/User Manual Fishbone_page-0005.jpg";
import FishBone6 from "../../../assets/FishBone/User Manual Fishbone_page-0006.jpg";
import FishBone7 from "../../../assets/FishBone/User Manual Fishbone_page-0007.jpg";
import FishBone8 from "../../../assets/FishBone/User Manual Fishbone_page-0008.jpg";
import FishBone9 from "../../../assets/FishBone/User Manual Fishbone_page-0009.jpg";
import FishBone10 from "../../../assets/FishBone/User Manual Fishbone_page-0010.jpg";
import FishBone11 from "../../../assets/FishBone/User Manual Fishbone_page-0011.jpg";
import FishBone12 from "../../../assets/FishBone/User Manual Fishbone_page-0012.jpg";
import FishBone13 from "../../../assets/FishBone/User Manual Fishbone_page-0013.jpg";
import FishBone14 from "../../../assets/FishBone/User Manual Fishbone_page-0014.jpg";
import FishBone15 from "../../../assets/FishBone/User Manual Fishbone_page-0015.jpg";
import FishBone16 from "../../../assets/FishBone/User Manual Fishbone_page-0016.jpg";
import FishBone17 from "../../../assets/FishBone/User Manual Fishbone_page-0017.jpg";
import FishBone18 from "../../../assets/FishBone/User Manual Fishbone_page-0018.jpg";
import FishBone19 from "../../../assets/FishBone/User Manual Fishbone_page-0019.jpg";
import FishBone20 from "../../../assets/FishBone/User Manual Fishbone_page-0020.jpg";
import PDFImage from "../../../assets/User Manual Fishbone.pdf";

const itemData = [
  {
    img: FishBone1,
    title: "FishBone1",
    type: "FishBone",
  },
  {
    img: FishBone2,
    title: "FishBone2",
    type: "FishBone",
  },
  {
    img: FishBone3,
    title: "FishBone3",
    type: "FishBone",
  },
  {
    img: FishBone4,
    title: "FishBone4",
    type: "FishBone",
  },
  {
    img: FishBone5,
    title: "FishBone5",
  },
  {
    img: FishBone6,
    title: "FishBone6",
    type: "FishBone",
  },
  {
    img: FishBone7,
    title: "FishBone7",
    type: "FishBone",
  },
  {
    img: FishBone8,
    title: "FishBone8",
    type: "FishBone",
  },
  {
    img: FishBone9,
    title: "FishBone9",
    type: "FishBone",
  },
  {
    img: FishBone10,
    title: "FishBone10",
    type: "FishBone",
  },
  {
    img: FishBone11,
    title: "FishBone11",
    type: "FishBone",
  },
  {
    img: FishBone12,
    title: "FishBone12",
    type: "FishBone",
  },
  {
    img: FishBone13,
    title: "FishBone13",
    type: "FishBone",
  },
  {
    img: FishBone14,
    title: "FishBone14",
    type: "FishBone",
  },
  {
    img: FishBone15,
    title: "FishBone15",
    type: "FishBone",
  },
  {
    img: FishBone16,
    title: "FishBone16",
    type: "FishBone",
  },
  {
    img: FishBone15,
    title: "FishBone15",
    type: "FishBone",
  },
  {
    img: FishBone16,
    title: "FishBone16",
    type: "FishBone",
  },
  {
    img: FishBone17,
    title: "FishBone17",
    type: "FishBone",
  },
  {
    img: FishBone18,
    title: "FishBone18",
    type: "FishBone",
  },
  {
    img: FishBone19,
    title: "FishBone19",
    type: "FishBone",
  },
  {
    img: FishBone20,
    title: "FishBone20",
    type: "FishBone",
  },
];

const UserManualFishBone = () => {
  const zip = new JSZip();
  const [isOpen, setIsOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const [images, setImages] = useState([
    FishBone1,
    FishBone2,
    FishBone3,
    FishBone4,
    FishBone5,
    FishBone6,
    FishBone7,
    FishBone8,
    FishBone9,
    FishBone10,
    FishBone11,
    FishBone12,
    FishBone13,
    FishBone14,
    FishBone15,
    FishBone16,
    FishBone17,
    FishBone18,
    FishBone19,
    FishBone20,
  ]);

  async function handleZip() {
    // Add Images to the zip file
    for (var i = 0; i < images.length; i++) {
      const response = await fetch(images[i]);
      const blob = await response.blob();
      // console.log(blob);
      zip.file(images[i].split("/").pop(), blob);

      if (i == images.length - 1) {
        // Generate the zip file
        const zipData = await zip.generateAsync({
          type: "blob",
          streamFiles: true,
        });
        // Create a download link for the zip file
        const link = document.createElement("a");
        link.href = window.URL.createObjectURL(zipData);
        link.download = "snapcial-ai.zip";
        link.click();
      }
    }
  }

  const imageChangeLoad = (now, previous) => {
    setCurrentIndex(now);
  };

  const closeImageSlider = (reason) => {
    if (reason && reason == "backdropClick") return;
    setIsOpen(false);
  };

  const openImageSlider = (index) => {
    setCurrentIndex(index);
    setIsOpen(true);
  };

  return (
    <Box sx={{ width: "100%" }}>
      <Stack direction={"row"} justifyContent={"space-between"} mb={3}>
        <Typography
          id="modal-modal-title"
          variant="h5"
          component="h2"
          className="modal-head"
        >
          User Manual FishBone
        </Typography>
        <Button variant="contained" onClick={handleZip}>
          Download
        </Button>
      </Stack>
      <iframe
        src={PDFImage}
        style={{ width: "80%", margin: "auto", height: "500px" }}
      />
      {/* <Stack direction={"row"} alignItems={"center"} gap={8} flexWrap={"wrap"}>
        {itemData.map((item, index) => (
          <Box key={item.img} sx={{ width: "25%" }}>
            <img
              src={`${item.img}?w=164&h=164&fit=crop&auto=format`}
              alt={item.title}
              onClick={() => openImageSlider(index)}
            />
          </Box>
        ))}
      </Stack>
      <Dialog open={isOpen} onClose={closeImageSlider} maxWidth="md" fullWidth>
        <Carousel
          index={currentIndex}
          onChange={imageChangeLoad}
          changeOnFirstRender={true}
          autoPlay={false}
        >
          {itemData?.map((item, i) => (
            <Stack
              direction={"row"}
              justifyContent={"center"}
              alignItems={"center"}
              key={`${item.name}-image-slider-${i}`}
              style={{
                objectFit: "cover",
                margin: "auto",
                height: "500px",
                width: "100%",
              }}
            >
              <img
                key={`${item.name}-image-slider-${i}`}
                src={`${item.img}`}
                alt={item.title}
                style={{
                  objectFit: "contain",
                  height: "100%",
                  width: "100%",
                }}
              />
            </Stack>
          ))}
        </Carousel>
      </Dialog> */}
    </Box>
  );
};

export default UserManualFishBone;
