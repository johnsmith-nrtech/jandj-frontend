import { Box, Button, TextField, Stack } from "@mui/material";
import { useEffect, useState } from "react";
import {
  CreateTemplate,
  LoadTemplateUpdated,
  UpdateTemplate,
} from "../../requests/services/template";
import BuilderTabs from "../../components/BuilderTabs";
import CommonSingleFileUpload from "../../components/CommonSingleFileUpload";
import BuilderPageAccordion from "../../components/BuilderPageAccordion";
import BuilderQuestionSections from "../../components/BuilderQuestionSections";
import { useNavigate, useParams } from "react-router-dom";
import { findLastCount, getFormData } from "../../helpers/common";
import { useDispatch } from "react-redux";
import { fetchQuestionTypes } from "../../Redux/features/question";
import Loader from "../../components/Loader";
import { apqpDefaultPageData } from "../../data/DefaultPageData";
import "../../css/dashboard.css";

const TemplateCreate = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { parameter } = useParams();

  const [loading, setLoading] = useState(false);
  const [thumbnail, setThumbnail] = useState(null);
  const [titleError, setTitleError] = useState(null);
  const [pagesData, setPagesData] = useState(
    parameter
      ? [
          {
            title: "Edit Title",
            key: "Edit title 1",
            sort_order: 1,
            description: "",
            children: [
              {
                id: "question 1",
                title: "Item 1.1",
                description: "",
                sort_order: 1,
                type: "",
                required: false,
                children: [],
              },
            ],
          },
        ]
      : apqpDefaultPageData
  );
  const [templateData, setTemplateData] = useState({
    title: "",
    manager: "",
    description: "",
    template_type: "apqp",
  });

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
  const [isLoading, setIsLoading] = useState(false);

  const excludeKey = (obj, keyToExclude) => {
    const { [keyToExclude]: excludedKey, ...rest } = obj;
    return rest;
  };

  useEffect(() => {
    if (parameter) {
      setLoading(true);
      LoadTemplateUpdated(parameter).then((response) => {
        if (response.data.data.thumbnail) {
          setThumbnail(response.data.data.thumbnail);
        }
        if (response.data.data.pages) {
          setTemplateData({ ...excludeKey(response.data.data, "pages") });
          setPagesData([...response.data.data.pages]);
        } else if (response.data.data) {
          setTemplateData({ ...response.data.data });
        }
        setLoading(false);
      });
    }
    dispatch(fetchQuestionTypes());
  }, []);

  const saveHandler = async () => {
    const data = templateData;
    data["pages"] = pagesData;
    setIsLoading(true);
    if (thumbnail) {
      data["thumbnail"] = thumbnail;
    }
    const formData = getFormData(data, new FormData());

    if (templateData.title?.trim() === "") {
      setTitleError(true);
    } else {
      // console.log(formData);
      if (parameter) {
        await UpdateTemplate(formData).then(() => navigate("/templates"));
      } else {
        await CreateTemplate(formData).then(() => navigate("/templates"));
      }
    }
    setIsLoading(false);
  };

  const handleChangeInput = (e) => {
    const { name, value } = e.target;
    setTemplateData((prev) => ({ ...prev, [name]: value }));
  };

  const addPageFun = (index) => {
    let newPage = {
      title: "",
      key: "other",
      sort_order: index + 1,
      description: "",
      pageShow: true,
      children: [
        {
          id: "section 1",
          title: "",
          sort_order: 1,
          description: "",
          sectionShow: false,
          children: [
            {
              id: "question 2",
              title: "",
              description: "",
              sort_order: 1,
              type: "",
              required: true,
              children: [],
            },
          ],
        },
      ],
    };

    setPagesData([...pagesData, newPage]);
  };

  const addQuestionOrSection = (pageIndex, type = "question") => {
    const pagesDataCopy = [...pagesData];
    const nextCount = findLastCount(pagesData[pageIndex].children) + 1;

    let newSection =
      type == "question"
        ? {
            id: "question " + nextCount,
            title: "",
            description: "",
            sort_order: pagesData[pageIndex].children.length + 1,
            type: "Boolean",
            required: false,
            children: [],
            have_logic: false,
            run_time: "",
          }
        : {
            id: "section " + nextCount,
            title: "",
            description: "",
            sort_order: pagesData[pageIndex].children.length + 1,
            have_logic: false,
            children: [
              {
                id: "question " + nextCount,
                title: "",
                description: "",
                type: "",
                sort_order: 0,
                required: false,
                children: [],
                have_logic: false,
                run_time: "",
              },
            ],
          };

    const targetPage = { ...pagesDataCopy[pageIndex] };
    targetPage.children.push(newSection);
    pagesDataCopy[pageIndex] = { ...targetPage };
    setPagesData([...pagesDataCopy]);
  };

  const CreateTemplateForm = () => (
    <>
      <Stack mt={13} sx={{ padding: "24px 64px" }}>
        {loading ? (
          <Loader />
        ) : (
          <>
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
                  error={titleError}
                  helperText={titleError ? "Title is required" : ""}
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
                  key={`page-${pIndex}`}
                  type={"APQP"}
                  title={p.title}
                  onChange={(e) => updatePage("title", e.target.value, pIndex)}
                >
                  <BuilderQuestionSections
                    key={`page-${pIndex}`}
                    p={p}
                    pIndex={pIndex}
                    updatePage={updatePage}
                    addSingleQuestion={() =>
                      addQuestionOrSection(pIndex, "question")
                    }
                    addSection={() => addQuestionOrSection(pIndex, "section")}
                    templateType={"apqp"}
                  />

                  <Box sx={{ width: "100%", marginBottom: "5px" }}>
                    <Button
                      onClick={addPageFun}
                      sx={{
                        backgroundColor: "#675DF4",
                        padding: "8px 16px",
                        color: "#FFFFFF",
                        textTransform: "unset",
                        borderRadius: "8px",
                        "&:hover": {
                          backgroundColor: "#7470F5",
                        },
                      }}
                    >
                      Add Page
                    </Button>
                  </Box>
                </BuilderPageAccordion>
              ))}
            </Box>
          </>
        )}
      </Stack>
    </>
  );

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
