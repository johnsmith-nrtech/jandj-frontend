import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Box,
  TextField,
  InputLabel,
  Button,
  MenuItem,
  Select,
  Stack,
} from "@mui/material";
import { LoadingButton } from "@mui/lab";
import { styled } from "@mui/material/styles";
import AttachDocuments from "../../components/AttachDocuments";
import Loader from "../../components/Loader";
import { useDispatch, useSelector } from "react-redux";
import { assetCreate, assetStore } from "../../Redux/features/AssetsSlice";
import { unwrapResult } from "@reduxjs/toolkit";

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

const AddAssets = () => {
  const navigate = useNavigate();
  const { sitesData } = useSelector((state) => state.assets);
  const dispatch = useDispatch();
  const [formField, setFormField] = useState({
    image: "",
    name: "",
    type: "",
    site_id: "",
    documents: "",
  });
  // const [sitesData, setSites] = useState();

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

    const objectUrl = URL.createObjectURL(formField.image);
    setPreview(objectUrl);

    return () => URL.revokeObjectURL(objectUrl);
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

    try {
      // dispatch(assetStore(formField))

      const actionResult = await dispatch(assetStore(formField));

      const response = unwrapResult(actionResult);
      if (response) {
        console.log("Assets added successfully!");
        navigate("/assets");
      } else {
        console.error("Failed to assets");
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
        dispatch(assetCreate());
        // const userData = await AssetCreate();
        // setSites(userData.data.data.sites);
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setIsDataFetch(false);
      }
    };

    fetchData();
  }, []);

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
            <h1>Add Assets </h1>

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
            {inputError.typeError ? (
              <span className="MuiFormHelperText-root Mui-error MuiFormHelperText-sizeMedium MuiFormHelperText-contained Mui-required css-1wc848c-MuiFormHelperText-root">
                Type is required
              </span>
            ) : (
              ""
            )}
          </Box>
          <Box sx={{ mb: 3 }}>
            <InputLabel sx={{ mb: 2 }} htmlFor={`outlined-required-site_id`}>
              Sites
            </InputLabel>

            <Select
              value={formField.site_id}
              id={"outlined-required-site_id"}
              onChange={(e) => handleInputChange("site_id", e.target.value)}
              fullWidth
              displayEmpty
            >
              <MenuItem value="">
                <em>Select Site</em>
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

export default AddAssets;
