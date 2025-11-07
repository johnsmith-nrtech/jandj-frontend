/* eslint-disable react/prop-types */
import { useState } from "react";
import { Box, TextField, Stack, Button } from "@mui/material";
import { LoadingButton } from "@mui/lab";
import { customInputStyle } from "./styles";
import { ActionLabelStore } from "../../requests/services/actions";

const AddLabel = ({ setShowAddLabelField, fetchData }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [labelField, setLabelField] = useState({ name: "" });

  const onHandleAddLabel = async () => {
    setIsLoading(true);

    try {
      const actionAddLabelData = await ActionLabelStore(labelField);
      if (actionAddLabelData.data.success) {
        await fetchData();
        setShowAddLabelField(false);
      }
      console.log(actionAddLabelData);
    } catch (error) {
      console.error("Error add label data:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <Box display={"flex"} alignItems={"center"} sx={{ mb: 1 }}>
        <TextField
          onChange={(e) => setLabelField({ name: e.target.value })}
          required
          variant="outlined"
          placeholder="Add label"
          type="text"
          value={labelField.name}
          size="small"
          InputProps={customInputStyle}
        />
      </Box>
      <Stack
        direction={"row"}
        justifyContent={"start"}
        style={{ marginBottom: "20px" }}
        gap={1}
      >
        <LoadingButton
          disabled={labelField.name === ""}
          loading={isLoading}
          variant="contained"
          color="primary"
          sx={{ textTransform: "none" }}
          onClick={onHandleAddLabel}
        >
          Save
        </LoadingButton>
        <Button
          variant="outlined"
          color="primary"
          sx={{ textTransform: "none" }}
          onClick={() => setShowAddLabelField(false)}
        >
          Cancel
        </Button>
      </Stack>
    </>
  );
};

export default AddLabel;
