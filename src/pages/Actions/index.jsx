import { useEffect } from "react";
import { Box, Button, Checkbox, Stack, Drawer } from "@mui/material";
import { Link } from "react-router-dom";
import { useState } from "react";
import dayjs from "dayjs";
import CreateAction from "../../components/ActionComponents/CreateAction.jsx";
import Loader from "../../components/Loader.jsx";
import relativeTime from "dayjs/plugin/relativeTime";
import { useDispatch, useSelector } from "react-redux";
import {
  getActionAPQP,
  getAction5Why,
  getActionFishBone,
  getDataActionCreate,
  getActionfmea,
} from "../../Redux/features/ActionSlice.js";
import PropTypes from "prop-types";

dayjs.extend(relativeTime);

const Actions = ({ type }) => {
  const dispatch = useDispatch();
  const { actionData, loading } = useSelector((state) => state.action);
  const [toggleDrawer, setToggleDrawer] = useState(false);
  const [actionId, setGetActionId] = useState(null);

  useEffect(() => {
    if (type === "5whys") {
      dispatch(getAction5Why());
    } else if (type === "fish-bone") {
      dispatch(getActionFishBone());
    } else if (type === "fmea") {
      dispatch(getActionfmea());
    } else {
      dispatch(getActionAPQP());
    }
    dispatch(getDataActionCreate());
  }, [dispatch, type]);

  const handleEdit = (id) => {
    setToggleDrawer(true);
    setGetActionId(id);
  };

  return (
    <Stack
      className="container"
      sx={{ width: "100%", height: "100%", marginBottom: "88px" }}
      justifyContent={"start"}
      bgcolor={"#E9EEF6"}
    >
      <Stack
        direction={"row"}
        justifyContent={"end"}
        padding={4}
        style={{ marginBottom: "20px" }}
        gap={1}
      >
        {type !== "5whys" && type !== "fish-bone" && type !== "fmea" && (
          <Button
            component={Link}
            sx={{
              textTransform: "none",
              color: "#4740D4",
              backgroundColor: "#FFFFFF",
              borderRadius: "8px",
              border: "1px solid #BFC6D4",
              padding: "8px 16px",
            }}
            variant="outlined"
            color="primary"
            to={"settings"}
          >
            Settings
          </Button>
        )}

        <Button
          sx={{
            backgroundColor: "#675DF4",
            padding: "8px 16px",
            color: "#FFFFFF",
            textTransform: "unset",
            borderRadius: "8px",
            "&:hover": {
              backgroundColor: "#7470F5",
            },
          }}
          onClick={() => {
            setGetActionId(null);
            setToggleDrawer(true);
          }}
        >
          + Create Action
        </Button>
      </Stack>
      <Box m={loading ? "auto" : ""}>
        {loading ? (
          <Loader />
        ) : actionData?.length > 0 ? (
          actionData?.map((actionItem, index, array) => (
            <Box
              key={index}
              sx={{
                borderTopLeftRadius: index === 0 ? "0.5rem" : 0,
                borderTopRightRadius: index === 0 ? "0.5rem" : 0,
                borderBottomLeftRadius:
                  index === array.length - 1 ? "0.5rem" : 0,
                borderBottomRightRadius:
                  index === array.length - 1 ? "0.5rem" : 0,
                border: "1px solid rgb(191, 198, 212)",
                cursor: "pointer",
              }}
              onClick={() => handleEdit(actionItem.id)}
            >
              <Stack direction={"row"} spacing={2} paddingY={2} paddingX={1}>
                <Box>
                  <Checkbox />
                </Box>
                <Stack width={"100%"}>
                  <Box>
                    <h4 style={{ fontSize: "1rem", color: "rgb(31, 37, 51)" }}>
                      {actionItem.title}
                    </h4>
                  </Box>
                  <Stack direction={"row"} justifyContent={"space-between"}>
                    <Stack direction={"row"} spacing={4}>
                      <Box
                        className="task-card-styled__CardMetadataContainer"
                        display={"flex"}
                        alignItems={"center"}
                      >
                        <Box
                          variant={"span"}
                          bgcolor={"rgb(233, 238, 246)"}
                          fontSize={"0.875rem"}
                          fontWeight={"500"}
                          paddingY={"2px"}
                          paddingX={1}
                          borderRadius={3}
                          title={`AC-${index + 1}`}
                          style={{
                            maxWidth: "9.375rem",
                            fontSize: "0.875rem",
                            fontWeight: "500",
                            lineHeight: "1.25rem",
                            color: "rgb(84, 95, 112)",
                          }}
                        >
                          AC-{actionItem.id}
                        </Box>
                      </Box>
                      <Box
                        className="task-card-styled__CardMetadataContainer"
                        display={"flex"}
                        alignItems={"center"}
                        textTransform={"capitalize"}
                        fontSize={"0.8rem"}
                        color={"#675df4"}
                      >
                        {actionItem.priority}
                      </Box>
                      <Box
                        className="task-card-styled__CardMetadataContainer"
                        display={"flex"}
                        alignItems={"center"}
                        fontSize={"0.8rem"}
                        color={"#545f70"}
                      >
                        Due{" "}
                        {actionItem.due_date &&
                          dayjs(actionItem.due_date).format("D MMM YYYY")}
                      </Box>
                      <Box
                        className="task-card-styled__CardMetadataContainer"
                        display={"flex"}
                        alignItems={"center"}
                        fontSize={"0.8rem"}
                      >
                        Assigned to{" "}
                        {actionItem.assigned_data?.name !== ""
                          ? actionItem.assigned_data?.name
                          : actionItem.assigned_data?.first_name +
                            " " +
                            actionItem.assigned_data?.last_name}
                      </Box>
                      <Box
                        className="task-card-styled__CardMetadataContainer"
                        display={"flex"}
                        alignItems={"center"}
                        fontSize={"0.8rem"}
                      >
                        {actionItem.assest_data?.name}
                      </Box>
                      <Box
                        className="task-card-styled__CardMetadataContainer"
                        display={"flex"}
                        alignItems={"center"}
                        fontSize={"0.8rem"}
                      >
                        {actionItem.site_data?.name}
                      </Box>
                      <Box
                        className="task-card-styled__CardMetadataContainer"
                        display={"flex"}
                        alignItems={"center"}
                        fontSize={"0.8rem"}
                      >
                        {actionItem.label_data?.name}
                      </Box>
                    </Stack>
                    <Stack direction={"row"} alignItems={"center"} spacing={3}>
                      <Box
                        className="task-card-styled__CardMetadataContainer"
                        display={"flex"}
                        alignItems={"center"}
                        fontSize={"0.8rem"}
                      >
                        <Box className="task-card-styled__InnerMetadataContainer">
                          Updated at {""}
                          {dayjs(actionItem.updated_at).fromNow()}
                        </Box>
                      </Box>
                      <Box
                        className="task-card-styled__CardMetadataContainer"
                        display={"flex"}
                        alignItems={"center"}
                        color={"rgb(0, 122, 82)"}
                        fontSize={"0.8rem"}
                      >
                        {actionItem.status === 0
                          ? "To do"
                          : actionItem.status === 1
                          ? "In progress"
                          : actionItem.status === 2
                          ? "Complete"
                          : actionItem.status === 3
                          ? "Can't do"
                          : null}
                      </Box>
                    </Stack>
                  </Stack>
                </Stack>
              </Stack>
            </Box>
          ))
        ) : (
          <Box
            sx={{
              borderTopLeftRadius: "0.5rem",
              borderTopRightRadius: "0.5rem",
              // borderBottomLeftRadius: index === array.length - 1 ? "0.5rem" : 0,
              // borderBottomRightRadius:
              //   index === array.length - 1 ? "0.5rem" : 0,
              border: "1px solid rgb(191, 198, 212)",
              cursor: "pointer",
            }}
          >
            <Stack direction={"row"} spacing={2} paddingY={2} paddingX={1}>
              <Box>
                <Checkbox />
              </Box>
              <Stack width={"100%"}>
                <Box>
                  <h4 style={{ fontSize: "1rem", color: "rgb(31, 37, 51)" }}>
                    xxxx
                  </h4>
                </Box>
                <Stack direction={"row"} justifyContent={"space-between"}>
                  <Stack direction={"row"} spacing={4}>
                    <Box
                      className="task-card-styled__CardMetadataContainer"
                      display={"flex"}
                      alignItems={"center"}
                    >
                      <Box
                        variant={"span"}
                        bgcolor={"rgb(233, 238, 246)"}
                        fontSize={"0.875rem"}
                        fontWeight={"500"}
                        paddingY={"2px"}
                        paddingX={1}
                        borderRadius={3}
                        style={{
                          maxWidth: "9.375rem",
                          fontSize: "0.875rem",
                          fontWeight: "500",
                          lineHeight: "1.25rem",
                          color: "rgb(84, 95, 112)",
                        }}
                      >
                        AC-ID
                      </Box>
                    </Box>
                    <Box
                      className="task-card-styled__CardMetadataContainer"
                      display={"flex"}
                      alignItems={"center"}
                      textTransform={"capitalize"}
                      fontSize={"0.8rem"}
                      color={"#675df4"}
                    >
                      Priority
                    </Box>
                    <Box
                      className="task-card-styled__CardMetadataContainer"
                      display={"flex"}
                      alignItems={"center"}
                      fontSize={"0.8rem"}
                      color={"#545f70"}
                    >
                      Due Date
                    </Box>
                    <Box
                      className="task-card-styled__CardMetadataContainer"
                      display={"flex"}
                      alignItems={"center"}
                      fontSize={"0.8rem"}
                    >
                      Assigned to xxxx
                    </Box>
                    <Box
                      className="task-card-styled__CardMetadataContainer"
                      display={"flex"}
                      alignItems={"center"}
                      fontSize={"0.8rem"}
                    >
                      Asset Name
                    </Box>
                    <Box
                      className="task-card-styled__CardMetadataContainer"
                      display={"flex"}
                      alignItems={"center"}
                      fontSize={"0.8rem"}
                    >
                      Site Name
                    </Box>
                    <Box
                      className="task-card-styled__CardMetadataContainer"
                      display={"flex"}
                      alignItems={"center"}
                      fontSize={"0.8rem"}
                    >
                      Label Name
                    </Box>
                  </Stack>
                  <Stack direction={"row"} alignItems={"center"} spacing={3}>
                    <Box
                      className="task-card-styled__CardMetadataContainer"
                      display={"flex"}
                      alignItems={"center"}
                      fontSize={"0.8rem"}
                    >
                      <Box className="task-card-styled__InnerMetadataContainer">
                        Updated at Date
                      </Box>
                    </Box>
                    <Box
                      className="task-card-styled__CardMetadataContainer"
                      display={"flex"}
                      alignItems={"center"}
                      color={"rgb(0, 122, 82)"}
                      fontSize={"0.8rem"}
                    >
                      Status
                    </Box>
                  </Stack>
                </Stack>
              </Stack>
            </Stack>
          </Box>
        )}
      </Box>

      <Drawer
        anchor={"right"}
        open={toggleDrawer}
        onClose={() => setToggleDrawer(false)}
      >
        <CreateAction
          type={type}
          setToggleDrawer={setToggleDrawer}
          actionId={actionId}
        />
      </Drawer>
    </Stack>
  );
};

Actions.propTypes = {
  type: PropTypes.string,
};

export default Actions;
