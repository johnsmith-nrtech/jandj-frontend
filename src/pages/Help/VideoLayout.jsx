import { useState, useEffect } from "react";
import {
  Box,
  Typography,
  Card,
  CardMedia,
  CardActionArea,
  Stack,
  Dialog,
  DialogTitle,
  DialogContent,
  Tabs,
  Tab,
} from "@mui/material";
import AddVideo from "../../components/VideosComponets/AddVideo";
import { useDispatch, useSelector } from "react-redux";
import { fetchVideos } from "../../Redux/features/VideoSlice";
import Loader from "../../components/Loader";
import BaseUrl from "../../requests/api";

const VideoLayout = () => {
  const dispatch = useDispatch();
  const { videos, status } = useSelector((state) => state.video);

  const [addVideoPopup, setAddVideoPopup] = useState(true);
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);

  useEffect(() => {
    dispatch(fetchVideos());
  }, []);

  // console.log(videos);

  const handleVideoClick = (video) => {
    setSelectedVideo(video);
    setIsVideoPlaying(true);
    setDialogOpen(true);
  };

  const handleCloseDialog = () => {
    setIsVideoPlaying(false);
    setDialogOpen(false);
  };

  // console.log("videos", videos);

  const [tabValue, setTabValue] = useState(0);
  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };
  // console.log(videos);

  return (
    <Box p={4}>
      <>
        <Tabs value={tabValue} onChange={handleTabChange} centered>
          <Tab label="APQP" />
          <Tab label="5 WHYS" />
        </Tabs>
        <Stack direction={"row"} justifyContent={"space-between"} mb={3}>
          <Typography variant="h5" component="h2" className="modal-head">
            Videos
          </Typography>
          {/* <Button
            variant="contained"
            color="primary"
            onClick={() => setAddVideoPopup(!addVideoPopup)}
          >
            {!addVideoPopup ? "Back" : "Add Video"}
          </Button> */}
        </Stack>

        <Stack
          direction={"row"}
          justifyContent={"center"}
          alignItems={"center"}
          flexWrap={"wrap"}
          gap={4}
          bgcolor={"white"}
          p={4}
        >
          {addVideoPopup ? (
            status ? (
              <Loader />
            ) : tabValue == 0 ? (
              <>
                {videos?.map((video, index) => (
                  <Card
                    key={index}
                    sx={{
                      maxWidth: 345,
                      width: "100%",
                      "@media (max-width: 600px)": { maxWidth: "100%" },
                    }}
                  >
                    <CardActionArea onClick={() => handleVideoClick(video)}>
                      {video.type === "apqp" ? (
                        <>
                          <CardMedia
                            component="video"
                            src={BaseUrl + "/storage/" + video.path}
                            height="140"
                            alt="Video"
                          />
                          <Typography
                            sx={{ textAlign: "center", marginTop: "14px" }}
                          >
                            {video.title}
                          </Typography>
                        </>
                      ) : null}
                    </CardActionArea>
                  </Card>
                ))}
              </>
            ) : (
              <>
                {videos?.map((video, index) => (
                  <Card
                    key={index}
                    sx={{
                      maxWidth: 345,
                      width: "100%",
                      "@media (max-width: 600px)": { maxWidth: "100%" },
                    }}
                  >
                    <CardActionArea onClick={() => handleVideoClick(video)}>
                      {video.type === "5whys" ? (
                        <>
                          <CardMedia
                            component="video"
                            src={BaseUrl + "/storage/" + video.path}
                            height="140"
                            alt="Video"
                          />
                          <Typography
                            sx={{ textAlign: "center", marginTop: "14px" }}
                          >
                            {video.title}
                          </Typography>
                        </>
                      ) : null}
                    </CardActionArea>
                  </Card>
                ))}
              </>
            )
          ) : (
            <AddVideo setAddVideoPopup={setAddVideoPopup} />
          )}
        </Stack>
      </>
      <Dialog
        open={dialogOpen}
        onClose={handleCloseDialog}
        maxWidth="lg"
        fullWidth
      >
        <DialogTitle>{selectedVideo?.title}</DialogTitle>
        <DialogContent height={"100%"}>
          <Box display="flex" justifyContent="center">
            <video
              controls
              autoPlay={isVideoPlaying}
              onEnded={handleCloseDialog}
              style={{ maxWidth: "100%" }}
            >
              <source
                src={BaseUrl + "/storage/" + selectedVideo?.path}
                type="video/mp4"
              />
              Your browser does not support the video tag.
            </video>
          </Box>
        </DialogContent>
      </Dialog>
    </Box>
  );
};

export default VideoLayout;
