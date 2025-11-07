import { Box, Button, Typography, Stack, TextField } from "@mui/material";
import { LoadingButton } from "@mui/lab";
import { Link } from "react-router-dom";
import AddLabel from "../../components/ActionComponents/AddLabel";
import { useState, useEffect } from "react";
import {
  ActionLabelIndex,
  ActionLabelUpdate,
  ActionLabelDelete,
} from "../../requests/services/actions";
import ModeEditIcon from "@mui/icons-material/ModeEdit";
import DeleteIcon from "@mui/icons-material/Delete";
import DoneIcon from "@mui/icons-material/Done";
import KeyboardBackspaceIcon from "@mui/icons-material/KeyboardBackspace";
import { customInputStyle } from "../../components/ActionComponents/styles";

const ActionsSetting = () => {
  const [showAddLabelField, setShowAddLabelField] = useState(false);
  const [labelData, setLabelData] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [editedLabel, setEditedLabel] = useState({ name: "", index: null });

  const handleAddLabel = () => {
    setShowAddLabelField(true);
  };

  // get data
  const fetchData = async () => {
    try {
      const actionLabelData = await ActionLabelIndex();
      setLabelData(actionLabelData.data.data);
      console.log(actionLabelData.data.data);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  const handleLabelChange = (name, index) => {
    setEditedLabel({ name, index });
  };

  const onHandleUpdate = async (id) => {
    setIsLoading(true);

    try {
      const actionLabelUpdateData = await ActionLabelUpdate(
        { name: editedLabel.name },
        id
      );
      if (actionLabelUpdateData.data.success) {
        await fetchData();
      }
      console.log(actionLabelUpdateData);
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setEditedLabel({ name: "", index: "" });
      setIsLoading(false);
    }
  };

  const onHandleDelete = async (id) => {
    setIsLoading(true);

    try {
      const actionDeleteLabel = await ActionLabelDelete(id);
      // Remove the deleted label from labelData
      setLabelData((prevLabelData) =>
        prevLabelData.filter((label, i) => i !== id)
      );
      if (actionDeleteLabel.data.success) {
        fetchData();
      }
      console.log(actionDeleteLabel);
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setEditedLabel({ name: "", index: "" });
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <Stack
      className="container"
      sx={{ width: "100%" }}
      height={"100vh"}
      justifyContent={"start"}
    >
      <Stack
        direction={"row"}
        justifyContent={"start"}
        padding={4}
        style={{ marginBottom: "20px" }}
        gap={1}
      >
        <Button
          component={Link}
          sx={{ textTransform: "none", color: "#545f70" }}
          to={"/actions"}
          startIcon={<KeyboardBackspaceIcon />}
        >
          Settings
        </Button>
      </Stack>
      <Box paddingX={4}>
        <Stack border={"1px solid rgb(191, 198, 212)"} borderRadius={2}>
          <Box p={3}>
            <Typography variant="h6">Labels</Typography>
            <Typography>
              Organize your actions further with customizable labels.
            </Typography>
          </Box>
          <Box>
            <Box borderBottom={"1px solid rgb(191, 198, 212)"} px={3} py={2}>
              <Typography fontSize={"0.75rem"}>Name</Typography>
            </Box>
            {labelData.length > 0 ? (
              labelData?.map((labelItem, index) => (
                <Box
                  key={index}
                  borderBottom={"1px solid rgb(191, 198, 212)"}
                  px={3}
                  py={2}
                >
                  <Stack direction={"row"} alignItems={"center"}>
                    {editedLabel.index === index ? (
                      <TextField
                        onChange={(e) =>
                          handleLabelChange(e.target.value, index)
                        }
                        required
                        variant="outlined"
                        placeholder="Add label"
                        type="text"
                        value={editedLabel.name}
                        size="small"
                        InputProps={customInputStyle}
                      />
                    ) : (
                      <Typography fontSize={"0.875rem"} marginRight={1}>
                        {labelItem.name}
                      </Typography>
                    )}
                    {editedLabel.index === index ? (
                      <LoadingButton
                        loading={isLoading}
                        disabled={editedLabel.name === ""}
                        sx={{
                          minWidth: "auto",
                          "&:disabled": {
                            cursor: "not-allowed",
                            pointerEvents: "all",
                          },
                        }}
                        onClick={() => onHandleUpdate(labelItem.id)}
                      >
                        <DoneIcon color="success" sx={{ fontSize: 21 }} />
                      </LoadingButton>
                    ) : (
                      <Button
                        sx={{
                          minWidth: "auto",
                        }}
                        onClick={() =>
                          setEditedLabel({ name: labelItem.name, index })
                        }
                      >
                        <ModeEditIcon sx={{ color: "#545f70", fontSize: 21 }} />
                      </Button>
                    )}
                    <Button
                      disabled={false}
                      sx={{
                        minWidth: "auto",
                      }}
                      onClick={() => onHandleDelete(labelItem.id)}
                    >
                      <DeleteIcon sx={{ color: "#545f70", fontSize: 21 }} />
                    </Button>
                  </Stack>
                </Box>
              ))
            ) : (
              <Box borderBottom={"1px solid rgb(191, 198, 212)"} px={3} py={2}>
                <Typography fontSize={"0.875rem"}>No Labels</Typography>
              </Box>
            )}
            {showAddLabelField && (
              <Box borderBottom={"1px solid rgb(191, 198, 212)"} px={3} py={2}>
                <AddLabel
                  setShowAddLabelField={setShowAddLabelField}
                  fetchData={fetchData}
                />
              </Box>
            )}
            <Box px={3} py={2}>
              <Button
                variant="outlined"
                color="primary"
                to={"settings"}
                onClick={handleAddLabel}
              >
                <svg
                  viewBox="0 0 24 24"
                  width="1.25rem"
                  height="1.25rem"
                  focusable="false"
                  data-anchor="plus-svg"
                >
                  <path d="M0 0h24v24H0z" fill="none"></path>
                  <path
                    d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"
                    fill="#675df4"
                  ></path>
                </svg>
                Add label
              </Button>
            </Box>
          </Box>
        </Stack>
      </Box>
    </Stack>
  );
};

export default ActionsSetting;
