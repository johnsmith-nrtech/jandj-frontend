/* eslint-disable no-unused-vars */
/* eslint-disable react/prop-types */
import { useRef, useState } from "react";
import { Box, TextField, Typography } from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import MuiAccordion from "@mui/material/Accordion";
import MuiAccordionSummary from "@mui/material/AccordionSummary";
import MuiAccordionDetails from "@mui/material/AccordionDetails";

const BuilderPageAccordion = ({
  type,
  children,
  title,
  onChange = () => {},
}) => {
  const [expanded, setExpanded] = useState(true);
  const textFieldRef = useRef(null);

  const handleFocus = () => {
    // Scroll to the focused TextField
    if (textFieldRef.current) {
      textFieldRef.current.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    }
  };

  const handleExpend = () => {
    if (type === "fishbone") {
      undefined;
    }
    if (type === "APQP") {
      setExpanded((prev) => !prev);
    }
    if (type === "5Whys") {
      setExpanded((prev) => prev);
    }
    if (type === "fmea") {
      setExpanded((prev) => !prev);
    }
  };

  return (
    <MuiAccordion
      elevation={0}
      square
      expanded={expanded}
      onChange={handleExpend}
      sx={{
        background: "transparent",
        border: "0",
        boxShadow: "none",
      }}
    >
      {type === "APQP" ? (
        <>
          <MuiAccordionSummary
            sx={{
              "& .MuiAccordionSummary-expandIconWrapper": {
                minHeight: "0 !important",
              },
              padding: "0 !important",
              backgroundColor: "transparent !important",
              flexDirection: "row-reverse",
            }}
            expandIcon={<ExpandMoreIcon />}
            aria-controls="panel1a-content"
            id="panel1a-header"
          >
            <TextField
              ref={textFieldRef}
              value={title}
              onChange={onChange}
              onFocus={handleFocus}
              placeholder={
                type === "fishbone"
                  ? "Please Enter Problem Statement"
                  : "Please Enter Page Title"
              }
              className="pageInput"
              fullWidth
              sx={{
                "& .MuiInputBase-input": {
                  fontSize: "20px !important",
                },
                "& fieldset": { border: "none" },
              }}
            />
          </MuiAccordionSummary>
          <Typography variant="subtitle1" px={4} pb={2}>
            The Title Page is the first page of your inspection report.
          </Typography>
        </>
      ) : (
        <MuiAccordionSummary
          sx={{
            "& .MuiAccordionSummary-expandIconWrapper": {
              minHeight: "0 !important",
            },
            padding: "0 !important",
            backgroundColor: "transparent !important",
            flexDirection: "row-reverse",
          }}
          aria-controls="panel1a-content"
          id="panel1a-header"
        ></MuiAccordionSummary>
      )}
      <MuiAccordionDetails
        sx={{
          padding: 0,
        }}
      >
        <Box
          sx={{
            display: "flex",
            flexDirection: "row",
            background: "#f8f9fc",
            color: "#3f495a",
            border: "1px solid #bfc6d4",
            borderBottom: "0",
            borderRadius: "0.5rem 0.5rem 0px 0px",
            padding: "0px 0.875rem",
            height: "2.2rem",
            lineHeight: "2.2rem",
          }}
        >
          <Box sx={{ width: "70%" }}>
            {type === "fishbone"
              ? "Cause Category"
              : type === "5Whys"
              ? ""
              : "Question"}
          </Box>
          <Box
            sx={{
              width: "30%",
              borderLeft: "1px solid #bfc6d4",
              paddingLeft: "10px",
            }}
          >
            {type === "5Whys" || type === "fishbone" ? "" : "Type of Response"}
          </Box>
        </Box>
        {children}
      </MuiAccordionDetails>
    </MuiAccordion>
  );
};

export default BuilderPageAccordion;
