import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import {
  FetchFMEATemplate,
  FetchResumeFMEATemplate,
} from "../../requests/services/template";
import { SaveTemplate } from "../../requests/services/template";

// Define the initial state
const initialState = {
  startInspectionData: null,
  startInspectionDataLoading: false,
  saveNextFMEAInspectionData: null,
  saveNextFMEAInspectionDataLoading: false,
  error: null,
};

// get template request
export const startFMEAInspectionRequest = createAsyncThunk(
  "fmea/startFMEAInspectionRequest",
  async (payload, thunkAPI) => {
    try {
      const response = await FetchFMEATemplate(payload);
      return response.data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

export const resumeFMEAInspectionRequest = createAsyncThunk(
  "template/resumeFMEAInspectionRequest",
  async ({ type, parameter, inspectionId }, thunkAPI) => {
    try {
      const response = await FetchResumeFMEATemplate(
        type,
        parameter,
        inspectionId
      );
      return response.data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

export const forReAddFMEAInspectionRequest = createAsyncThunk(
  "fmea/forReAddFMEAInspectionRequest",
  async (payload, thunkAPI) => {
    try {
      const response = await FetchFMEATemplate(payload);
      return response.data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

export const forReAddResumeFMEAInspectionRequest = createAsyncThunk(
  "template/forReAddResumeFMEAInspectionRequest",
  async ({ parameter, inspectionId }, thunkAPI) => {
    try {
      const response = await FetchResumeFMEATemplate(parameter, inspectionId);
      return response.data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

export const saveNextFMEAInspection = createAsyncThunk(
  "template/saveNextFMEAInspection",
  async (payload, thunkAPI) => {
    try {
      const response = await SaveTemplate(payload);
      return response.data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

const fmeaSlice = createSlice({
  name: "fmea",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(startFMEAInspectionRequest.pending, (state) => {
        state.startInspectionDataLoading = true;
        state.error = null;
      })

      .addCase(startFMEAInspectionRequest.fulfilled, (state, action) => {
        state.startInspectionDataLoading = false;
        state.startInspectionData = action.payload;
      })

      .addCase(startFMEAInspectionRequest.rejected, (state, action) => {
        state.startInspectionDataLoading = false;
        state.error = action.payload;
      });

    builder
      .addCase(resumeFMEAInspectionRequest.pending, (state) => {
        state.startInspectionDataLoading = true;
        state.error = null;
      })

      .addCase(resumeFMEAInspectionRequest.fulfilled, (state, action) => {
        state.startInspectionDataLoading = false;
        state.startInspectionData = action.payload;
      })

      .addCase(resumeFMEAInspectionRequest.rejected, (state, action) => {
        state.startInspectionDataLoading = false;
        state.error = action.payload;
      });

    builder.addCase(
      forReAddFMEAInspectionRequest.fulfilled,
      (state, action) => {
        state.startInspectionData = action.payload;
      }
    );
    builder.addCase(
      forReAddResumeFMEAInspectionRequest.fulfilled,
      (state, action) => {
        state.startInspectionData = action.payload;
      }
    );

    builder
      .addCase(saveNextFMEAInspection.pending, (state) => {
        state.saveNextFMEAInspectionDataLoading = true;
        state.error = null;
      })

      .addCase(saveNextFMEAInspection.fulfilled, (state, action) => {
        state.saveNextFMEAInspectionDataLoading = false;
        state.saveNextFMEAInspectionData = action.payload;
      })

      .addCase(saveNextFMEAInspection.rejected, (state, action) => {
        state.saveNextFMEAInspectionDataLoading = false;
        state.error = action.payload;
      });
  },
});

export default fmeaSlice.reducer;
