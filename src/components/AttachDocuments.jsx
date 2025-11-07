/* eslint-disable react/prop-types */
import { Box, Button } from "@mui/material";
import DocumentView from "./DocumentView";
import { styled } from "@mui/material/styles";
import BaseUrl from "../requests/api";

// style
const VisuallyHiddenInput = styled("input")({
  clip: "rect(0 0 0 0)",
  clipPath: "inset(50%)",
  height: 1,
  overflow: "hidden",
  position: "absolute",
  bottom: 0,
  left: 0,
  whiteSpace: "nowrap",
});

const AttachDocuments = ({ formField, setFormField }) => {
  // on Handle change
  const onSelectFile = (e) => {
    const fieldName = e.target.name;
    const fieldValue = e.target.files[0];

    setFormField((prevFields) => ({
      ...prevFields,
      [fieldName]: [...(prevFields[fieldName] || []), fieldValue],
    }));
  };

  const handleDocumentView = async (file) => {
    if (typeof file === "string") {
      window.open(`${BaseUrl}/${file}`);
    } else {
      const blob = new Blob([file], { type: file.type });
      const url = URL.createObjectURL(blob);

      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", `FileName.pdf`);

      document.body.appendChild(link);

      link.click();

      document.body.removeChild(link);

      URL.revokeObjectURL(url);
    }
  };

  const handleDocumentDelete = (document) => {
    setFormField((prevFields) => ({
      ...prevFields,
      documents: prevFields.documents.filter((doc) => doc !== document),
      oldDocuments: prevFields.oldDocuments.filter((doc) => doc !== document),
    }));
  };

  return (
    <>
      {Array.isArray(formField.documents) &&
        formField.documents.map((document, index) => (
          <DocumentView
            key={index}
            file={document}
            isEdited={true}
            onDocumentView={handleDocumentView}
            onDocumentDelete={handleDocumentDelete}
          />
        ))}

      <Box sx={{ mb: 3 }}>
        <Button component="label" variant="contained">
          Attached documents
          <VisuallyHiddenInput
            type="file"
            name={"documents"}
            onChange={onSelectFile}
          />
        </Button>
      </Box>
    </>
  );
};

export default AttachDocuments;
