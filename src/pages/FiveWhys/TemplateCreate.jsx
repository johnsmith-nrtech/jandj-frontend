import { Box, TextField, Stack } from "@mui/material";
import { Fragment, useState } from "react";
import "../../css/dashboard.css";

import { CreateTemplate } from "../../requests/services/template";
import CommonSingleFileUpload from "../../components/CommonSingleFileUpload";
import BuilderPageAccordion from "../../components/BuilderPageAccordion";
import { useNavigate } from "react-router-dom";
import { getFormData } from "../../helpers/common";
import BuilderTabs from "../../components/BuilderTabs";
import { TreeItem5Whys } from "../../components/TreeItem/TreeItem5Whys";
import { setItemTitle } from "../../components/Utilites";
import { fiveWhyDefaultPageData } from "../../data/DefaultPageData";

const TemplateCreate = () => {
  const navigate = useNavigate();

  const [thumbnail, setThumbnail] = useState(null);
  const [titleerror, setTitleerror] = useState(null);
  const [problemStatemantError, setProblemStatemantError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [templateData, setTemplateData] = useState({
    title: "",
    manager: "",
    description: "",
    template_type: "5whys",
  });
  // console.log("templateData", templateData);

  const [pagesData, setPagesData] = useState(fiveWhyDefaultPageData);
  // console.log("pagesData",pagesData[0].children[0].children[0]);
  const handleChangeInput = (e) => {
    const { name, value } = e.target;
    setTemplateData((prev) => ({ ...prev, [name]: value }));
  };

  const updatePage = (type, data, index) => {
    setPagesData((pages) => {
      const updatedPages = [...pages];
      if (type === "children") {
        updatedPages[index].children = data;
      } else if (type === "title") {
        updatedPages[index].title = data;
      }
      return updatedPages;
    });
  };

  const saveHandler = async () => {
    const data = templateData;
    data["pages"] = pagesData;
    setIsLoading(true);
    if (thumbnail) {
      data["thumbnail"] = thumbnail;
    }

    const formData = getFormData(data, new FormData());
    if (templateData.title?.trim() === "") {
      setTitleerror(true);
    } else if (pagesData[0].children[0].children[0].title?.trim() === "") {
      setProblemStatemantError(true);
    } else {
      await CreateTemplate(formData).then(
        () => navigate("/templates-5whys"),
        setPagesData([])
      );
    }
    setIsLoading(false);
  };

  const renderTreeItems = (children) => {
    return children.map((child, index) => (
      <Fragment key={index}>
        <TreeItem5Whys
          sx={{ display: child.id === "question 2" ? "none" : "block" }}
          id={child.id}
          props={child}
          problemStatemantError={problemStatemantError}
          helperText={
            problemStatemantError ? "Problem statement is required" : ""
          }
          value={child.title}
          style={{ color: index !== 0 ? "red" : "black" }}
          onChange={(event) => handleOnChange(child.id, event.target.value)}
        />

        {child.children && child.children.length > 0 && (
          <Box ml={2}>{renderTreeItems(child.children)}</Box>
        )}
      </Fragment>
    ));
  };

  const CreateTemplateForm = () => (
    <>
      <Stack mt={13} sx={{ padding: "24px 64px" }}>
        <Box
          sx={{
            width: "100%",
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
          }}
        >
          <Box sx={{ marginRight: "10px" }}>
            <CommonSingleFileUpload
              setImageFile={setThumbnail}
              imageFile={thumbnail}
            />
          </Box>
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
            }}
            width={"60%"}
          >
            <TextField
              required
              name="title"
              size="small"
              value={templateData.title}
              onChange={handleChangeInput}
              placeholder="Your template title"
              fullWidth
              className="mb-1"
              sx={{
                "& fieldset": { border: "none" },
              }}
              inputProps={{ style: { fontSize: "1.8rem" } }}
              error={titleerror}
              helperText={titleerror ? "Title is required" : ""}
            />
            <TextField
              required
              multiline
              name="description"
              size="small"
              value={templateData.description}
              onChange={handleChangeInput}
              placeholder="Add a description"
              fullWidth
              sx={{
                "& fieldset": { border: "none" },
              }}
            />
          </Box>
        </Box>
        <Box
          sx={{
            width: "100%",
            padding: "24px 0 !important",
            display: "flex",
            flexDirection: "column",
          }}
        >
          {pagesData?.map((p, pIndex) => (
            <BuilderPageAccordion
              type={"5Whys"}
              key={`page-${pIndex}`}
              title={p.title}
              onChange={(e) => updatePage("title", e.target.value, pIndex)}
            >
              {renderTreeItems(p.children)}
            </BuilderPageAccordion>
          ))}
        </Box>
      </Stack>
    </>
  );

  function handleOnChange(id, value) {
    setPagesData((items) => setItemTitle(items, id, value));
  }

  return (
    <BuilderTabs
      tabs={[
        { label: "1. Build", child: CreateTemplateForm() },
        { label: "2. Report", child: CreateTemplateForm() },
      ]}
      onSave={saveHandler}
      isLoading={isLoading}
    />
  );
};

export default TemplateCreate;
