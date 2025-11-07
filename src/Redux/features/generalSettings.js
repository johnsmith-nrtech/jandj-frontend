import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import {
  GeneralSettingsIndex,
  GeneralSettingsStore,
  DisclaimerImage,
} from "../../requests/services/generalSettings";

const initialState = {
  settings: [],
  disclaimerImage: null,
  status: "idle",
  error: null,
};

export const fetchAllSettings = createAsyncThunk(
  "settings/fetchAllSettings",
  async () => {
    const response = await GeneralSettingsIndex();
    return response.data.data;
  }
);

export const updateSetting = createAsyncThunk(
  "settings/updateSetting",
  async (data) => {
    const response = await GeneralSettingsStore(data);
    return response.data;
  }
);

export const fetchDisclaimerImage = createAsyncThunk(
  "settings/fetchDisclaimerImage",
  async () => {
    const response = await DisclaimerImage();
    return response.data.data;
  }
);

const settingsSlice = createSlice({
  name: "generalSettings",
  initialState,
  reducers: {},
  extraReducers(builder) {
    builder
      .addCase(fetchAllSettings.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchAllSettings.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.settings = action.payload;
      })
      .addCase(fetchAllSettings.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      })
      .addCase(updateSetting.pending, (state) => {
        state.status = "loading";
      })
      .addCase(updateSetting.fulfilled, (state, action) => {
        state.status = "succeeded";
        // Update the setting value in the state
        const updatedIndex = state.settings.findIndex(
          (setting) => setting.id === action.payload.id
        );
        if (updatedIndex !== -1) {
          state.settings[updatedIndex].value = action.payload.value;
        }
      })
      .addCase(updateSetting.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      })
      .addCase(fetchDisclaimerImage.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchDisclaimerImage.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.disclaimerImage = action.payload;
      })
      .addCase(fetchDisclaimerImage.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      });
  },
});

export default settingsSlice.reducer;
