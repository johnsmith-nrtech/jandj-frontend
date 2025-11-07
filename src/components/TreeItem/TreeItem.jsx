/* eslint-disable react/display-name */
/* eslint-disable react/prop-types */
import { forwardRef, useRef, useState, useCallback } from "react";
import classNames from "classnames";

import styles from "./TreeItem.module.css";
import {
  AddCircleOutlineRounded,
  AllInboxOutlined,
  ChevronRight,
  DragIndicator,
  ExpandMore,
  HighlightOff,
} from "@mui/icons-material";
import {
  Button,
  styled,
  TextField,
  Box,
  Stack,
  IconButton,
  FormControlLabel,
  Checkbox,
} from "@mui/material";
import TemplateQuestionTypes from "../Templates/TemplateQuestionTypes";
import QuestionTypes from "../QuestionTypes";
import { getQuestionData } from "../../helpers/common";

const RoundButton = styled(Button)(({ theme }) => ({
  color: "white",
  borderRadius: "30px",
  textAlign: "center",
  minWidth: "34px",
  maxWidth: "34px",
  backgroundColor: "#ffa500",
  "&:hover": {
    backgroundColor: "#ff4500",
  },
}));

const RoundButton2 = styled(Button)(({ theme }) => ({
  color: "white",
  borderRadius: "30px",
  textAlign: "center",
  minWidth: "34px",
  maxWidth: "34px",
  backgroundColor: "#ffa500",
  "&:hover": {
    backgroundColor: "#ff4500",
  },
}));

export const TreeItem = forwardRef(
  (
    {
      childCount,
      clone,
      depth,
      disableSelection,
      disableInteraction,
      ghost,
      handleProps,
      indentationWidth,
      indicator,
      collapsed,
      onCollapse,
      onRemove,
      onChange,
      onChangeTarget,
      onChangeType,
      addQuestion,
      addSection,
      style,
      value,
      type,
      data,
      id,
      uId,
      isFocused,
      onFocus,
      wrapperRef,
      repeat_section,
      ...props
    },
    ref
  ) => {
    const [selected, setSelected] = useState({
      type: "",
      id: "",
      data: {},
    });
    const inputRef = useRef();

    const memoizedChangeType = useCallback(
      (newType) => {
        onChangeType(newType);
      },
      [onChangeType]
    );

    const memoizedSelect = useCallback(
      (newSelect) => {
        setSelected(newSelect);
      },
      [setSelected]
    );
    // for checking section or question
    const templateType = (given) => given === id.split(" ")[0];

    return (
      <Box
        className={classNames(
          styles.Wrapper,
          clone && styles.clone,
          ghost && styles.ghost,
          indicator && styles.indicator,
          disableSelection && styles.disableSelection,
          disableInteraction && styles.disableInteraction,
          templateType("section")
            ? "section_template_wrap"
            : "question_template_wrap"
        )}
        ref={wrapperRef}
        sx={{
          position: "relative",
          "--spacing": `${indentationWidth * depth}px`,
        }}
        {...props}
      >
        {/* for add question and section */}
        {isFocused && !clone && onRemove && (
          <Box className={"question"} sx={{ left: "-76px !important" }}>
            <RoundButton variant="contained" size="small" onClick={addQuestion}>
              <AddCircleOutlineRounded />
            </RoundButton>
            <Box
              component="span"
              style={{ fontSize: "12px", fontWeight: "700" }}
            >
              Question
            </Box>
            <RoundButton2 variant="contained" size="small" onClick={addSection}>
              <AllInboxOutlined />
            </RoundButton2>
            <Box
              component="span"
              style={{ fontSize: "12px", fontWeight: "700" }}
            >
              Section
            </Box>
          </Box>
        )}
        {/* section or question */}
        <Stack
          direction={"row"}
          alignItems={"center"}
          gap={1.5}
          className={
            templateType("section")
              ? styles.TreeItem + " section_template"
              : styles.TreeItem + " question_template"
          }
          ref={ref}
          style={style}
          sx={{
            borderColor: "rgb(191, 198, 212)",
            // borderBottomLeftRadius: onCollapse ? "0.5rem" : 0,
            "&.section_template": {
              backgroundColor: "rgb(233, 238, 246)",
            },
          }}
          onFocus={() => onFocus(uId)}
        >
          {/* for drag */}
          {templateType("question") && (
            <DragIndicator
              className="dragIndicator"
              sx={{ color: "rgb(103, 93, 244)" }}
              {...handleProps}
            />
          )}
          {/* for collapse */}
          {onCollapse && (
            <IconButton
              onClick={onCollapse}
              sx={{
                width: 28,
                height: 28,

                backgroundColor: templateType("section")
                  ? "rgb(103, 93, 244)"
                  : "rgb(217, 117, 2)",
                "&:hover": {
                  backgroundColor: templateType("section")
                    ? "rgb(82 70 228)"
                    : "rgb(161, 72, 0)",
                },
              }}
            >
              {collapsed ? (
                <ChevronRight
                  style={{
                    color: "white",
                  }}
                />
              ) : (
                <ExpandMore
                  sx={{
                    fill: "white",
                  }}
                />
              )}
            </IconButton>
          )}

          <Stack direction={"row"} alignItems={"center"} width={"100%"}>
            {/* question input */}
            {!clone && (
              <TextField
                required
                size="small"
                ref={inputRef}
                multiline
                value={value}
                onFocus={() => onFocus(uId)}
                onChange={onChange}
                placeholder={
                  templateType("section")
                    ? "Enter Section Name"
                    : "Please Type Questiion"
                }
                sx={{ width: templateType("question") ? "100%" : "68%" }}
              />
            )}
            {clone && (
              <TextField
                type="text"
                className="questionInput"
                ref={inputRef}
                size="small"
              />
            )}
            {templateType("section") && (
              <FormControlLabel
                sx={{ ml: "1rem" }}
                control={
                  <Checkbox
                    checked={repeat_section === 1 ? true : false}
                    onChange={(e) =>
                      onChangeTarget("repeat_section", e.target.checked ? 1 : 0)
                    }
                  />
                }
                label="Repeat this section"
              />
            )}

            {templateType("question") && (
              <TemplateQuestionTypes
                selected={selected}
                setSelected={memoizedSelect}
                data={getQuestionData(data)}
                value={type}
                onChange={memoizedChangeType}
                isFocused={isFocused}
              />
            )}
          </Stack>
          {clone && childCount && childCount > 1 && (
            <Box component={"span"} className={styles.Count}>
              {childCount}
            </Box>
          )}
        </Stack>
        {templateType("question") && selected.type !== "" && (
          <Box width={"100%"} display={"flex"}>
            <Stack width={"100%"}>
              {/* <Box className="questionBase-border"></Box> */}
              <QuestionTypes
                id={id}
                typeData={data}
                onAddQuestion={addQuestion}
                onRemoveQuestion={onRemove}
                onChangeTarget={onChangeTarget}
                onChangeType={memoizedChangeType}
                selected={selected}
              />
            </Stack>
          </Box>
        )}
        {/* for delete section or question */}
        {isFocused && !clone && onRemove && (
          <Box className="questionDelete">
            <RoundButton variant="contained" size="small" onClick={onRemove}>
              <HighlightOff />
            </RoundButton>
            <span style={{ fontSize: "12px", fontWeight: "700" }}>Delete</span>
          </Box>
        )}
      </Box>
    );
  }
);
