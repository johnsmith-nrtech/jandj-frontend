/* eslint-disable no-unused-vars */
/* eslint-disable react/prop-types */
import { useEffect, useRef, useState } from "react";
import {
  Button,
  FormControlLabel,
  Avatar,
  List,
  ListItem,
  ListItemAvatar,
  ListItemButton,
  ListItemText,
  Typography,
  Checkbox,
} from "@mui/material";
// import { TypesUpdate } from "../../requests/services/template";
import {
  dataSet,
  getTypeOptionsGroupBy,
  isNotNull,
} from "../../helpers/common";
import {
  Box,
  Chip,
  CircularProgress,
  Drawer,
  IconButton,
  Stack,
} from "@mui/material";
import { memo } from "react";
import CreateIcon from "@mui/icons-material/Create";
import DndForm from "../DndForm";
import AddIcon from "@mui/icons-material/Add";
import { useDispatch, useSelector } from "react-redux";
import {
  updateQuestionTypes,
  addQuestionType,
  fetchQuestionTypes,
} from "../../Redux/features/question";
import { useLocation } from "react-router-dom";

function stringToColor(string) {
  let hash = 0;
  let i;

  /* eslint-disable no-bitwise */
  for (i = 0; i < string.length; i += 1) {
    hash = string.charCodeAt(i) + ((hash << 5) - hash);
  }

  let color = "#";

  for (i = 0; i < 3; i += 1) {
    const value = (hash >> (i * 8)) & 0xff;
    color += `00${value.toString(16)}`.slice(-2);
  }
  /* eslint-enable no-bitwise */

  return color;
}

function stringAvatar(name) {
  const nameSplit = name.split(" ");
  return {
    sx: {
      bgcolor: stringToColor(name),
      width: 28,
      height: 28,
      fontSize: "0.8rem",
    },
    children: `${nameSplit[0] ? nameSplit[0][0] : ""}${
      nameSplit[1] ? nameSplit[1][0] : ""
    }`,
  };
}
// UI of question types
const OptionsQuestionType = memo(function OptionsQuestionType({
  title = "Question Answer",
  index = 1,
  options = [{ title: "" }],
  type = "simple",
}) {
  return type == "MCQ" ? (
    <Stack
      sx={{ padding: "8px", fontSize: "14px" }}
      direction="row"
      spacing={1}
      width={"100%"}
    >
      {options.map((option, opInd) => (
        <Chip
          key={`mcq-option-${index}-${opInd}`}
          size="small"
          color="primary"
          label={option.title}
          sx={{ fontSize: "12px", bgcolor: option.back_color, color: "white" }}
        />
      ))}
    </Stack>
  ) : (
    <>
      <ListItemAvatar>
        <Avatar {...stringAvatar(title)} />
      </ListItemAvatar>
      <ListItemText
        primary={title}
        sx={{
          "& .MuiTypography-root": {
            fontSize: "0.8rem",
          },
        }}
      />
    </>
  );
});

