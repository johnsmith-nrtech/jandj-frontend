import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Box, Typography, Stack, Button } from "@mui/material";

import { fetchAllSettings } from "../Redux/features/generalSettings";
import CommonSingleFileUpload from "../components/CommonSingleFileUpload";
import Loader from "../components/Loader";

const GeneralSettings = () => {
  const dispatch = useDispatch();
  const { settings, status } = useSelector((state) => state.generalSettings);
  const [thumbnail, setThumbnail] = useState(null);

  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchAllSettings());
    }
  }, [status, dispatch]);

  useEffect(() => {
    if (settings.length > 0) {
      const filteredData = settings?.filter(
        (item) => item.key === "disclaimer"
      );
      const img = { path: filteredData[0].image, id: filteredData[0].value };
      setThumbnail(img);
    }
  }, [settings]);

  return (
    <Box
      sx={{
        width: "100%",
        height: "100%",
        paddingBottom: "50px",
        backgroundColor: "#E9EEF6",
      }}
      padding={4}
    >
      <Stack
        sx={{ marginBottom: "20px" }}
        direction={"row"}
        justifyContent={"space-between"}
      >
        <Box>
          <Typography variant="h5">General Settings</Typography>
        </Box>
      </Stack>

      <Box
        borderRadius={2}
        p={2}
        sx={{ border: "2px solid #dbe0eb", bgcolor: "white" }}
      >
        {status === "loading" ? (
          <Loader />
        ) : (
          <Box
            component={"form"}
            noValidate
            autoComplete="off"
            width={"70%"}
            mx={"auto"}
          >
            <Box>
              <Typography variant="h6" mb={4}>
                Disclamer
              </Typography>

              <CommonSingleFileUpload
                setImageFile={setThumbnail}
                imageFile={thumbnail}
                width="300px"
              />
            </Box>
            {thumbnail?.original_name && (
              <Button
                variant="contained"
                sx={{
                  mt: 2,
                }}
              >
                Save
              </Button>
            )}
          </Box>
        )}
      </Box>
    </Box>
  );
};

export default GeneralSettings;
