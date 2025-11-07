import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import {
  FetchFMEAConfig,
  FMEATypeConfigStore,
  FMEATypeUpdate,
  FMEATypeDelete,
} from "../../requests/services/template";

const initialState = {
  fmeaConfigDataList: null,
  fmeaConfigDataListLoading: false,
  fmeaConfigStoreLoading: false,
  fmeaConfigDeleteLoading: false,
  error: null,
};

export const FetchFMEAConfigList = createAsyncThunk(
  "fmeaConfig/FMEAConfigList",
  async (thunkAPI) => {
    try {
      const response = await FetchFMEAConfig();
      return response.data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

export const StoreFMEATypeConfig = createAsyncThunk(
  "fmeaConfig/StoreFMEATypeConfig",
  async (data, thunkAPI) => {
    try {
      const response = await FMEATypeConfigStore(data);
      return response.data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

export const UpdateFMEATypeConfig = createAsyncThunk(
  "fmeaConfig/UpdateFMEATypeConfig",
  async (payload, thunkAPI) => {
    const { id, data } = payload;

    try {
      const response = await FMEATypeUpdate(id, data);
      return response.data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

export const DeleteFMEATypeConfig = createAsyncThunk(
  "fmeaConfig/DeleteFMEATypeConfig",
  async (id, thunkAPI) => {
    try {
      const response = await FMEATypeDelete(id);
      return response.data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

const fmeaConfigSlice = createSlice({
  name: "fmeaConfig",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(FetchFMEAConfigList.pending, (state) => {
        state.fmeaConfigDataListLoading = true;
      })
      .addCase(FetchFMEAConfigList.fulfilled, (state, action) => {
        state.fmeaConfigDataListLoading = false;
        state.fmeaConfigDataList = action.payload;
      })
      .addCase(FetchFMEAConfigList.rejected, (state, action) => {
        state.fmeaConfigDataListLoading = false;
        state.error = action?.payload?.message;
      });

    builder
      .addCase(StoreFMEATypeConfig.pending, (state) => {
        state.fmeaConfigStoreLoading = true;
      })
      .addCase(StoreFMEATypeConfig.fulfilled, (state) => {
        state.fmeaConfigStoreLoading = false;
      })
      .addCase(StoreFMEATypeConfig.rejected, (state, action) => {
        state.fmeaConfigStoreLoading = false;
        state.error = action?.payload?.message;
      });

    builder
      .addCase(DeleteFMEATypeConfig.pending, (state) => {
        state.fmeaConfigDeleteLoading = true;
      })
      .addCase(DeleteFMEATypeConfig.fulfilled, (state, action) => {
        state.fmeaConfigDeleteLoading = false;
        state.fmeaConfigDataList = state.fmeaConfigDataList.filter(
          (config) => config.id !== action.payload
        );
      });

    builder
      .addCase(UpdateFMEATypeConfig.pending, (state) => {
        state.fmeaConfigStoreLoading = true;
      })
      .addCase(UpdateFMEATypeConfig.fulfilled, (state) => {
        state.fmeaConfigStoreLoading = false;
      })
      .addCase(UpdateFMEATypeConfig.rejected, (state, action) => {
        state.fmeaConfigStoreLoading = false;
        state.error = action?.payload?.message;
      });
  },
});

export default fmeaConfigSlice.reducer;
