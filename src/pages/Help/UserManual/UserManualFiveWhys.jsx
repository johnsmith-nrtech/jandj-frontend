import { useState } from "react";
import { Box, Dialog, Stack, Button, Typography } from "@mui/material";
import JSZip from "jszip";
import Carousel from "react-material-ui-carousel";
import FiveWhys1 from "../../../assets/FiveWhys/User Manual five whys_page-0001.jpg";
import FiveWhys2 from "../../../assets/FiveWhys/User Manual five whys_page-0002.jpg";
import FiveWhys3 from "../../../assets/FiveWhys/User Manual five whys_page-0003.jpg";
import FiveWhys4 from "../../../assets/FiveWhys/User Manual five whys_page-0004.jpg";
import FiveWhys5 from "../../../assets/FiveWhys/User Manual five whys_page-0005.jpg";
import FiveWhys6 from "../../../assets/FiveWhys/User Manual five whys_page-0006.jpg";
import FiveWhys7 from "../../../assets/FiveWhys/User Manual five whys_page-0007.jpg";
import FiveWhys8 from "../../../assets/FiveWhys/User Manual five whys_page-0008.jpg";
import FiveWhys9 from "../../../assets/FiveWhys/User Manual five whys_page-0009.jpg";
import FiveWhys10 from "../../../assets/FiveWhys/User Manual five whys_page-0010.jpg";
import FiveWhys11 from "../../../assets/FiveWhys/User Manual five whys_page-0011.jpg";
import FiveWhys12 from "../../../assets/FiveWhys/User Manual five whys_page-0012.jpg";
import FiveWhys13 from "../../../assets/FiveWhys/User Manual five whys_page-0013.jpg";
import FiveWhys14 from "../../../assets/FiveWhys/User Manual five whys_page-0014.jpg";
import FiveWhys15 from "../../../assets/FiveWhys/User Manual five whys_page-0015.jpg";
import FiveWhys16 from "../../../assets/FiveWhys/User Manual five whys_page-0016.jpg";
import FiveWhys17 from "../../../assets/FiveWhys/User Manual five whys_page-0017.jpg";
import PDFImage from "../../../assets/User Manual five whys.pdf";

const itemData = [
  {
    img: FiveWhys1,
    title: "FiveWhys1",
    type: "FiveWhys",
  },
  {
    img: FiveWhys2,
    title: "FiveWhys2",
    type: "FiveWhys",
  },
  {
    img: FiveWhys3,
    title: "FiveWhys3",
    type: "FiveWhys",
  },
  {
    img: FiveWhys4,
    title: "FiveWhys4",
    type: "FiveWhys",
  },
  {
    img: FiveWhys5,
    title: "FiveWhys5",
  },
  {
    img: FiveWhys6,
    title: "FiveWhys6",
    type: "FiveWhys",
  },
  {
    img: FiveWhys7,
    title: "FiveWhys7",
    type: "FiveWhys",
  },
  {
    img: FiveWhys8,
    title: "FiveWhys8",
    type: "FiveWhys",
  },
  {
    img: FiveWhys9,
    title: "FiveWhys9",
    type: "FiveWhys",
  },
  {
    img: FiveWhys10,
    title: "FiveWhys10",
    type: "FiveWhys",
  },
  {
    img: FiveWhys11,
    title: "FiveWhys11",
    type: "FiveWhys",
  },
  {
    img: FiveWhys12,
    title: "FiveWhys12",
    type: "FiveWhys",
  },
  {
    img: FiveWhys13,
    title: "FiveWhys13",
    type: "FiveWhys",
  },
  {
    img: FiveWhys14,
    title: "FiveWhys14",
    type: "FiveWhys",
  },
  {
    img: FiveWhys15,
    title: "FiveWhys15",
    type: "FiveWhys",
  },
  {
    img: FiveWhys16,
    title: "FiveWhys16",
    type: "FiveWhys",
  },
  {
    img: FiveWhys15,
    title: "FiveWhys15",
    type: "5Whys",
  },
  {
    img: FiveWhys16,
    title: "FiveWhys16",
    type: "5Whys",
  },
  {
    img: FiveWhys17,
    title: "FiveWhys17",
    type: "5Whys",
  },
];

const UserManualFiveWhys = () => {
  const zip = new JSZip();
  const [isOpen, setIsOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const [images, setImages] = useState([
    FiveWhys1,
    FiveWhys2,
    FiveWhys3,
    FiveWhys4,
    FiveWhys5,
    FiveWhys6,
    FiveWhys7,
    FiveWhys8,
    FiveWhys9,
    FiveWhys10,
    FiveWhys11,
    FiveWhys12,
    FiveWhys13,
    FiveWhys14,
    FiveWhys15,
    FiveWhys16,
    FiveWhys17,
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
          User Manual Five Whys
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

export default UserManualFiveWhys;
