/* eslint-disable react/display-name */
/* eslint-disable react/prop-types */
import { forwardRef, useRef } from "react";
import classNames from "classnames";

import styles from "./TreeItem.module.css";
import { ChevronRight, ExpandMore } from "@mui/icons-material";
import { TextField, Box, Stack, IconButton } from "@mui/material";

export const TreeItem5Whys = forwardRef(
  (
    {
      clone,
      depth,
      disableSelection,
      disableInteraction,
      ghost,
      indentationWidth,
      indicator,
      collapsed,
      onCollapse,
      onChange,
      style,
      value,
      id,
      wrapperRef,
      problemStatemantError,
      type,
      helperText,
      ...props
    },
    ref
  ) => {
    const inputRef = useRef();

    const templateType = (given) => given === id?.split(" ")[0];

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
          // onFocus={() => onFocus(uId)}
        >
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
                onChange={onChange}
                error={id === "question 1" && problemStatemantError}
                helperText={id === "question 1" && helperText}
                placeholder={
                  type === "fishbone"
                    ? "Please Enter Major Cause Category"
                    : "..."
                }
                className="fiveWhyDisabled"
                disabled={id === "section 1" || id === "question 2"}
                sx={{ width: "100%" }}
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
          </Stack>
        </Stack>
      </Box>
    );
  }
);
