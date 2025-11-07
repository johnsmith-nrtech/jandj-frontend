import { Stack, Button } from "@mui/material";
import { useEffect, useState } from "react";
import PropTypes from "prop-types";
import { CustomSort } from "./CustomSort";

const BuilderQuestionSections = ({
  p,
  pIndex,
  templateType,
  updatePage,
  addSingleQuestion,
  addSection,
}) => {
  const [childs, setChilds] = useState([]);

  useEffect(() => {
    if (childs.length > 0) {
      updatePage("children", childs, pIndex);
    }
  }, [childs]);

  useEffect(() => {
    setChilds([...p.children]);
  }, [p, templateType]);

  return (
    <>
      <CustomSort
        collapsible
        indicator
        removable
        items={childs}
        setItems={setChilds}
        templateType={templateType}
      />
      {templateType !== "5whys" && (
        <Stack direction={"row"} my={2}>
          <Button
            variant="outlined"
            sx={{ marginLeft: "5px" }}
            onClick={addSingleQuestion}
          >
            Add Question
          </Button>

          <Button
            variant="outlined"
            sx={{ marginLeft: "5px" }}
            onClick={addSection}
          >
            Add Section
          </Button>
        </Stack>
      )}
    </>
  );
};

BuilderQuestionSections.propTypes = {
  p: PropTypes.shape({
    children: PropTypes.array.isRequired,
  }).isRequired,
  pIndex: PropTypes.number.isRequired,
  templateType: PropTypes.string.isRequired,
  updatePage: PropTypes.func,
  addSingleQuestion: PropTypes.func,
  addSection: PropTypes.func,
};

export default BuilderQuestionSections;
