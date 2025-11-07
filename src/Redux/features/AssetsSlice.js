import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import {
  AssetCreate,
  AssetIndex,
  AssetStore,
  AssetDelete,
} from "../../requests/services/assets";

const initialState = {
  assetsData: null,
  sitesData: null,
  loadingCreate: false,
  loading: false,
  error: null,
  loadingStore: false,
  assetsDataStore: null,
  loadingDelete: false,
};

export const assetsIndex = createAsyncThunk(
  "asset/assetsIndex",
  async (thunkAPI) => {
    try {
      const response = await AssetIndex();
      return response.data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

export const assetCreate = createAsyncThunk(
  "asset/assetCreate",
  async (thunkAPI) => {
    try {
      const response = await AssetCreate();
      return response.data.data.sites;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

export const assetStore = createAsyncThunk(
  "asset/assetStore",
  async (payload, thunkAPI) => {
    try {
      const response = await AssetStore(payload);
      return response.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

export const assetDelete = createAsyncThunk(
  "asset/assetDelete",
  async (payload, thunkAPI) => {
    try {
      const response = await AssetDelete(payload);
      return response.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

const assetSlice = createSlice({
  name: "asset",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(assetsIndex.pending, (state) => {
        state.loading = true;
      })
      .addCase(assetsIndex.fulfilled, (state, action) => {
        state.loading = false;
        state.assetsData = action.payload;
      })
      .addCase(assetsIndex.rejected, (state, action) => {
        state.loading = false;
        state.error = action?.payload?.message;
      });

    builder
      .addCase(assetCreate.pending, (state) => {
        state.loadingCreate = true;
      })
      .addCase(assetCreate.fulfilled, (state, action) => {
        state.loadingCreate = false;
        state.sitesData = action.payload;
      })
      .addCase(assetCreate.rejected, (state, action) => {
        state.loadingCreate = false;
        state.error = action?.payload?.message;
      });

    builder
      .addCase(assetStore.pending, (state) => {
        state.loadingStore = true;
      })
      .addCase(assetStore.fulfilled, (state, action) => {
        state.assetsDataStore = action?.payload;
      })
      .addCase(assetStore.rejected, (state, action) => {
        state.error = action?.payload?.message;
      });

    builder
      .addCase(assetDelete.pending, (state) => {
        state.loadingDelete = true;
      })
      .addCase(assetDelete.fulfilled, (state, action) => {
        state.loadingDelete = false;
        state.assetsDataStore = action?.payload;
      })
      .addCase(assetDelete.rejected, (state, action) => {
        state.loadingDelete = false;
        state.error = action?.payload?.message;
      });
  },
});

export default assetSlice.reducer;
