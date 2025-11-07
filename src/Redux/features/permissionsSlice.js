import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import {
  PermissionsUrl,
  UserPermissionsApi,
} from "../../requests/services/permissionsData";

export const fetchPermissions = createAsyncThunk(
  "permissions/fetchPermissions",
  async () => {
    const data = await PermissionsUrl();
    return data;
  }
);

export const fetchUserPermissions = createAsyncThunk(
  "permissions/fetchUserPermissions",
  async () => {
    const data = await UserPermissionsApi();
    return data.data.data;
  }
);

const permissionsSlice = createSlice({
  name: "permissions",
  initialState: {
    data: [],
    userPermissionData: [],
    loading: "idle",
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchPermissions.pending, (state) => {
        state.loading = "loading";
      })
      .addCase(fetchPermissions.fulfilled, (state, action) => {
        state.loading = "succeeded";
        state.data = action.payload;
      })
      .addCase(fetchPermissions.rejected, (state, action) => {
        state.loading = "failed";
        state.error = action.error.message;
      })
      .addCase(fetchUserPermissions.fulfilled, (state, action) => {
        state.userPermissionData = action.payload;
      });
  },
});

export default permissionsSlice.reducer;
