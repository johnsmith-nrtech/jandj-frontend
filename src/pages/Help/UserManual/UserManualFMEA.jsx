import { useState } from "react";
import { Box, Dialog, Stack, Button, Typography } from "@mui/material";
import JSZip from "jszip";
import Carousel from "react-material-ui-carousel";
import FMEA1 from "../../../assets/FMEA/User Manual FMEA_page-0001.jpg";
import FMEA2 from "../../../assets/FMEA/User Manual FMEA_page-0002.jpg";
import FMEA3 from "../../../assets/FMEA/User Manual FMEA_page-0003.jpg";
import FMEA4 from "../../../assets/FMEA/User Manual FMEA_page-0004.jpg";
import FMEA5 from "../../../assets/FMEA/User Manual FMEA_page-0005.jpg";
import FMEA6 from "../../../assets/FMEA/User Manual FMEA_page-0006.jpg";
import FMEA7 from "../../../assets/FMEA/User Manual FMEA_page-0007.jpg";
import FMEA8 from "../../../assets/FMEA/User Manual FMEA_page-0008.jpg";
import FMEA9 from "../../../assets/FMEA/User Manual FMEA_page-0009.jpg";
import FMEA10 from "../../../assets/FMEA/User Manual FMEA_page-0010.jpg";
import FMEA11 from "../../../assets/FMEA/User Manual FMEA_page-0011.jpg";
import FMEA12 from "../../../assets/FMEA/User Manual FMEA_page-0012.jpg";
import FMEA13 from "../../../assets/FMEA/User Manual FMEA_page-0013.jpg";
import FMEA14 from "../../../assets/FMEA/User Manual FMEA_page-0014.jpg";
import FMEA15 from "../../../assets/FMEA/User Manual FMEA_page-0015.jpg";
import FMEA16 from "../../../assets/FMEA/User Manual FMEA_page-0016.jpg";
import FMEA17 from "../../../assets/FMEA/User Manual FMEA_page-0017.jpg";
import FMEA18 from "../../../assets/FMEA/User Manual FMEA_page-0018.jpg";
import FMEA19 from "../../../assets/FMEA/User Manual FMEA_page-0019.jpg";
import FMEA20 from "../../../assets/FMEA/User Manual FMEA_page-0020.jpg";
import FMEA21 from "../../../assets/FMEA/User Manual FMEA_page-0021.jpg";
import FMEA22 from "../../../assets/FMEA/User Manual FMEA_page-0022.jpg";
import PDFImage from "../../../assets/User Manual FMEA.pdf";

const itemData = [
  {
    img: FMEA1,
    title: "FMEA1",
    type: "FMEA",
  },
  {
    img: FMEA2,
    title: "FMEA2",
    type: "FMEA",
  },
  {
    img: FMEA3,
    title: "FMEA3",
    type: "FMEA",
  },
  {
    img: FMEA4,
    title: "FMEA4",
    type: "FMEA",
  },
  {
    img: FMEA5,
    title: "FMEA5",
  },
  {
    img: FMEA6,
    title: "FMEA6",
    type: "FMEA",
  },
  {
    img: FMEA7,
    title: "FMEA7",
    type: "FMEA",
  },
  {
    img: FMEA8,
    title: "FMEA8",
    type: "FMEA",
  },
  {
    img: FMEA9,
    title: "FMEA9",
    type: "FMEA",
  },
  {
    img: FMEA10,
    title: "FMEA10",
    type: "FMEA",
  },
  {
    img: FMEA11,
    title: "FMEA11",
    type: "FMEA",
  },
  {
    img: FMEA12,
    title: "FMEA12",
    type: "FMEA",
  },
  {
    img: FMEA13,
    title: "FMEA13",
    type: "FMEA",
  },
  {
    img: FMEA14,
    title: "FMEA14",
    type: "FMEA",
  },
  {
    img: FMEA15,
    title: "FMEA15",
    type: "FMEA",
  },
  {
    img: FMEA16,
    title: "FMEA16",
    type: "FMEA",
  },
  {
    img: FMEA17,
    title: "FMEA17",
    type: "FMEA",
  },
  {
    img: FMEA18,
    title: "FMEA18",
    type: "FMEA",
  },
  {
    img: FMEA19,
    title: "FMEA19",
    type: "FMEA",
  },
  {
    img: FMEA20,
    title: "FMEA20",
    type: "FMEA",
  },
  {
    img: FMEA21,
    title: "FMEA21",
    type: "FMEA",
  },
  {
    img: FMEA22,
    title: "FMEA22",
    type: "FMEA",
  },
];

const UserManualFMEA = () => {
  const zip = new JSZip();
  const [isOpen, setIsOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const [images, setImages] = useState([
    FMEA1,
    FMEA2,
    FMEA3,
    FMEA4,
    FMEA5,
    FMEA6,
    FMEA7,
    FMEA8,
    FMEA9,
    FMEA10,
    FMEA11,
    FMEA12,
    FMEA13,
    FMEA14,
    FMEA15,
    FMEA16,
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
          User Manual FMEA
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

export default UserManualFMEA;
