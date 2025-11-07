/* eslint-disable no-unused-vars */
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  Box,
  TextField,
  InputLabel,
  Button,
  MenuItem,
  Select,
  Stack,
} from "@mui/material";
import { AssetEdit, AssetUpdate } from "../../requests/services/assets";
import { styled } from "@mui/material/styles";
import { LoadingButton } from "@mui/lab";
import DocumentView from "../../components/DocumentView";
import Loader from "../../components/Loader";
import AttachDocuments from "../../components/AttachDocuments";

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

const EditAssets = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [sitesData, setSites] = useState();
  const [formField, setFormField] = useState({
    image: "",
    name: "",
    type: "",
    site_id: "",
    documents: [],
    oldDocuments: [],
  });

  const [inputError, setInputError] = useState({
    nameError: false,
    typeError: false,
    sitesError: false,
  });

  const [isDataFetching, setIsDataFetch] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [preview, setPreview] = useState();

  useEffect(() => {
    if (!formField.image) {
      setPreview(undefined);
      return;
    }

    if (typeof formField.image === "string") {
      setPreview(`https://jandjbackend.erpnetroots.com/${formField.image}`);
    } else {
      const objectUrl = URL.createObjectURL(formField.image);
      setPreview(objectUrl);

      return () => URL.revokeObjectURL(objectUrl);
    }
  }, [formField]);

  //handle input change
  const handleInputChange = (field, value) => {
    setFormField((prevUser) => ({
      ...prevUser,
      [field]: value,
    }));
  };

  const handleSubmit = async () => {
    setIsLoading(true);

    const isNameEmpty = formField.name.trim() === "";
    const isTypeEmpty = formField.type.trim() === "";

    setInputError({
      nameError: isNameEmpty,
      typeError: isTypeEmpty,
    });

    if (isNameEmpty || isTypeEmpty) {
      setIsLoading(false);
      return;
    }

    let editData = formField;

    if (typeof formField.image === "string") {
      const { image, ...rest } = editData;
      editData = rest;
    }

    const filteredDocuments = editData?.documents?.filter(
      (document) => typeof document !== "string"
    );

    if (filteredDocuments?.length > 0) {
      editData = {
        ...editData,
        documents: filteredDocuments,
      };
    } else {
      const { documents, ...rest } = editData;
      editData = rest;
    }

    console.log(editData);

    try {
      const response = await AssetUpdate(editData, id);

      if (response) {
        console.log("Assets updated successfully!");
        navigate("/assets");
      } else {
        console.error("Failed to update assets");
      }
    } catch (error) {
      console.error("Error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      setIsDataFetch(true);
      try {
        const userData = await AssetEdit(id);
        setSites(userData.data.data.sites);
        setFormField({
          image: userData.data.data.asset.image,
          name: userData.data.data.asset.name,
          type: userData.data.data.asset.type,
          site_id: userData.data.data.asset.site_id,
          documents: JSON.parse(userData.data.data.asset.documents),
          oldDocuments: JSON.parse(userData.data.data.asset.documents),
        });
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setIsDataFetch(false);
      }
    };

    fetchData();
  }, [id]);

  return (
    <Stack sx={{ height: "100vh" }}>
      {isDataFetching ? (
        <Loader />
      ) : (
        <Box
          component="form"
          sx={{
            "& .MuiTextField-root": { width: "100%" },
            px: 4,
            py: 8,
          }}
          className="container"
        >
          <Stack
            sx={{ mb: 3 }}
            direction={"row"}
            justifyContent={"space-between"}
          >
            <h1>Update Assets {id} </h1>

            <Button
              sx={{ textTransform: "none" }}
              variant="outlined"
              color="primary"
              onClick={() => navigate("/assets")}
            >
              Cancel
            </Button>
          </Stack>

          <Box sx={{ mb: 3 }}>
            {formField.image && <img src={preview} />}

            <Button component="label" variant="contained" sx={{ mt: 3 }}>
              Upload file
              <VisuallyHiddenInput
                type="file"
                name={"image"}
                onChange={(e) => handleInputChange("image", e.target.files[0])}
                // multiple={true}
                // inputProps={{
                //   multiple: true,
                // }}
              />
            </Button>
          </Box>

          <Box sx={{ mb: 3 }}>
            <InputLabel sx={{ mb: 2 }} htmlFor={`outlined-required-name`}>
              Name
            </InputLabel>
            <TextField
              id="outlined-required-name"
              onChange={(e) => handleInputChange("name", e.target.value)}
              required
              variant="outlined"
              placeholder="name"
              type="text"
              value={formField.name}
              error={inputError.nameError}
              helperText={inputError.nameError ? "Name is required" : ""}
            />
          </Box>
          <Box sx={{ mb: 3 }}>
            <InputLabel sx={{ mb: 2 }} htmlFor={`outlined-required-type`}>
              Type
            </InputLabel>
            <Select
              value={formField.type}
              id={"outlined-required-type"}
              onChange={(e) => handleInputChange("type", e.target.value)}
              placeholder="Select Type"
              error={inputError.typeError}
              fullWidth
              displayEmpty
            >
              <MenuItem value="">
                <em>Select Type</em>
              </MenuItem>
              <MenuItem value={"property"}>Property</MenuItem>
              <MenuItem value={"plant"}>Plant</MenuItem>
              <MenuItem value={"equipment"}>Equipment</MenuItem>
              <MenuItem value={"machinery"}>Machinery</MenuItem>
              <MenuItem value={"vehicle"}>Vehicle</MenuItem>
              <MenuItem value={"furniture"}>Furniture</MenuItem>
            </Select>
            {inputError.typeError ? <span>Type is required</span> : ""}
          </Box>
          <Box sx={{ mb: 3 }}>
            <InputLabel sx={{ mb: 2 }} htmlFor={`outlined-required-site`}>
              Sites
            </InputLabel>

            <Select
              value={formField.site_id}
              displayEmpty
              id={"outlined-required-site"}
              onChange={(e) => handleInputChange("site_id", e.target.value)}
              fullWidth
            >
              <MenuItem value="">
                <em>Select Sites</em>
              </MenuItem>
              {sitesData?.map((siteItem, index) => (
                <MenuItem value={siteItem.id} key={index}>
                  {siteItem.name}
                </MenuItem>
              ))}
            </Select>
          </Box>

          <AttachDocuments formField={formField} setFormField={setFormField} />

          <LoadingButton
            loading={isLoading}
            variant="contained"
            color="primary"
            onClick={handleSubmit}
          >
            Save
          </LoadingButton>
        </Box>
      )}
    </Stack>
  );
};

export default EditAssets;
