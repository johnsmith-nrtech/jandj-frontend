import { useState } from "react";
import { Box, Dialog, Stack, Button, Typography } from "@mui/material";
import JSZip from "jszip";
import Carousel from "react-material-ui-carousel";
import Apqp1 from "../../../assets/APQP/User Manual - Version 1.0.01 - NetRoots Technologies LLC (1)_page-0001.jpg";
import Apqp2 from "../../../assets/APQP/User Manual - Version 1.0.01 - NetRoots Technologies LLC (1)_page-0002.jpg";
import Apqp3 from "../../../assets/APQP/User Manual - Version 1.0.01 - NetRoots Technologies LLC (1)_page-0003.jpg";
import Apqp4 from "../../../assets/APQP/User Manual - Version 1.0.01 - NetRoots Technologies LLC (1)_page-0004.jpg";
import Apqp5 from "../../../assets/APQP/User Manual - Version 1.0.01 - NetRoots Technologies LLC (1)_page-0005.jpg";
import Apqp6 from "../../../assets/APQP/User Manual - Version 1.0.01 - NetRoots Technologies LLC (1)_page-0006.jpg";
import Apqp7 from "../../../assets/APQP/User Manual - Version 1.0.01 - NetRoots Technologies LLC (1)_page-0007.jpg";
import Apqp8 from "../../../assets/APQP/User Manual - Version 1.0.01 - NetRoots Technologies LLC (1)_page-0008.jpg";
import Apqp9 from "../../../assets/APQP/User Manual - Version 1.0.01 - NetRoots Technologies LLC (1)_page-0009.jpg";
import Apqp10 from "../../../assets/APQP/User Manual - Version 1.0.01 - NetRoots Technologies LLC (1)_page-0010.jpg";
import Apqp11 from "../../../assets/APQP/User Manual - Version 1.0.01 - NetRoots Technologies LLC (1)_page-0011.jpg";
import Apqp12 from "../../../assets/APQP/User Manual - Version 1.0.01 - NetRoots Technologies LLC (1)_page-0012.jpg";
import Apqp13 from "../../../assets/APQP/User Manual - Version 1.0.01 - NetRoots Technologies LLC (1)_page-0013.jpg";
import Apqp14 from "../../../assets/APQP/User Manual - Version 1.0.01 - NetRoots Technologies LLC (1)_page-0014.jpg";
import Apqp15 from "../../../assets/APQP/User Manual - Version 1.0.01 - NetRoots Technologies LLC (1)_page-0015.jpg";
import Apqp16 from "../../../assets/APQP/User Manual - Version 1.0.01 - NetRoots Technologies LLC (1)_page-0016.jpg";
import PDFImage from "../../../assets/User Manual APQP.pdf";

const itemData = [
  {
    img: Apqp1,
    title: "Apqp1",
    type: "APQP",
  },
  {
    img: Apqp2,
    title: "Apqp2",
    type: "APQP",
  },
  {
    img: Apqp3,
    title: "Apqp3",
    type: "APQP",
  },
  {
    img: Apqp4,
    title: "Apqp4",
    type: "APQP",
  },
  {
    img: Apqp5,
    title: "Apqp5",
  },
  {
    img: Apqp6,
    title: "Apqp6",
    type: "APQP",
  },
  {
    img: Apqp7,
    title: "Apqp7",
    type: "APQP",
  },
  {
    img: Apqp8,
    title: "Apqp8",
    type: "APQP",
  },
  {
    img: Apqp9,
    title: "Apqp9",
    type: "APQP",
  },
  {
    img: Apqp10,
    title: "Apqp10",
    type: "APQP",
  },
  {
    img: Apqp11,
    title: "Apqp11",
    type: "APQP",
  },
  {
    img: Apqp12,
    title: "Apqp12",
    type: "APQP",
  },
  {
    img: Apqp13,
    title: "Apqp13",
    type: "APQP",
  },
  {
    img: Apqp14,
    title: "Apqp14",
    type: "APQP",
  },
  {
    img: Apqp15,
    title: "Apqp15",
    type: "APQP",
  },
  {
    img: Apqp16,
    title: "Apqp16",
    type: "APQP",
  },
];

const UserManualAPQP = () => {
  const zip = new JSZip();
  const [isOpen, setIsOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  // const [images, setImages] = useState([
  //   Apqp1,
  //   Apqp2,
  //   Apqp3,
  //   Apqp4,
  //   Apqp5,
  //   Apqp6,
  //   Apqp7,
  //   Apqp8,
  //   Apqp9,
  //   Apqp10,
  //   Apqp11,
  //   Apqp12,
  //   Apqp13,
  //   Apqp14,
  //   Apqp15,
  //   Apqp16,
  // ]);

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
          User Manual APQP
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

export default UserManualAPQP;