function QuestionSelection(props) {
  const dispatch = useDispatch();
  const { mcqQuestionTypes } = useSelector((state) => state.question);

  const { onClose, selectedValue, open, mcqs, types, loading, setSelected } =
    props;
  const mcqType = types?.find((type) => type.title === "MCQ");

  const defaultMCQ = {
    options: [
      mcqType ? dataSet(mcqType).group_by : 1,
      [
        {
          title: "new mcq",
          back_color: "grey",
          id: "item-1",
          sort_order: 1,
          new: true,
          type_id: mcqType ? mcqType.id : "",
          // flagged: 0,
          data: mcqType ? dataSet(mcqType) : "",
        },
      ],
    ],
  };
  const [openDrawer, setOpenDrawer] = useState(false);
  const [editMCQ, setEditMcq] = useState(defaultMCQ);
  const [isScoring, setIsScoring] = useState();

  const handleListItemClick = (value) => {
    // console.log("select type of question:", value);
    onClose(value);
  };

  const handleEditMCQ = (data, type = "data") => {
    // console.log('data selected mcq', data);
    if (type === "data") {
      setEditMcq(data);
      toggleDrawer();
    } else if (type === "options") {
      setEditMcq({ ...editMCQ, options: [editMCQ.options[0], data] });
    }
  };

  const toggleDrawer = () => {
    setOpenDrawer(!openDrawer);
  };

  const handleDrawerSave = () => {
    dispatch(addQuestionType({ options: editMCQ.options[1] }));
    toggleDrawer();
  };

  const boxRef = useRef(false);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (open && boxRef.current && !boxRef.current.contains(event.target)) {
        onClose(selectedValue);
      }
    };

    document.addEventListener("click", handleClickOutside);

    return () => {
      document.removeEventListener("click", handleClickOutside);
    };
  }, [open]);

  useEffect(() => {
    if (mcqQuestionTypes) {
      dispatch(fetchQuestionTypes());
    }
  }, [mcqQuestionTypes]);

  const handleUpdateHaveScore = (have_score) => {
    setIsScoring(have_score);
    let set_have_score;

    if (have_score) {
      set_have_score = 1;
    } else {
      set_have_score = 0;
    }

    dispatch(updateQuestionTypes({ have_score: set_have_score }));
  };

  useEffect(() => {
    if (mcqType?.have_score === 1) {
      setIsScoring(true);
    } else {
      setIsScoring(false);
    }
  }, [mcqType]);

  return (
    <Box
      ref={boxRef}
      sx={{
        fontSize: "14px",
        border: "1px solid #BFC6D4",
        borderRadius: "4px",
        background: "white",
        right: 0,
        zIndex: "1",
        overflow: "none",
        flexDirection: "column",
        display: open ? "flex" : "none",
        position: "absolute",
      }}
    >
      {loading ? (
        <CircularProgress />
      ) : (
        <Stack
          direction={"row"}
          sx={{
            borderRadius: "4px",
            fontSize: "14px",
          }}
        >
          <Box>
            <Typography
              sx={{
                fontSize: "14px",
                borderTopLeftRadius: "4px",
                padding: "12px 8px",
              }}
            >
              Select MCQ Types:
            </Typography>
            <Stack
              direction={"row"}
              alignItems={"center"}
              justifyContent={"between"}
              className=" me-3 px-2"
              sx={{ fontSize: "14px", padding: "4px 8px" }}
            >
              Create New Response
              <IconButton
                edge="end"
                color="inherit"
                onClick={() => handleEditMCQ(defaultMCQ, "data")}
                aria-label="close"
              >
                <AddIcon />
              </IconButton>
            </Stack>
            <List
              sx={{
                overflowY: "scroll",
                flexGrow: 1,
                maxHeight: "360px",
                fontSize: "14px",
              }}
            >
              {mcqs.map((mcq, mInd) => (
                <ListItem
                  key={mInd}
                  disableGutters
                  sx={{
                    padding: "0 12px 0 0",
                  }}
                >
                  <ListItemButton
                    sx={{ padding: "8px 0" }}
                    onClick={() =>
                      handleListItemClick({
                        type: "MCQ",
                        id: mcqType.id,
                        data: {
                          data: mcqType.data,
                          selectedMcq: mcq,
                        },
                      })
                    }
                  >
                    <OptionsQuestionType
                      options={mcq[1]}
                      index={mInd}
                      type="MCQ"
                    />
                  </ListItemButton>
                  <IconButton
                    edge="end"
                    color="inherit"
                    onClick={() =>
                      handleEditMCQ(
                        { type: "MCQ", original: mcqType, options: mcq },
                        "data"
                      )
                    }
                  >
                    <CreateIcon />
                  </IconButton>
                </ListItem>
              ))}
            </List>
          </Box>
          <Box sx={{ borderLeft: 1, borderColor: "#BFC6D4", fontSize: "14px" }}>
            <Typography
              sx={{
                padding: "12px 8px",
                // backgroundColor: "#FFFFFF",
                borderTopRightRadius: "4px",
                fontSize: "14px",
              }}
            >
              Select Types:
            </Typography>
            <Box mt={5}></Box>
            <List sx={{ pt: 0, overflow: "scroll", maxHeight: "360px" }}>
              {types
                .filter((type) => type.title !== "MCQ")
                .map((typeObj, tyInd) => (
                  <ListItem
                    disableGutters
                    key={`type-${tyInd}`}
                    sx={{ padding: 0 }}
                  >
                    <ListItemButton
                      sx={{ padding: "8px" }}
                      onClick={() =>
                        handleListItemClick({
                          type: typeObj.title,
                          id: typeObj.id,
                          data: typeObj,
                        })
                      }
                    >
                      <OptionsQuestionType
                        title={typeObj.title}
                        type={typeObj.title}
                      />
                    </ListItemButton>
                  </ListItem>
                ))}
            </List>
          </Box>
        </Stack>
      )}
      <Drawer
        sx={{
          "& .MuiPaper-root": {
            minWidth: "33rem",
            backgroundColor: "rgb(248, 249, 252)",
          },
        }}
        anchor="right"
        open={openDrawer}
        onClose={() => toggleDrawer(false)}
      >
        <Box className="p-4 border-bottom fw-bold d-flex align-items-center justify-content-between">
          <div>Select Settings</div>
          <FormControlLabel
            sx={{ ml: "1rem" }}
            control={
              <Checkbox
                checked={isScoring}
                onChange={() => handleUpdateHaveScore(!isScoring)}
              />
            }
            label="Scoring"
          />
        </Box>
        <DndForm
          items={editMCQ.options[1]}
          group={editMCQ.options[0]}
          mcq={mcqType}
          setItems={(options) => handleEditMCQ(options, "options")}
          isScoring={isScoring}
          setSelected={setSelected}
          selected={selectedValue}
        />

        <Stack direction={"row"} alignItems={"center"} gap={2} p={4}>
          <Button
            variant="contained"
            onClick={handleDrawerSave}
            className="text-center"
          >
            Save & Apply
          </Button>
          <Button variant="outlined" onClick={() => toggleDrawer(false)}>
            Cancel
          </Button>
        </Stack>
      </Drawer>
    </Box>
  );
}

