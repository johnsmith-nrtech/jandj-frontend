/* eslint-disable no-unused-vars */
/* eslint-disable no-prototype-builtins */
/* eslint-disable react/prop-types */
import { useState, useEffect, useReducer } from "react";
import {
  Stack,
  Box,
  Button,
  Checkbox,
  Chip,
  Drawer,
  FormControlLabel,
  FormLabel,
  IconButton,
  ListItem,
  MenuItem,
  Radio,
  RadioGroup,
  Slider,
  TextField,
} from "@mui/material";
import { AccountTree, Close } from "@mui/icons-material";
import { Select as SelectMUI } from "@mui/material";
import farenheiht from "./fahrenheit.svg";
import centigrade from "./centigrade.svg";
// import { uploadFile } from "../requests/services/file";
import { isObjectInArray, logicOptions, parseString } from "../helpers/common";
import { blue } from "@mui/material/colors";
import MainTabs from "./MainTabs";
import { uploadFile } from "../Redux/features/filesSlice";
import { useDispatch } from "react-redux";

const QuestionTypes = (
  {
    onChangeTarget,
    onAddQuestion,
    selected,
    id,
    type,
    clone,
    onRemoveQuestion = () => {},
    setIsFocused = (val) => {},
    typeData,
    onChangeType = () => {},
    value,
    onBlur = () => {},
    onFocus = () => {},
    onChange = () => {},
  },
  ref
) => {
  const initialTypeData = {
    options: [],
    required: false,
    multiple_selection: false,
  };
  const [selectedDrawerTemplate, setSelectedDrawerTemplate] = useState("");
  const [error, setError] = useState("");
  const [image, setImage] = useState("");
  const dispatch = useDispatch();
  const [typeDataObj, dispatchDataObj] = useReducer(
    setupTypeDataReducer,
    initialTypeData
  );
  const [openDrawer, setOpenDrawer] = useState(false);

  const handleDeleteTrigger = (trigger, index) => {
    onRemoveQuestion(typeDataObj.logics[index].triggerQuestion);
    handleSelectTypeData(
      [
        ...typeDataObj.logics.filter((item, fInd) => fInd !== index),
        {
          ...typeDataObj.logics[index],
          selectedtriggers: [
            ...typeDataObj.logics[index].selectedtriggers.filter(
              (o) => o.key !== trigger.key
            ),
          ],
        },
      ],
      "logics",
      "deepArrayOriginal"
    );
  };

  const handleAddLogic = () => {
    let logicObj = "";
    switch (selected.data.title || selected.type) {
      case "Document Number":
        logicObj = parseString(selected.data.data.sentence);
        // setLogicDivObj(logicObj);
        // onChange();
        handleSelectTypeData(
          [
            {
              ...logicObj,
              selectedCondition: logicObj.conditions[0].toLowerCase(),
              text: "",
              selectedtriggers: [],
            },
          ],
          "logics",
          "deepArrayOriginal"
        );

        break;
      case "MCQ":
        logicObj = parseString(selected.data.data.sentence);

        typeDataObj.hasOwnProperty("logics") && typeDataObj?.logics?.length > 0
          ? handleSelectTypeData(
              [
                {
                  ...logicObj,
                  selectedCondition: logicObj.conditions[0].toLowerCase(),
                  text: "",
                  selectedtriggers: [],
                  selected_option_trigger: typeDataObj.selectedMcq[1][0],
                },
              ],
              "logics",
              "deepArray"
            )
          : handleSelectTypeData(
              [
                {
                  ...logicObj,
                  selectedCondition: logicObj.conditions[0].toLowerCase(),
                  text: "",
                  selectedtriggers: [],
                  selected_option_trigger: typeDataObj.selectedMcq[1][0],
                },
              ],
              "logics",
              "deepArrayOriginal"
            );

        break;
    }
  };
  // console.log("type selection data obj", typeDataObj);

  const toggleDrawer = () => {
    setOpenDrawer(!openDrawer);
  };

  const handleDrawerSave = () => {};

  const uploadFileHandler = (file) => {
    const formData = new FormData();
    formData.append(`file`, file);
    // uploadFile(formData).then((response) => {
    //   handleSelectTypeData(response.data.data, "file");
    // });

    dispatch(uploadFile(formData)).then((response) => {
      handleSelectTypeData(response.payload.data, "file");
    });
  };

  // const deleteFileHandler = () => {
  //   if (typeDataObj.file) {
  //     deleteFile({ id }).then(() => {
  //       setImage(null);
  //       handleSelectTypeData("", "file");
  //     });
  //   } else {
  //     setImage(null);
  //     handleSelectTypeData("", "file");
  //   }
  // };

  const handleImageChange = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const file = e.target.files[0];

    // Check if a file is selected
    if (!file) {
      setError("Please select an image or pdf file.");
      return;
    }

    // Check if the selected file is an image (you can add more specific checks)
    if (!file.type.startsWith("image/") || !file.type.startsWith("pdf/")) {
      setError("Please select a valid image or pdf file.");
      return;
    }

    // Reset any previous error message
    setError("");

    const imageUrl = URL.createObjectURL(file);
    uploadFileHandler(file);
    setImage(imageUrl);
  };

  const handleSelectTypeData = (e, key, type = "input") => {
    // console.log(e, key, type);
    if (e.target) {
      e.preventDefault();
      e.stopPropagation();
    }
    if (type == "input") {
      dispatchDataObj({ type: "edit", key: key, value: e.target.value });
    } else if (type == "checkbox") {
      dispatchDataObj({ type: "edit", key: key, value: e.target.checked });
    } else if (type == "deep") {
      dispatchDataObj({
        type: "edit",
        key: key,
        value: { ...typeDataObj[key], ...e },
      });
    } else if (type == "deepArray") {
      dispatchDataObj({
        type: "edit",
        key: key,
        value: [...typeDataObj[key], ...e],
      });
    } else if (type == "deepArrayOriginal") {
      dispatchDataObj({ type: "edit", key: key, value: e });
      dispatchDataObj({
        type: "edit",
        key: "flagged_responses",
        value:
          typeDataObj.selected_flagged_responses.length === 0 ||
          (typeDataObj.selected_flagged_responses.length &&
            Array.isArray(e) &&
            e.length !== 0)
            ? true
            : Array.isArray(e) && e.length === 0
            ? false
            : false,
      });
    }
  };

  function setupTypeDataReducer(obj, action) {
    // console.log(action.type, obj);
    switch (action.type) {
      case "Number":
        return {
          selectedType: "number",
          required: false,
          multiple_selection: false,
        };
      case "Document Number":
        return {
          format: "000001",
        };
      case "temperature":
        return {
          selectedType: "temperature",
          condition: "between",
          grade: "centigrade",
          range1: "",
          range2: "",
        };
      case "calculation":
        return {
          selectedType: "calculation",
          range: "",
        };
      case "edit":
        return {
          ...obj,
          [action.key]: action.value,
        };
      case "Date & Time":
      case "Inspection Date":
        return {
          required: false,
          dateRequired: false,
          timeRequired: false,
        };
      case "Media":
        return {
          required: false,
          file: "",
        };
      // case "Slider":
      //   return {
      //     required: false,
      //     min: 0,
      //     max: 10,
      //     increment: 1,
      //   };
      case "Site":
        return {
          required: false,
          ...selected.data,
        };
      case "Assets":
        return {
          required: false,
          selected_assets_option: "all",
          selected_assets: [],
        };
      case "Text Answer":
        return {
          required: false,
          format: "short_answer",
          ...selected.data,
        };
      case "Location":
        return {
          required: false,
          location: "",
        };
      case "Instruction":
        return {
          file: "",
        };
      case "MCQ":
        return {
          required: false,
          multiple_selection: false,
          flagged_responses: false,
          selected_flagged_responses: [],
          ...selected.data,
        };

      default: {
        throw Error("Unknown action: " + action.type);
      }
    }
  }

  const handleChangeDocumentFormat = () => {
    toggleDrawer();
    //send data onChangeType();
  };

  useEffect(() => {
    setupTypeQuestionData(selected.data.title || selected.type);
  }, [selected]);

  useEffect(() => {
    // console.log({ ...selected, data: typeDataObj, type: selected.data });
    onChangeType({ ...selected, data: typeDataObj });
  }, [typeDataObj]);

  const options = [
    { value: "furniture", label: "Furniture" },
    { value: "Laptops", label: "Latops" },
    { value: "lights", label: "Lights" },
  ];

  const handleDrawerOption = (option) => {
    switch (option) {
      case "Document Number":
        return (
          <Box className="fields">
            <TextField
              value={typeDataObj.format}
              onChange={(e) => handleSelectTypeData(e, "format", "input")}
              placeholder="Type ..."
            />
          </Box>
        );
      case "temperature":
        return (
          <Box className="fields">
            Temperature Should be
            <div>
              <SelectMUI
                value={typeDataObj.condition || " "}
                onChange={(e) => handleSelectTypeData(e, "condition", "input")}
                displayEmpty
                inputProps={{ "aria-label": "Without label" }}
              >
                <MenuItem value=" ">
                  <em>None</em>
                </MenuItem>
                <MenuItem value={"between"}>Between</MenuItem>
                <MenuItem value={"greaterthanorequalto"}>
                  Greater Than or Equal To
                </MenuItem>
                <MenuItem value={"lessthanorequalto"}>
                  Less Than or Equal To
                </MenuItem>
              </SelectMUI>
            </div>
            <div className="form-group">
              {typeDataObj.condition === "between" ? (
                <input
                  value={typeDataObj.range1}
                  onChange={(e) => handleSelectTypeData(e, "range1", "input")}
                  className="temperature form-control"
                  type="number"
                />
              ) : (
                ""
              )}
              <input
                value={typeDataObj.range2}
                onChange={(e) => handleSelectTypeData(e, "range2", "input")}
                className="temperature form-control"
                type="number"
              />
            </div>
            <div>
              <SelectMUI
                value={typeDataObj.grade || " "}
                onChange={(e) => handleSelectTypeData(e, "grade", "input")}
                displayEmpty
                inputProps={{ "aria-label": "Without label" }}
              >
                <MenuItem value=" ">
                  <em>None</em>
                </MenuItem>
                <MenuItem value={"centigrade"}>
                  <div>
                    <img src={centigrade} />
                  </div>
                </MenuItem>
                <MenuItem value={"fahrenheit"}>
                  <div>
                    <img src={farenheiht} />
                  </div>
                </MenuItem>
              </SelectMUI>
            </div>
          </Box>
        );
      // case "Slider":
      //   return (
      //     <Box className="fields">
      //       Slider be
      //       <div>
      //         <Slider
      //           aria-label="Default"
      //           valueLabelDisplay="auto"
      //           defaultValue={0}
      //           min={parseInt(typeDataObj.min)}
      //           step={parseInt(typeDataObj.increment)}
      //           max={parseInt(typeDataObj.max)}
      //         />
      //         <div className="form-group">
      //           <input
      //             value={typeDataObj.min}
      //             onChange={(e) => handleSelectTypeData(e, "min", "input")}
      //             className="form-control"
      //             type="number"
      //           />
      //           <input
      //             value={typeDataObj.max}
      //             onChange={(e) => handleSelectTypeData(e, "max", "input")}
      //             className="form-control"
      //             type="number"
      //           />
      //           <input
      //             value={typeDataObj.increment}
      //             onChange={(e) =>
      //               handleSelectTypeData(e, "increment", "input")
      //             }
      //             className="form-control"
      //             type="number"
      //           />
      //         </div>
      //       </div>
      //     </Box>
      //   );
      case "Assets":
        return (
          <Box className="fields">
            You can define the list of assets that can be selected during an
            inspection
            <FormLabel id="demo-radio-buttons-group-label">
              Show Assets From
            </FormLabel>
            <RadioGroup
              aria-labelledby="demo-radio-buttons-group-label"
              value={typeDataObj.selected_assets_option}
              onChange={(e) =>
                handleSelectTypeData(e, "selected_assets_option", "input")
              }
              name="radio-buttons-group"
            >
              <FormControlLabel
                value="all"
                control={<Radio />}
                label="All Assets Types"
              />
              <FormControlLabel
                value="specific"
                control={<Radio />}
                label="Specific Assets Types"
              />
            </RadioGroup>
            <div>
              <SelectMUI
                defaultValue={typeDataObj.selected_assets}
                onChange={(e) =>
                  handleSelectTypeData(e, "selected_assets", "input")
                }
                options={options}
                isMulti={true}
              />
            </div>
          </Box>
        );
    }
  };

  const setLogicButton = (
    <Button
      sx={{ padding: "0px", textTransform: "capitalize" }}
      startIcon={<AccountTree sx={{ width: "16px" }} />}
      onClick={handleAddLogic}
    >
      Add Logic
    </Button>
  );
  const setRequiredCheckbox = (
    <Checkbox
      sx={{
        paddingY: 0,
      }}
      checked={typeDataObj.required}
      inputProps={{ "aria-label": "controlled" }}
      onChange={(e) => handleSelectTypeData(e, "required", "checkbox")}
    />
  );

  const logicDiv = (index) => {
    return (
      typeDataObj.logics[index] && (
        <Stack direction={"row"} alignItems={"center"} fontSize={"0.8rem"}>
          {typeDataObj.logics[index].ifAnswerPart}
          {conditionsDiv(index)}
          {typeDataObj.logics[index].hasOwnProperty(
            "selected_option_trigger"
          ) && (
            <SelectMUI
              label="+change"
              sx={{
                ".MuiOutlinedInput-notchedOutline": { borderStyle: "none" },
                color: "blue",
                padding: "2px",
              }}
              value={
                typeDataObj.logics[index].selected_option_trigger.id || " "
              }
              onChange={(e) => {
                handleSelectTypeData(
                  [
                    ...typeDataObj.logics.filter(
                      (item, fInd) => fInd !== index
                    ),
                    {
                      ...typeDataObj.logics[index],
                      selected_option_trigger: typeDataObj.selectedMcq[1].find(
                        (o) => o.id === e.target.value
                      ),
                    },
                  ],
                  "logics",
                  "deepArrayOriginal"
                );
              }}
              inputProps={{
                "aria-label": "Without label",
                IconComponent: () => {},
              }}
            >
              {typeDataObj.hasOwnProperty("selectedMcq") &&
                typeDataObj.selectedMcq[1].map((option, opInd) => (
                  <MenuItem value={option.id} key={opInd}>
                    <Chip
                      key={`mcq-option-${opInd}`}
                      size="small"
                      color="primary"
                      label={option.title}
                      sx={{
                        fontSize: "12px",
                        bgcolor: option.back_color,
                        color: "white",
                      }}
                    />
                  </MenuItem>
                ))}
            </SelectMUI>
          )}
          {typeDataObj.logics[index].triggerPart}{" "}
          {typeDataObj.logics[index].selectedtriggers.length > 0
            ? ""
            : triggerDiv(index)}
          {typeDataObj.logics[index].selectedtriggers.length > 0 &&
            typeDataObj.logics[index].selectedtriggers.map((trigger) => (
              <Chip
                key={trigger.id}
                size="small"
                color="primary"
                label={trigger.name}
                sx={{
                  fontSize: "12px",
                  bgcolor: blue[100],
                  color: blue[600],
                  marginLeft: 2,
                }}
                onDelete={() => handleDeleteTrigger(trigger, index)}
              />
            ))}
        </Stack>
      )
    );
  };

  const conditionsDiv = (index) => {
    return (
      <SelectMUI
        sx={{
          ".MuiOutlinedInput-notchedOutline": { borderStyle: "none" },
          color: "blue",
          padding: "2px",
        }}
        defaultValue={typeDataObj.logics[index].selectedCondition || " "}
        value={typeDataObj.logics[index].selectedCondition || " "}
        onChange={(e) => {
          handleSelectTypeData(
            [
              ...typeDataObj.logics.filter((item, fInd) => fInd !== index),
              {
                ...typeDataObj.logics[index],
                selectedCondition: e.target.value,
              },
            ],
            "logics",
            "deepArrayOriginal"
          );
        }}
        inputProps={{ "aria-label": "Without label", IconComponent: () => {} }}
      >
        {typeDataObj.logics[index].conditions.map((con, i) => (
          <MenuItem key={i} value={con.toLowerCase()}>
            {con}
          </MenuItem>
        ))}
      </SelectMUI>
    );
  };

  const triggerDiv = (index) => {
    return (
      <SelectMUI
        label="+trigger"
        sx={{
          ".MuiOutlinedInput-notchedOutline": { borderStyle: "none" },
          color: "blue",
          padding: "2px",
        }}
        value={" "}
        onChange={(e) => {
          onAddQuestion(true, index);
          handleSelectTypeData(
            [
              ...typeDataObj.logics.filter((item, fInd) => fInd !== index),
              {
                ...typeDataObj.logics[index],
                selectedtriggers: [
                  ...typeDataObj.logics[index].selectedtriggers,
                  logicOptions.find((o) => o.key === e.target.value),
                ],
              },
            ],
            "logics",
            "deepArrayOriginal"
          );
        }}
        inputProps={{ "aria-label": "Without label", IconComponent: () => {} }}
      >
        <MenuItem value={" "}>+trigger</MenuItem>
        {logicOptions.map((Lo) => (
          <MenuItem key={Lo.key} value={Lo.key}>
            {Lo.icon}
            {Lo.name}
          </MenuItem>
        ))}
      </SelectMUI>
    );
  };

  // set type question
  const setupTypeQuestionData = (option) => {
    // console.log("option", option);
    switch (option) {
      case "Number":
      case "number":
        dispatchDataObj({ type: "Number" });
        break;
      case "Document Number":
        dispatchDataObj({ type: "Document Number" });
        break;
      case "temperature":
        dispatchDataObj({ type: "temperature" });
        setSelectedDrawerTemplate("temperature");
        toggleDrawer();
        break;
      case "calculation":
        dispatchDataObj({ type: "calculation" });
        setSelectedDrawerTemplate("calculation");
        toggleDrawer();
        break;
      case "Date & Time":
        dispatchDataObj({ type: "Date & Time" });
        break;
      case "Media":
        dispatchDataObj({ type: "Media" });
        break;
      // case "Slider":
      //   dispatchDataObj({ type: "Slider" });
      //   setSelectedDrawerTemplate("Slider");
      //   toggleDrawer();
      //   break;
      case "Assets":
        dispatchDataObj({ type: "Assets" });
        setSelectedDrawerTemplate("Assets");
        break;
      case "Text Answer":
        dispatchDataObj({ type: "Text Answer" });
        break;
      case "Location":
        dispatchDataObj({ type: "Location" });
        break;
      case "Instruction":
        dispatchDataObj({ type: "Instruction" });
        break;
      case "MCQ":
        dispatchDataObj({ type: "MCQ" });
        break;
      case "Site":
        dispatchDataObj({ type: "Site" });
        break;
    }
  };

  const handleFlaggedChecked = (e) => {
    if (typeDataObj?.flagged_responses) {
      handleSelectTypeData(
        [],
        "selected_flagged_responses",
        "deepArrayOriginal"
      );
      handleSelectTypeData(e, "flagged_responses", "checkbox");
    }
  };

  const selectTypeQuestion = () => {
    // console.log("selected item:", selected.type);
    switch (selected.data.title || selected.type) {
      case "input":
        return null;
      case "Boolean":
        return (
          <Box
            bgcolor={"#F8F9FC"}
            paddingX={2}
            paddingY={1}
            fontSize={"0.875rem"}
            border={1}
            borderTop={"none"}
            borderColor={"rgb(191, 198, 212)"}
          >
            <Stack direction={"row"} alignItems={"center"}>
              <Button variant="outlined">Yes</Button>
              <Button className="ms-2" variant="outlined">
                No
              </Button>
            </Stack>
          </Box>
        );
      case "Document Number":
        return (
          <Box
            bgcolor={"#F8F9FC"}
            paddingX={2}
            paddingY={1}
            fontSize={"0.875rem"}
            border={1}
            borderTop={"none"}
            borderColor={"rgb(191, 198, 212)"}
          >
            <Stack direction={"row"} alignItems={"center"}>
              {setLogicButton}
              <Stack
                direction={"row"}
                alignItems={"center"}
                className="ps-2 border-start border-2"
              >
                Format:
                <Button onClick={handleChangeDocumentFormat}>
                  {typeDataObj.format}
                </Button>
              </Stack>
            </Stack>
            {typeDataObj.hasOwnProperty("logics") &&
              typeDataObj.logics.length > 0 &&
              typeDataObj.logics.map((val, lInd) => logicDiv(lInd))}
          </Box>
        );
      case "Number":
        return (
          <Box
            bgcolor={"#F8F9FC"}
            paddingX={2}
            paddingY={1}
            fontSize={"0.875rem"}
            border={1}
            borderTop={"none"}
            borderColor={"rgb(191, 198, 212)"}
          >
            <Stack direction={"row"} alignItems={"center"}>
              {setLogicButton}
              <Box className="me-2">{setRequiredCheckbox} Required</Box>
              <Box className="border-start border-2 ps-2">
                <span>Format:</span>
                <SelectMUI
                  sx={{
                    ".MuiOutlinedInput-notchedOutline": { borderStyle: "none" },
                    ".MuiSelect-select": {
                      paddingTop: "5px",
                      paddingBottom: "5px",
                    },
                    color: "blue",
                    padding: "2px",
                  }}
                  displayEmpty
                  defaultValue={typeDataObj.selectedType || " "}
                  value={typeDataObj.selectedType || " "}
                  onChange={(e) => {
                    setupTypeDataReducer(
                      { format: e.target.value },
                      { title: "Text Answer" }
                    );
                  }}
                  inputProps={{
                    "aria-label": "Without label",
                    IconComponent: () => {},
                  }}
                >
                  <MenuItem value=" ">
                    <em>None</em>
                  </MenuItem>
                  <MenuItem value={"number"}>Number</MenuItem>
                  <MenuItem value={"temperature"}>Temperature</MenuItem>
                  <MenuItem value={"calculation"}>Calculation</MenuItem>
                </SelectMUI>
              </Box>
            </Stack>
          </Box>
        );
      case "Check Box":
        return (
          <Box
            bgcolor={"#F8F9FC"}
            paddingX={2}
            paddingY={1}
            fontSize={"0.875rem"}
            border={1}
            borderTop={"none"}
            borderColor={"rgb(191, 198, 212)"}
          >
            <Stack direction={"row"} alignItems={"center"}>
              {setLogicButton}
              {setRequiredCheckbox} Required
            </Stack>
          </Box>
        );
      case "Date & Time":
      case "Inspection Date":
        return (
          <Box
            bgcolor={"#F8F9FC"}
            paddingX={2}
            paddingY={1}
            fontSize={"0.875rem"}
            border={1}
            borderTop={"none"}
            borderColor={"rgb(191, 198, 212)"}
          >
            <Stack direction={"row"} alignItems={"center"}>
              <Stack direction={"row"} alignItems={"center"} className=" pe-2">
                {setRequiredCheckbox} Required
              </Stack>
              <Stack
                direction={"row"}
                alignItems={"center"}
                className="border-start border-2 "
              >
                <Checkbox
                  checked={typeDataObj.dateRequired}
                  inputProps={{ "aria-label": "controlled" }}
                  onChange={(e) =>
                    handleSelectTypeData(e, "dateRequired", "checkbox")
                  }
                />
                <div>Date</div>
                <Checkbox
                  checked={typeDataObj.timeRequired}
                  inputProps={{ "aria-label": "controlled" }}
                  onChange={(e) =>
                    handleSelectTypeData(e, "timeRequired", "checkbox")
                  }
                />
                <div>Time</div>
              </Stack>
            </Stack>
          </Box>
        );
      case "MCQ":
        return (
          <>
            <Box
              bgcolor={"#F8F9FC"}
              paddingX={2}
              paddingY={1}
              fontSize={"0.875rem"}
              border={1}
              borderTop={"none"}
              borderColor={"rgb(191, 198, 212)"}
            >
              <Stack direction={"row"} alignItems={"center"}>
                {setLogicButton}
                <Stack
                  direction={"row"}
                  alignItems={"center"}
                  className="pe-2 ms-2 border-start border-2"
                >
                  {setRequiredCheckbox} Required
                </Stack>
                <Stack
                  direction={"row"}
                  alignItems={"center"}
                  className="pe-2 ms-2 border-start border-2"
                >
                  <Checkbox
                    sx={{
                      paddingY: 0,
                    }}
                    checked={typeDataObj.multiple_selection}
                    inputProps={{ "aria-label": "controlled" }}
                    onChange={(e) =>
                      handleSelectTypeData(e, "multiple_selection", "checkbox")
                    }
                  />
                  Multiple Selection
                </Stack>

                <Stack
                  direction={"row"}
                  alignItems={"center"}
                  className="pe-2 ms-2 border-start border-2"
                >
                  <FormControlLabel
                    sx={{ flex: "none", margin: 0 }}
                    control={
                      <Checkbox
                        sx={{
                          paddingY: 0,
                        }}
                        checked={typeDataObj.flagged_responses}
                        inputProps={{ "aria-label": "controlled" }}
                        onChange={(e) => handleFlaggedChecked(e)}
                      />
                    }
                    label={
                      typeDataObj?.selectedMcq &&
                      typeDataObj?.selected_flagged_responses?.length ===
                        typeDataObj?.selectedMcq[1]?.length &&
                      "Flagged Responses"
                    }
                  />
                  {typeDataObj.hasOwnProperty("selectedMcq") &&
                    typeDataObj.selectedMcq &&
                    typeDataObj.selected_flagged_responses.length !==
                      typeDataObj.selectedMcq[1].length && (
                      <SelectMUI
                        sx={{
                          ".MuiOutlinedInput-notchedOutline": {
                            borderStyle: "none",
                          },
                          "& .MuiSelect-select": {
                            padding: "2px",
                          },
                        }}
                        value={" "}
                        onChange={(e) => {
                          let newValue = [
                            ...typeDataObj.selected_flagged_responses,
                          ];
                          newValue.push(
                            typeDataObj.selectedMcq[1].find(
                              (o) => o.id === e.target.value
                            )
                          );
                          handleSelectTypeData(
                            newValue,
                            "selected_flagged_responses",
                            "deepArrayOriginal"
                          );
                        }}
                        inputProps={{
                          "aria-label": "Without label",
                          IconComponent: () => {},
                        }}
                      >
                        <MenuItem value=" ">Flagged Responses</MenuItem>
                        {typeDataObj.selectedMcq[1].map((option, opInd) =>
                          !isObjectInArray(
                            typeDataObj.selected_flagged_responses,
                            option
                          ) ? (
                            <MenuItem value={option.id} key={opInd}>
                              <Chip
                                key={`mcq-option-${opInd}`}
                                size="small"
                                color="primary"
                                label={option.title}
                                sx={{
                                  fontSize: "12px",
                                  bgcolor: option.back_color,
                                  color: "white",
                                }}
                              />
                            </MenuItem>
                          ) : null
                        )}
                      </SelectMUI>
                    )}
                  {typeDataObj.selected_flagged_responses && (
                    <Box sx={{ display: "flex", gap: "0 8px" }}>
                      {typeDataObj?.selected_flagged_responses?.map((res) => (
                        <Chip
                          key={res.id}
                          size="small"
                          color="primary"
                          label={res.title}
                          sx={{
                            fontSize: "12px",
                            bgcolor: res.back_color,
                            color: "white",
                          }}
                          onDelete={(e) => {
                            handleSelectTypeData(
                              [
                                ...typeDataObj.selected_flagged_responses.filter(
                                  (o) => o.id !== res.id
                                ),
                              ],
                              "selected_flagged_responses",
                              "deepArrayOriginal"
                            );
                          }}
                        />
                      ))}
                    </Box>
                  )}
                </Stack>
              </Stack>
            </Box>
            <Stack direction={"row"}>
              <Box className="questionBase-border"></Box>
              {typeDataObj?.hasOwnProperty("logics") &&
                typeDataObj.logics?.length > 0 && (
                  <MainTabs
                    sendFeedBack={false}
                    tabs={typeDataObj.logics.map((val, lInd) => ({
                      label: `Logic-${lInd}`,
                      child: logicDiv(lInd),
                    }))}
                  ></MainTabs>
                )}
            </Stack>
          </>
        );
      // case "Slider":
      //   return (
      //     <Box
      //       bgcolor={"#F8F9FC"}
      //       paddingX={2}
      //       paddingY={1}
      //       fontSize={"0.875rem"}
      //       border={1}
      //       borderTop={"none"}
      //       borderColor={"rgb(191, 198, 212)"}
      //     >
      //       <Stack direction={"row"} alignItems={"center"}>
      //         {setLogicButton}
      //         <Stack direction={"row"} alignItems={"center"}>
      //           {setRequiredCheckbox} Required
      //         </Stack>
      //         <Stack
      //           direction={"row"}
      //           alignItems={"center"}
      //           className="border-start ms-2 ps-2 pb-1"
      //         >
      //           Range:
      //           <Button className="pb-0" onClick={toggleDrawer}>
      //             {typeDataObj.min} - {typeDataObj.max}
      //           </Button>
      //         </Stack>
      //       </Stack>
      //     </Box>
      //   );
      case "Site":
        return (
          <Box
            bgcolor={"#F8F9FC"}
            paddingX={2}
            paddingY={1}
            fontSize={"0.875rem"}
            border={1}
            borderTop={"none"}
            borderColor={"rgb(191, 198, 212)"}
          >
            <Stack direction={"row"} alignItems={"center"}>
              <Stack direction={"row"} alignItems={"center"}>
                {setRequiredCheckbox} Required
              </Stack>
              <Stack
                direction={"row"}
                alignItems={"center"}
                className="ms-2 border-2 p-2 border-start"
              >
                <a>Manage Sites</a>
              </Stack>
            </Stack>
          </Box>
        );
      case "Inspection Location":
        return (
          <Box
            bgcolor={"#F8F9FC"}
            paddingX={2}
            paddingY={1}
            fontSize={"0.875rem"}
            border={1}
            borderTop={"none"}
            borderColor={"rgb(191, 198, 212)"}
          >
            <Stack direction={"row"} alignItems={"center"}>
              <Stack direction={"row"} alignItems={"center"}>
                {setRequiredCheckbox} Required
              </Stack>
            </Stack>
          </Box>
        );
      case "Person":
      case "Signature":
        return (
          <Box
            bgcolor={"#F8F9FC"}
            paddingX={2}
            paddingY={1}
            fontSize={"0.875rem"}
            border={1}
            borderTop={"none"}
            borderColor={"rgb(191, 198, 212)"}
          >
            <Stack direction={"row"} alignItems={"center"} gap={1}>
              {setLogicButton}
              <Box className="border-start border-2">
                {setRequiredCheckbox} Required
              </Box>
            </Stack>
          </Box>
        );
      case "Annotation":
        return (
          <Box
            bgcolor={"#F8F9FC"}
            paddingX={2}
            paddingY={1}
            fontSize={"0.875rem"}
            border={1}
            borderTop={"none"}
            borderColor={"rgb(191, 198, 212)"}
          >
            <Stack direction={"row"} alignItems={"center"}>
              <Box>{setRequiredCheckbox} Required</Box>
              <Stack
                direction={"row"}
                alignItems={"center"}
                className="ms-2 ps-2 border-start border-2 "
              >
                <a>Upload image a annotate</a>
              </Stack>
            </Stack>
          </Box>
        );
      case "Text Answer":
        return (
          <Box
            bgcolor={"#F8F9FC"}
            paddingX={2}
            paddingY={1}
            fontSize={"0.875rem"}
            border={1}
            borderTop={"none"}
            borderColor={"rgb(191, 198, 212)"}
          >
            <Stack direction={"row"}>
              {setLogicButton}
              <Stack
                direction={"row"}
                alignItems={"center"}
                className="border-2 border-start ms-2 ps-2"
              >
                {setRequiredCheckbox} Required
              </Stack>
              <Stack
                direction={"row"}
                alignItems={"center"}
                className="border-2 border-start ms-2 ps-2"
              >
                Format:
                <SelectMUI
                  sx={{
                    fontSize: "0.875rem",
                    ".MuiOutlinedInput-notchedOutline": {
                      borderStyle: "none",
                    },
                    ".MuiSelect-select": {
                      paddingTop: "5px",
                      paddingBottom: "5px",
                    },
                    color: "blue",
                  }}
                  defaultValue={typeDataObj.format || " "}
                  value={typeDataObj.format || " "}
                  onChange={(e) => {
                    handleSelectTypeData(e, "format");
                  }}
                  inputProps={{
                    "aria-label": "Without label",
                    IconComponent: () => {},
                  }}
                >
                  <MenuItem value={"short_answer"}>Short Answer</MenuItem>
                  <MenuItem value={"paragraph"}>Paragraph</MenuItem>
                </SelectMUI>
              </Stack>
            </Stack>
          </Box>
        );
      case "Media":
      case "Location":
        return (
          <Box
            bgcolor={"#F8F9FC"}
            paddingX={2}
            paddingY={1}
            fontSize={"0.875rem"}
            border={1}
            borderTop={"none"}
            borderColor={"rgb(191, 198, 212)"}
          >
            <Stack direction={"row"} alignItems={"center"}>
              {setRequiredCheckbox} Required
            </Stack>
          </Box>
        );
      case "Assets":
        return (
          <Box
            bgcolor={"#F8F9FC"}
            paddingX={2}
            paddingY={1}
            fontSize={"0.875rem"}
            border={1}
            borderTop={"none"}
            borderColor={"rgb(191, 198, 212)"}
          >
            <Stack direction={"row"} alignItems={"center"}>
              {setRequiredCheckbox} Required
            </Stack>
          </Box>
        );
      case "Instruction":
        return (
          <Box
            bgcolor={"#F8F9FC"}
            paddingX={2}
            paddingY={1}
            fontSize={"0.875rem"}
            border={1}
            borderTop={"none"}
            borderColor={"rgb(191, 198, 212)"}
          >
            <Stack direction={"row"} alignItems={"center"}>
              <Box className="pe-2 border-end border-2 p-1 text-primary">
                <label htmlFor="raised-button-file">
                  Upload Media attachment
                </label>
              </Box>
              <input
                id="raised-button-file"
                hidden
                type="file"
                accept="image/*" // Allow only image files
                onChange={handleImageChange}
              />
              <Box className="ps-2 p-1 text-secondary">
                One Image or PDF document can be uploaded
              </Box>
            </Stack>
          </Box>
        );
      default:
        return null;
    }
  };

  return (
    <>
      {selectTypeQuestion()}

      <Drawer
        sx={{
          "& .MuiPaper-root": {
            minWidth: "33rem",
          },
        }}
        anchor="right"
        open={openDrawer}
        onClose={() => toggleDrawer(false)}
      >
        <Box className="py-1 border-bottom fw-bold d-flex align-items-center justify-content-between">
          <Box>Select Settings tes</Box>
          <IconButton onClick={() => toggleDrawer(false)}>
            <Close
              sx={{
                color: "black",
                strokeWidth: 2,
              }}
            />
          </IconButton>
        </Box>
        <Box>{handleDrawerOption(selectedDrawerTemplate)}</Box>

        <Button
          variant="contained"
          onClick={handleDrawerSave}
          className="text-center"
        >
          Save
        </Button>
      </Drawer>
    </>
  );
};

export default QuestionTypes;
