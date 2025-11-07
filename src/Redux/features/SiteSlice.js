import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { SiteLabel } from "../../requests/services/labels";
import {
  SiteUser,
  SiteStore,
  SiteEdit,
  SiteCreate,
  SiteStoreUser,
  SiteDelete,
  SiteUpdate,
} from "../../requests/services/sites";
import { alignData } from "../../helpers/common";
import toast from "react-hot-toast";

// Define the initial state
const initialState = {
  sitesLabel: [],
  sitesUser: [],
  siteStore: null,
  siteDelete: null,
  status: false,
  siteUserLoader: false,
  siteStoreLoader: false,
  siteDeleteLoader: false,
  siteUpdateLoader: false,
  error: null,
};

export const getSiteLabel = createAsyncThunk(
  "sites/getSiteLabel",
  async (thunkAPI) => {
    try {
      const response = await SiteLabel();
      return response.data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

export const getSiteUser = createAsyncThunk(
  "sites/getSiteUser",
  async (thunkAPI) => {
    try {
      const response = await SiteUser();
      return alignData(response.data.data, initialState.sitesLabel);
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

export const siteStore = createAsyncThunk(
  "sites/siteStore",
  async (data, thunkAPI) => {
    try {
      const response = await SiteStore(data);
      if (response.data.success) {
        toast.success(response.data.message);
      }
      return response.data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

export const siteEdit = createAsyncThunk(
  "sites/siteEdit",
  async (videoData, thunkAPI) => {
    try {
      const response = await SiteEdit(videoData);
      return response.data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);
export const siteDeleteApi = createAsyncThunk(
  "sites/siteDeleteApi",
  async (id, thunkAPI) => {
    try {
      const response = await SiteDelete(id);
      if (response.data.success) {
        response.data.data = id;
        toast.success(response.data.message);
      }
      return response.data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

export const siteUpdate = createAsyncThunk(
  "sites/siteUpdate",
  async (payload, thunkAPI) => {
    const { editId, siteData } = payload;
    try {
      const response = await SiteUpdate(editId, siteData);
      if (response.data.success) {
        toast.success(response.data.message);
      }
      return response.data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

// Create a slice for videos
const sitesSlice = createSlice({
  name: "sites",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    // Reducer for get site labels
    builder
      .addCase(getSiteLabel.pending, (state) => {
        state.status = true;
      })
      .addCase(getSiteLabel.fulfilled, (state, action) => {
        state.status = false;
        state.sitesLabel = action.payload;
      })
      .addCase(getSiteLabel.rejected, (state, action) => {
        state.status = false;
        state.error = action.error.message;
      });

    // Reducer for getSiteUser
    builder
      .addCase(getSiteUser.pending, (state) => {
        state.siteUserLoader = true;
      })
      .addCase(getSiteUser.fulfilled, (state, action) => {
        state.siteUserLoader = false;
        state.sitesUser = action.payload;
      })
      .addCase(getSiteUser.rejected, (state, action) => {
        state.siteUserLoader = false;
        state.error = action.error.message;
      });

    // Reducer for siteStore
    builder
      .addCase(siteStore.pending, (state) => {
        state.siteStoreLoader = true;
      })
      .addCase(siteStore.fulfilled, (state, action) => {
        state.siteStoreLoader = false;
        state.siteStore = action.payload;
      })
      .addCase(siteStore.rejected, (state, action) => {
        state.siteStoreLoader = false;
        state.error = action.error.message;
      });

    // Reducer for siteUpdate
    builder
      .addCase(siteUpdate.pending, (state) => {
        state.siteUpdateLoader = true;
      })
      .addCase(siteUpdate.fulfilled, (state, action) => {
        state.siteUpdateLoader = false;
      })
      .addCase(siteUpdate.rejected, (state, action) => {
        state.siteUpdateLoader = false;
        state.error = action.error.message;
      });

    // Reducer for siteEdit
    builder
      .addCase(siteEdit.pending, (state) => {
        state.status = true;
      })
      .addCase(siteEdit.fulfilled, (state, action) => {
        state.status = false;
        state.videos = state.videos.map((video) =>
          video.id === action.payload.id ? action.payload : video
        );
      })
      .addCase(siteEdit.rejected, (state, action) => {
        state.status = false;
        state.error = action.error.message;
      });

    // Reducer for siteDelete
    builder
      .addCase(siteDeleteApi.pending, (state) => {
        state.siteDeleteLoader = true;
      })
      .addCase(siteDeleteApi.fulfilled, (state, action) => {
        const deletedSiteId = action.payload;

        const removeSiteAndChildren = (sites, id) => {
          return sites.filter((site) => {
            if (site.id === id) {
              return false;
            }
            if (site.children && site.children.length > 0) {
              site.children = removeSiteAndChildren(site.children, id);
            }
            return true;
          });
        };

        state.sitesUser = removeSiteAndChildren(state.sitesUser, deletedSiteId);
        state.siteDeleteLoader = false;
      })
      .addCase(siteDeleteApi.rejected, (state, action) => {
        state.siteDeleteLoader = false;
        state.error = action.error.message;
      });
  },
});

// Export actions and reducer
export default sitesSlice.reducer;
