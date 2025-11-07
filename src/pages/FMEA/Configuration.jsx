import { useState, useEffect } from "react";
import {
  Box,
  TextField,
  MenuItem,
  Button,
  Typography,
  Container,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Tab,
  Stack,
} from "@mui/material";

import { LoadingButton, TabList, TabPanel, TabContext } from "@mui/lab";
import { useDispatch, useSelector } from "react-redux";
import {
  StoreFMEATypeConfig,
  FetchFMEAConfigList,
  DeleteFMEATypeConfig,
  UpdateFMEATypeConfig,
} from "../../Redux/features/FMEAConfiguration";
import Loader from "../../components/Loader";
import useDeleteConfirmation from "../../hooks/useDeleteConfirmation";
import DeleteConfirmationDialog from "../../components/DeleteConfirmationModal";

const questionsDesignFMEA = [
  { id: "Q1", label: "Main System or Main Function" },
  { id: "Q2", label: "PEC" },
  {
    id: "Q3",
    label:
      "Before risk control P1  (Probability of Hazard leading to hazardous situation)",
  },
  {
    id: "Q4",
    label:
      "Before risk control P2 (Probability of hazardous situation leading to harm)",
  },
  { id: "Q5", label: "Occurance Level=P1*P2" },
  { id: "Q6", label: "Severity Level" },
  { id: "Q7", label: "Risk Level" },
  { id: "Q8", label: "Risk Control Verified?" },
  {
    id: "Q9",
    label:
      "After risk control P1  (Probability of Hazard leading to hazardous situation)",
  },
  {
    id: "Q10",
    label:
      "After risk control P2 (Probability of hazardous situation leading to harm)",
  },
  {
    id: "Q11",
    label: "Residual Risk Acceptable?",
  },
  {
    id: "Q12",
    label: "Hazard",
  },
];

const questionsProcessFMEA = [
  { id: "Q1", label: "Main System or Main Function or Main Process Step" },
  { id: "Q2", label: "PEC" },
  {
    id: "Q3",
    label:
      "Before risk control P1  (Probability of Hazard leading to hazardous situation)",
  },
  {
    id: "Q4",
    label:
      "Before risk control P2 (Probability of hazardous situation leading to harm)",
  },
  { id: "Q5", label: "Occurance Level=P1*P2" },
  { id: "Q6", label: "Severity Level" },
  { id: "Q7", label: "Risk Level" },
  { id: "Q8", label: "Risk Control Verified?" },
  {
    id: "Q9",
    label:
      "After risk control P1  (Probability of Hazard leading to hazardous situation)",
  },
  {
    id: "Q10",
    label:
      "After risk control P2 (Probability of hazardous situation leading to harm)",
  },
  {
    id: "Q11",
    label: "Residual Risk Acceptable?",
  },
  {
    id: "Q12",
    label: "Hazard",
  },
];

