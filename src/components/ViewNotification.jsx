/* eslint-disable react/prop-types */
// import { useState } from "react";
import { Box, Stack, IconButton, Typography } from "@mui/material";
import { LoadingButton } from "@mui/lab";
import CreateAction from "./ActionComponents/CreateAction";
import CloseIcon from "@mui/icons-material/Close";
// import Loader from "../Loader";

const ViewNotification = ({ setToggleDrawer, notficationName }) => {
  // const [isLoading, setIsLoading] = useState(false);
  // const [isDataFetching, setIsDataFetch] = useState(false);

  return (
    <>
      <Stack
        sx={{ width: "33rem", height: "100%" }}
        bgcolor={"rgb(233, 238, 246)"}
      >
        {notficationName === "action" ? (
          <CreateAction setToggleDrawer={setToggleDrawer} actionId={1} />
        ) : (
          <>
            <Stack
              direction={"row"}
              justifyContent={"space-between"}
              padding={1}
              bgcolor={"white"}
            >
              <Stack direction={"row"}>
                <IconButton onClick={() => setToggleDrawer(false)}>
                  <CloseIcon />
                </IconButton>
              </Stack>
              <Box>Title</Box>
            </Stack>
            <Box
              component="form"
              margin={2}
              textAlign={"end"}
              height={"100%"}
              display={"flex"}
              flexDirection={"column"}
              justifyContent={"space-between"}
            >
              <Box
                bgcolor={"white"}
                padding={2}
                border={"1px solid rgb(219, 224, 235)"}
                borderRadius={"0.75rem"}
                textAlign={"start"}
              >
                <Stack justifyContent={"space-between"} mb={".5rem"}>
                  <Typography variant="h6" component="h2">
                    APQP Checklist - Every day
                  </Typography>
                  <Typography component="span">APQP Checklist</Typography>
                </Stack>
                <Stack justifyContent={"space-between"} mb={".5rem"}>
                  <Typography component="span">APQP Checklist</Typography>
                  <Typography variant="h6" component="h2">
                    APQP Checklist - Every day
                  </Typography>
                </Stack>
                <Stack justifyContent={"space-between"} mb={".5rem"}>
                  <Typography component="span">APQP Checklist</Typography>
                  <Typography variant="h6" component="h2">
                    APQP Checklist - Every day
                  </Typography>
                </Stack>
              </Box>
              <LoadingButton
                // loading={isLoading}
                variant="contained"
                color="primary"
                // onClick={handleSubmit}
                sx={{ marginTop: "1rem" }}
              >
                Save
              </LoadingButton>
            </Box>
          </>
        )}
      </Stack>
    </>
  );
};

export default ViewNotification;
