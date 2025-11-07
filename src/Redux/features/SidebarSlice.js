import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { SideBarApi } from "../../requests/services/sideBar";

const initialState = {
  sidebarDataApi: null,
  loading: false,
  error: null,
};

export const sidebarRequest = createAsyncThunk(
  "auth/sidebar",
  async (thunkAPI) => {
    try {
      const response = await SideBarApi();
      return response.data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

// Create a slice for authentication
const sidebarSlice = createSlice({
  name: "sidebar",
  initialState,
  reducers: {
    setSidebarData: (state, action) => {
      state.sidebarDataApi = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(sidebarRequest.pending, (state) => {
        state.loading = true;
      })
      .addCase(sidebarRequest.fulfilled, (state, action) => {
        state.loading = false;
        state.sidebarDataApi = action.payload;
      })
      .addCase(sidebarRequest.rejected, (state, action) => {
        state.loading = false;
        state.error = action?.payload?.message;
      });
  },
});

export const { setSidebarData } = sidebarSlice.actions;

export default sidebarSlice.reducer;