const Configuration = () => {
  const dispatch = useDispatch();
  const [state, setFormState] = useState({
    value: "1",
    openAddType: false,
    fmeaType: "",
    selectedQuestion: "",
    inputValue: "",
    currentId: null,
    isEdit: false,
  });
  const {
    fmeaConfigStoreLoading,
    fmeaConfigDataListLoading,
    fmeaConfigDataList,
    fmeaConfigDeleteLoading,
  } = useSelector((state) => state.fmeaConfig);

  const handleStateChange = (field, value) => {
    setFormState((prevState) => ({
      ...prevState,
      [field]: value,
    }));
  };

  const fetchData = async () => {
    await dispatch(FetchFMEAConfigList());
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const data = {
      name: state.inputValue,
      type: state.selectedQuestion,
      template_name: state.fmeaType,
    };

    if (state.isEdit) {
      await dispatch(UpdateFMEATypeConfig({ id: state.currentId, data }));
    } else {
      await dispatch(StoreFMEATypeConfig(data));
    }

    fetchData();
    handleStateChange("openAddType", false);
    handleStateChange("isEdit", false);
    handleStateChange("currentId", null);
  };

  const handleDelete = async ({ id }) => {
    handleStateChange("currentId", id);
    await dispatch(DeleteFMEATypeConfig(id));
    fetchData();
  };

  const handleEdit = (list) => {
    handleStateChange("currentId", list.id);
    handleStateChange("fmeaType", list.template_name);
    handleStateChange("selectedQuestion", list.type);
    handleStateChange("inputValue", list.name);
    handleStateChange("openAddType", true);
    handleStateChange("isEdit", true);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const filteredConfigList = fmeaConfigDataList?.filter(
    (list) =>
      list.template_name ===
      (state.value === "1" ? "DesignFMEA" : "ProcessFMEA")
  );

  const questions =
    state.fmeaType === "DesignFMEA"
      ? questionsDesignFMEA
      : questionsProcessFMEA;

  const {
    isOpen,
    openConfirmation,
    closeConfirmation,
    confirmDelete,
    itemToDelete,
  } = useDeleteConfirmation(handleDelete);

  return (
    <Container sx={{ mt: 5 }}>
      <DeleteConfirmationDialog
        isOpen={isOpen}
        onClose={closeConfirmation}
        onConfirm={confirmDelete}
        item={itemToDelete}
        isLoading={fmeaConfigDeleteLoading}
      />
      <Box sx={{ marginBottom: "20px", textAlign: "right" }}>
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
          onClick={() => handleStateChange("openAddType", true)}
        >
          Add Answer Option
        </Button>
      </Box>
      <TabContext value={state.value}>
        <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
          <TabList
            onChange={(event, newValue) => handleStateChange("value", newValue)}
          >
            <Tab label="Design FMEA" value="1" />
            <Tab label="Process FMEA" value="2" />
          </TabList>
        </Box>
        <TabPanel
          value="1"
          sx={{
            overflow: "auto",
            height: "450px",
            px: 0,
          }}
        >
          {fmeaConfigDataListLoading ? (
            <Loader />
          ) : filteredConfigList?.length === 0 ? (
            <Stack
              direction={"row"}
              justifyContent={"center"}
              alignItems={"center"}
            >
              <Typography>No data available</Typography>
            </Stack>
          ) : (
            filteredConfigList?.map((list) => (
              <Stack
                key={list.id}
                sx={{ marginBottom: "10px" }}
                direction={"row"}
                justifyContent={"space-between"}
                alignItems={"center"}
                px={1}
              >
                <Typography
                  sx={{ fontWeight: "600" }}
                  minWidth={400}
                  maxWidth={400}
                >
                  {list.type}
                </Typography>
                <Typography
                  sx={{ fontWeight: "400" }}
                  width={"100%"}
                  textAlign={"center"}
                >
                  {list.name}
                </Typography>
                <Stack gap={3} direction={"row"}>
                  <Button
                    variant="contained"
                    color="primary"
                    onClick={() => handleEdit(list)}
                  >
                    Edit
                  </Button>
                  <LoadingButton
                    // loading={
                    //   state.currentId === list.id && fmeaConfigDeleteLoading
                    // }
                    variant="contained"
                    color="secondary"
                    // onClick={() => handleDelete(list.id)}
                    onClick={() => openConfirmation({ id: list.id })}
                  >
                    Delete
                  </LoadingButton>
                </Stack>
              </Stack>
            ))
          )}
        </TabPanel>
        <TabPanel
          value="2"
          sx={{
            overflow: "auto",
            height: "450px",
            px: 0,
          }}
        >
          {fmeaConfigDataListLoading ? (
            <Loader />
          ) : filteredConfigList?.length === 0 ? (
            <Stack
              direction={"row"}
              justifyContent={"center"}
              alignItems={"center"}
            >
              <Typography>No data available</Typography>
            </Stack>
          ) : (
            filteredConfigList?.map((list) => (
              <Stack
                key={list.id}
                sx={{ marginBottom: "10px" }}
                direction={"row"}
                justifyContent={"space-between"}
                alignItems={"center"}
                px={1}
              >
                <Typography
                  sx={{ fontWeight: "600" }}
                  minWidth={400}
                  maxWidth={400}
                >
                  {list.type}
                </Typography>
                <Typography
                  sx={{ fontWeight: "400" }}
                  width={"100%"}
                  textAlign={"center"}
                >
                  {list.name}
                </Typography>
                <Stack gap={3} direction={"row"}>
                  <Button
                    variant="contained"
                    color="primary"
                    onClick={() => handleEdit(list)}
                  >
                    Edit
                  </Button>
                  <LoadingButton
                    // loading={
                    //   state.currentId === list.id && fmeaConfigDeleteLoading
                    // }
                    variant="contained"
                    color="secondary"
                    // onClick={() => handleDelete(list.id)}
                    onClick={() => openConfirmation({ id: list.id })}
                  >
                    Delete
                  </LoadingButton>
                </Stack>
              </Stack>
            ))
          )}
        </TabPanel>
      </TabContext>

      <Dialog
        maxWidth="sm"
        fullWidth
        open={state.openAddType}
        onClose={() => handleStateChange("openAddType", false)}
        PaperProps={{
          component: "form",
          onSubmit: handleSubmit,
        }}
      >
        <DialogTitle>
          {state.isEdit ? "Edit Answer Option" : "Add Answer Option"}
        </DialogTitle>
        <DialogContent
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 3,
            p: 3,
            pt: "24px !important",
          }}
        >
          <TextField
            select
            label="Select FMEA Template Type"
            value={state.fmeaType}
            onChange={(event) =>
              handleStateChange("fmeaType", event.target.value)
            }
            fullWidth
            required
            size="small"
          >
            <MenuItem value="DesignFMEA">Design FMEA</MenuItem>
            <MenuItem value="ProcessFMEA">Process FMEA</MenuItem>
          </TextField>
          {state.fmeaType && (
            <TextField
              select
              label="Select a question"
              value={state.selectedQuestion}
              onChange={(event) =>
                handleStateChange("selectedQuestion", event.target.value)
              }
              fullWidth
              required
              size="small"
            >
              {questions.map((question) => (
                <MenuItem key={question.id} value={question.label}>
                  {question.label}
                </MenuItem>
              ))}
            </TextField>
          )}
          <TextField
            label="Add Option"
            value={state.inputValue}
            onChange={(event) =>
              handleStateChange("inputValue", event.target.value)
            }
            fullWidth
            required
            size="small"
          />
        </DialogContent>
        <DialogActions>
          <Button
            onClick={() =>
              setFormState((prevState) => ({
                ...prevState,
                openAddType: false,
                fmeaType: "",
                selectedQuestion: "",
                inputValue: "",
                currentId: null,
                isEdit: false,
              }))
            }
          >
            Cancel
          </Button>
          <LoadingButton
            type="submit"
            loading={fmeaConfigStoreLoading}
            variant="contained"
          >
            {state.isEdit ? "Update" : "Add"}
          </LoadingButton>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default Configuration;
