/* eslint-disable react/prop-types */
import { useState, useEffect } from "react";
import {
  ToggleButtonGroup,
  ToggleButton,
  Select,
  Checkbox,
  MenuItem,
  ListItemText,
} from "@mui/material";

const ITEM_HEIGHT = 48;
const ITEM_PADDING_TOP = 8;
const MenuProps = {
  PaperProps: {
    style: {
      maxHeight: ITEM_HEIGHT * 4.5 + ITEM_PADDING_TOP,
      width: 250,
    },
  },
};

const TemplateDisplayData = ({
  jsonData,
  questionName,
  onChange,
  setLogicAnswer,
  flaggedItems,
  setFlaggedItems,
  repeat_Section_data,
  duplicateQuestionId,
  answerValue,
}) => {
  const [selectedValue, setSelectedValue] = useState("");
  const [personName, setPersonName] = useState([]);

  // Parse the JSON data
  const data = JSON.parse(jsonData);
  // console.log(data);

  const handleChange = (event, newAlignment, type) => {
    // console.log(newAlignment, type);

    if (type === "multiple_selection") {
      if (data.logics) {
        for (const logic of data.logics) {
          if (
            logic.selected_option_trigger &&
            logic.selected_option_trigger.title === newAlignment
          ) {
            const triggerQuestionValue = logic.triggerQuestion;
            setLogicAnswer(triggerQuestionValue);
            // console.log("Trigger Question Value:", triggerQuestionValue);
            break;
          }
        }
      }

      onChange(event);
      const {
        target: { value },
      } = event;
      setPersonName(typeof value === "string" ? value.split(",") : value);
    } else {
      if (data.logics) {
        for (const logic of data.logics) {
          if (
            logic.selected_option_trigger &&
            logic.selected_option_trigger.title === newAlignment
          ) {
            const triggerQuestionValue = logic.triggerQuestion;
            setLogicAnswer(triggerQuestionValue);
            // console.log("Trigger Question Value:", triggerQuestionValue);
            break;
          } else {
            setLogicAnswer(null);
          }
        }
      }
      if (data.selected_flagged_responses.length > 0) {
        const getData = data.selected_flagged_responses;
        const indexToUpdate = getData.findIndex(
          (item) => item.title === event.target.value
        );

        let setQuestionName;

        if (repeat_Section_data) {
          setQuestionName = questionName + " " + duplicateQuestionId;
        } else {
          setQuestionName = questionName;
        }

        if (indexToUpdate !== -1) {
          // Update the object at the found index
          const updatedObject = {
            ...getData[indexToUpdate],
            questionName: setQuestionName,
          };
          getData[indexToUpdate] = updatedObject;

          // check same question index
          if (flaggedItems.length > 0) {
            const indexSameQuestion = flaggedItems.findIndex(
              (item) => item.questionName === setQuestionName
            );

            if (indexSameQuestion !== -1) {
              setFlaggedItems((prevData) =>
                prevData.map((item, index) =>
                  index === indexSameQuestion ? updatedObject : item
                )
              );
            } else {
              setFlaggedItems((prevData) => [
                ...prevData,
                getData[indexToUpdate],
              ]);
            }
          } else {
            setFlaggedItems((prevData) => [
              ...prevData,
              getData[indexToUpdate],
            ]);
          }
        } else {
          setFlaggedItems((prevArray) =>
            prevArray.filter((item) => item.questionName !== setQuestionName)
          );
        }
      }

      onChange(event);
      setSelectedValue(newAlignment);
    }
  };

  useEffect(() => {
    if (answerValue) {
      if (data.multiple_selection) {
        setPersonName(answerValue);
      } else {
        setSelectedValue(answerValue);
      }
    }
  }, [answerValue]);

  return (
    <>
      {data.multiple_selection ? (
        <Select
          value={personName}
          onChange={(e) =>
            handleChange(e, e.target.value, "multiple_selection")
          }
          renderValue={(selected) => selected.join(", ")}
          MenuProps={MenuProps}
          fullWidth
          multiple
        >
          {data?.selectedMcq &&
            data.selectedMcq[1]?.map((option, index) => (
              <MenuItem key={index} value={option.title}>
                <Checkbox checked={personName.indexOf(option.title) > -1} />
                <ListItemText primary={option.title} />
              </MenuItem>
            ))}
        </Select>
      ) : (
        <ToggleButtonGroup
          value={selectedValue}
          exclusive
          onChange={(e, newAlignment) =>
            handleChange(e, newAlignment, "mcq_selection")
          }
          fullWidth
          sx={{ gap: "0 16px" }}
        >
          {data?.selectedMcq &&
            data.selectedMcq[1]?.map((option) => (
              <ToggleButton
                width="100%"
                key={option.id}
                value={option.title}
                aria-label="left aligned"
                sx={{
                  width: "100%",
                  color: "#006EDB",
                  "&.Mui-selected": {
                    bgcolor: option.back_color,
                    color: "#FFFFFF",
                    "&.Mui-selected:hover": {
                      bgcolor: option.back_color,
                    },
                  },
                  "&.MuiToggleButtonGroup-grouped": {
                    border: "1px solid #D7D7D7 !important",
                    borderRadius: "8px !important",
                  },
                }}
              >
                {option.title}
              </ToggleButton>
            ))}
        </ToggleButtonGroup>
      )}
    </>
  );
};

export default TemplateDisplayData;
