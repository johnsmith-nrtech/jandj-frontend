import { useEffect, useState } from "react";
import {
  Box,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Typography,
  Button,
  Autocomplete,
  InputLabel,
  TextField,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import DeleteIcon from "@mui/icons-material/Delete";

import { useDispatch, useSelector } from "react-redux";
import { memberUsers } from "../Redux/features/TemplateSlice";
import PropTypes from "prop-types";

const SectionForAddMenber = ({ members }) => {
  const [accordionSections, setAccordionSections] = useState([]);
  const { memberUsersData } = useSelector((state) => state.template);

  const handleAccordionChange = (index) => {
    setAccordionSections((prevSections) =>
      prevSections.map((expanded, i) => (i === index ? !expanded : expanded))
    );
  };

  const handleRemoveAccordion = (index) => {
    setAccordionSections((prevSections) =>
      prevSections.filter((section, i) => i !== index)
    );
  };

  const handleAddAccordion = () => {
    setAccordionSections((prevSections) => [...prevSections, true]);
  };

  const dispatch = useDispatch();

  const [membersData, setMembersData] = useState([]);

  const resumeRepeatQuestion = (mData) => {
    const newMembersData = [];

    for (let i = 0; i < mData.length; i++) {
      const member = members[i];
      if (member) {
        newMembersData.push(member.id);
        setAccordionSections((prevSections) => [...prevSections, true]);
      }
    }
    setMembersData((prev) => [...prev, ...newMembersData]);
  };

  useEffect(() => {
    if (members) {
      resumeRepeatQuestion(members);
    }
    dispatch(memberUsers());
  }, [members]);

  const userOptions = (memberUsersData || [])
    .filter((user) => user.id)
    .map((user) => ({
      id: user.id,
      fullName: `${user.first_name || ""} ${user.last_name || ""}`.trim(),
    }));

  const handleAutocompleteChange = (index) => (event, newValue) => {
    const updatedMembers = [...membersData];
    updatedMembers[index] = newValue ? newValue.id : null;
    setMembersData(updatedMembers);
    localStorage.setItem("memberUser", JSON.stringify(updatedMembers));
  };

  const filteredUserOptions = (index) => {
    const selectedMemberIds = membersData?.filter(Boolean);
    return userOptions.filter(
      (user) =>
        !selectedMemberIds.includes(user.id) || membersData[index] === user.id
    );
  };

  return (
    <>
      {accordionSections.map((isExpanded, index) => (
        <Accordion
          key={index}
          expanded={isExpanded}
          onChange={() => handleAccordionChange(index)}
          id={index}
          sx={{
            mb: 1,
            bgcolor: "white",
            borderRadius: 2,
            border: 1,
            borderColor: "rgb(191, 198, 212)",
            boxShadow: "none",
            "&:before": {
              content: "unset",
            },
          }}
        >
          <AccordionSummary
            expandIcon={<ExpandMoreIcon />}
            aria-controls="panel1a-content"
            id="panel1a-header"
            sx={{
              flexDirection: "row-reverse",
              "& .MuiAccordionSummary-content": {
                alignItems: "center",
                justifyContent: "space-between",
              },
            }}
          >
            <Typography>Member Section ({index + 1})</Typography>
            <Button
              variant="contained"
              color="error"
              sx={{
                minWidth: "32px",
                color: "#fff",
                mr: "0.51rem",
              }}
              onClick={() => handleRemoveAccordion(index)}
            >
              <DeleteIcon />
            </Button>
          </AccordionSummary>
          <AccordionDetails>
            <Typography variant="h5">Add Members</Typography>
            <Autocomplete
              sx={{ my: 2 }}
              id={`template-autocomplete-${index}`}
              options={filteredUserOptions(index)}
              getOptionLabel={(option) => option.fullName || ""}
              onChange={handleAutocompleteChange(index)}
              value={
                userOptions?.find(
                  (member) => member.id === membersData[index]
                ) || null
              }
              renderInput={(params) => (
                <>
                  <InputLabel htmlFor={`template-autocomplete-${index}`}>
                    Users
                  </InputLabel>
                  <TextField
                    sx={{
                      backgroundColor: "white",
                      marginTop: "5px",
                      height: "55px",
                    }}
                    {...params}
                    placeholder="Select Member..."
                  />
                </>
              )}
            />
          </AccordionDetails>
        </Accordion>
      ))}
      <Box
        my={2}
        p={2}
        rounded={2}
        borderRadius={2}
        bgcolor={"rgb(233, 238, 246)"}
        border={1}
        borderColor={"rgb(191, 198, 212)"}
      >
        <Button
          sx={{
            bgcolor: "#7470F5",
            borderRadius: "100%",
            minWidth: "32px",
            height: "32px",
            color: "#fff",
            mr: "0.51rem",
            "&:hover": {
              bgcolor: "#7470F5",
            },
          }}
          onClick={handleAddAccordion}
        >
          +
        </Button>
        Add Member
      </Box>
    </>
  );
};

SectionForAddMenber.propTypes = {
  members: PropTypes.array,
};

export default SectionForAddMenber;