const defaultSelected = { type: "", id: "", data: {} };

export default function TemplateQuestionTypes({
  onChange = () => {},
  value = "",
  data = {},
  selected = defaultSelected,
  setSelected = (val) => {},
  isFocused,
}) {
  const { questionTypes } = useSelector((state) => state.question);

  const [open, setOpen] = useState(false);
  const [mcqs, setMCQs] = useState([]);

  const handleClickOpen = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setOpen(true);
  };

  const handleClose = (value) => {
    setOpen(false);
    handleSetValue(value);
  };

  const handleSetValue = (value) => {
    setSelected(value);
    onChange(value);
  };

  useEffect(() => {
    if (questionTypes) {
      const mcq = questionTypes?.find((type) => type.title == "MCQ");
      setMCQs(Object.entries(getTypeOptionsGroupBy(mcq.options)));
    }
  }, [questionTypes]);

  // get data set with types
  useEffect(() => {
    let dataParsed = typeof data == "object" ? data : JSON.parse(data);
    dataParsed =
      typeof dataParsed == "object" ? dataParsed : JSON.parse(dataParsed);
    // console.log("data parsed", data, value, dataParsed, typeof dataParsed);
    if (
      dataParsed &&
      selected.type == "" &&
      typeof value == "object" &&
      value !== null
    ) {
      const type = value;
      if (type.title == "MCQ") {
        setSelected({
          type: "MCQ",
          id: type.id,
          data: {
            data: dataParsed.data,
            selectedMcq: dataParsed.selectedMcq,
            logics: dataParsed.logics,
            multiple_selection: dataParsed.multiple_selection,
            flagged_responses: dataParsed.flagged_responses,
            required: dataParsed.required,
            selected_flagged_responses: dataParsed.selected_flagged_responses,
          },
        });
      } else {
        setSelected({ type: type.title, id: type.id, data: dataParsed });
      }
    }
  }, [value]);

  const location = useLocation();
  const [titlenamefortype, setTitlenamefortype] = useState();

  const datafornames = () => {
    if (location.pathname === "/template-create-5whys") {
      // setTitlenamefortype("Instruction")
      return "Instruction";
    } else {
      if (location.pathname === "/template-create") {
        // setTitlenamefortype("Text Answer")
        return "Text Answer";
      }
    }
  };

  useEffect(() => {
    if (location.pathname === "/template-create-5whys") {
      setTitlenamefortype("Instruction");
    } else {
      if (location.pathname === "/template-create") {
        setTitlenamefortype("Text Answer");
      }
    }
    // datafornames()
  }, []);

  return (
    <Stack
      direction={"row"}
      justifyContent={"start"}
      minWidth={"30%"}
      overflow={"auto"}
    >
      {/* show ui of question types */}
      <Button
        variant="outlined"
        className="border-grey questionSelected"
        onClick={handleClickOpen}
        width={"100%"}
      >
        {isNotNull(selected) ? (
          selected.type == "MCQ" && selected.data?.selectedMcq ? (
            <OptionsQuestionType
              options={selected.data?.selectedMcq[1]}
              index={1}
              type="MCQ"
            />
          ) : (
            <OptionsQuestionType title={selected.type} type={selected.type} />
          )
        ) : (
          <OptionsQuestionType title={titlenamefortype} type="simple" />
        )}
      </Button>
      {isFocused && (
        <QuestionSelection
          selectedValue={selected}
          setSelected={setSelected}
          open={open}
          loading={false}
          onClose={handleClose}
          types={questionTypes}
          mcqs={mcqs}
        />
      )}
    </Stack>
  );
}
