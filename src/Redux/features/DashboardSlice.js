import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { DashboardStats } from "../../requests/services/dashboard";

export const dashboardStatsRequest = createAsyncThunk(
  "dashboard/dashboardStats",
  async (thunkAPI) => {
    try {
      const response = await DashboardStats();
      return response.data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

const dashboardSlice = createSlice({
  name: "dashboard",
  initialState: {
    dashboardStats: null,
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(dashboardStatsRequest.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(dashboardStatsRequest.fulfilled, (state, action) => {
        state.loading = false;
        state.dashboardStats = action.payload;
      })

      .addCase(dashboardStatsRequest.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default dashboardSlice.reducer;
