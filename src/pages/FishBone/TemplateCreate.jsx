import { Box, TextField, Stack } from "@mui/material";
import { Fragment, useState } from "react";
import { CreateTemplate } from "../../requests/services/template";
import CommonSingleFileUpload from "../../components/CommonSingleFileUpload";
import BuilderPageAccordion from "../../components/BuilderPageAccordion";
import { useNavigate } from "react-router-dom";
import { getFormData } from "../../helpers/common";
import BuilderTabs from "../../components/BuilderTabs";
import { TreeItemFishBone } from "../../components/TreeItem/TreeItemFishBone";
import { setItemTitle } from "../../components/Utilites";
import { fishboneDefaultPageData } from "../../data/DefaultPageData";
import "../../css/dashboard.css";

const TemplateCreate = () => {
  const navigate = useNavigate();

  const [thumbnail, setThumbnail] = useState(null);
  const [templateTitleError, setTemplateTitleError] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [templateData, setTemplateData] = useState({
    title: "",
    manager: "",
    description: "",
    template_type: "fish-bone",
  });

  const [pagesData, setPagesData] = useState(fishboneDefaultPageData);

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

  const removeEmptyTitleSections = (pages) => {
    return pages.map((page) => {
      const filteredChildren = page.children.filter(
        (child) => child.title.trim() !== ""
      );

      return {
        ...page,
        children: filteredChildren,
      };
    });
  };

  const saveHandler = async () => {
    const data = templateData;
    const filteredPagesData = removeEmptyTitleSections(pagesData);

    data["pages"] = filteredPagesData;
    setIsLoading(true);

    if (thumbnail) {
      data["thumbnail"] = thumbnail;
    }
    const formData = getFormData(data, new FormData());

    if (templateData.title?.trim() === "") {
      setTemplateTitleError(true);
    } else {
      await CreateTemplate(formData).then(() => navigate("/fish-bone"));
    }
    setIsLoading(false);
  };

  const renderTreeItems = (children) => {
    return children.map((child, index) => (
      <Fragment key={index}>
        <TreeItemFishBone
          id={child.id}
          props={child}
          value={child.title}
          type={"fishbone"}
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
              error={templateTitleError}
              helperText={templateTitleError ? "Title is required" : ""}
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
              type={"fishbone"}
              key={`page-${pIndex}`}
              // title={p.title}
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
