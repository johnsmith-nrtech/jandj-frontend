import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import {
  VideosIndex,
  VideosStore,
  VideosEdit,
  VideosUpdate,
} from "../../requests/services/videos";

export const fetchVideos = createAsyncThunk(
  "videos/fetchVideos",
  async (thunkAPI) => {
    try {
      const response = await VideosIndex();
      return response.data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

export const addVideo = createAsyncThunk(
  "videos/addVideo",
  async (videoData, thunkAPI) => {
    try {
      const response = await VideosStore(videoData);
      return response.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

// Async thunk for fetching a single video by id
export const fetchVideoById = createAsyncThunk(
  "videos/fetchVideoById",
  async (id, thunkAPI) => {
    try {
      const response = await VideosEdit(id);
      return response.data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

// Async thunk for updating a video
export const updateVideo = createAsyncThunk(
  "videos/updateVideo",
  async (videoData, thunkAPI) => {
    try {
      const response = await VideosUpdate(videoData);
      return response.data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

// Define the initial state
const initialState = {
  videos: [],
  status: false,
  error: null,
};

// Create a slice for videos
const videosSlice = createSlice({
  name: "videos",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    // Reducer for fetchVideos
    builder
      .addCase(fetchVideos.pending, (state) => {
        state.status = true;
      })
      .addCase(fetchVideos.fulfilled, (state, action) => {
        state.status = false;
        state.videos = action.payload;
      })
      .addCase(fetchVideos.rejected, (state, action) => {
        state.status = false;
        state.error = action.error.message;
      });

    // Reducer for addVideo
    builder
      .addCase(addVideo.pending, (state) => {
        state.status = true;
      })
      .addCase(addVideo.fulfilled, (state, action) => {
        state.status = false;
        state.videos = action.payload;
      })
      .addCase(addVideo.rejected, (state, action) => {
        state.status = false;
        state.error = action.error.message;
      });

    // Reducer for fetchVideoById
    builder
      .addCase(fetchVideoById.pending, (state) => {
        state.status = true;
      })
      .addCase(fetchVideoById.fulfilled, (state, action) => {
        state.status = false;
        // Assume there's a property called 'selectedVideo' for storing the fetched video
        state.selectedVideo = action.payload;
      })
      .addCase(fetchVideoById.rejected, (state, action) => {
        state.status = false;
        state.error = action.error.message;
      });

    // Reducer for updateVideo
    builder
      .addCase(updateVideo.pending, (state) => {
        state.status = "loading";
      })
      .addCase(updateVideo.fulfilled, (state, action) => {
        state.status = "succeeded";
        // Update the video in the state
        state.videos = state.videos.map((video) =>
          video.id === action.payload.id ? action.payload : video
        );
      })
      .addCase(updateVideo.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      });
  },
});

// Export actions and reducer
export default videosSlice.reducer;
