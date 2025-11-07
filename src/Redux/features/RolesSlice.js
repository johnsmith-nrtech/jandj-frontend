import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { RolesUrl, RolesCreateUrl } from "../../requests/services/rolesData";

export const fetchRoles = createAsyncThunk(
  "roles/fetchRoles",
  async (thunkAPI) => {
    try {
      const response = await RolesUrl();
      return response.data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

export const fetchRolesCreate = createAsyncThunk(
  "rolescreate/fetchRolesCreate",
  async (thunkAPI) => {
    try {
      const response = await RolesCreateUrl();
      return response.data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

const rolesSlice = createSlice({
  name: "roles",
  initialState: {
    data: [],
    createRolesData: [],
    loading: "idle",
    createRoleDataLoading: "idle",
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchRoles.pending, (state) => {
        state.loading = "loading";
      })
      .addCase(fetchRoles.fulfilled, (state, action) => {
        state.loading = "succeeded";
        state.data = action.payload;
      })
      .addCase(fetchRoles.rejected, (state, action) => {
        state.loading = "failed";
        state.error = action.error.message;
      });

    builder
      .addCase(fetchRolesCreate.pending, (state) => {
        state.createRoleDataLoading = "loading";
      })
      .addCase(fetchRolesCreate.fulfilled, (state, action) => {
        state.createRoleDataLoading = "succeeded";
        state.createRolesData = action.payload;
      })
      .addCase(fetchRolesCreate.rejected, (state, action) => {
        state.createRoleDataLoading = "failed";
        state.error = action.error.message;
      });
  },
});

export default rolesSlice.reducer;
