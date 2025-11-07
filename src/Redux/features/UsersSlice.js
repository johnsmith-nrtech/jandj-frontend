import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import {
  UserList,
  UserInfo,
  UserId,
  UserUpdate,
  UserDelete,
} from "../../requests/services/users";

export const allUsersDataApi = createAsyncThunk(
  "users/allUsersDataApi",
  async (thunkAPI) => {
    try {
      const response = await UserList();
      return response.data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

export const currentUserinfoFetch = createAsyncThunk(
  "users/user-role",
  async (thunkAPI) => {
    try {
      const response = await UserInfo();
      return response.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

export const editUserInfoFetch = createAsyncThunk(
  "users/editUserInfoFetch",
  async (payload, thunkAPI) => {
    try {
      const response = await UserId(payload);
      return response.data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

export const updateUserDetail = createAsyncThunk(
  "users/updateUserDetail",
  async (payload, thunkAPI) => {
    const { user, id } = payload;
    try {
      const response = await UserUpdate(user, id);
      return response.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

export const userDeleteApi = createAsyncThunk(
  "sites/userDeleteApi",
  async (id, thunkAPI) => {
    try {
      const response = await UserDelete(id);
      return response.data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

const usersSlice = createSlice({
  name: "users",
  initialState: {
    usersData: null,
    usersDataLoading: false,
    currentUserInfo: null,
    currentUserInfoloading: false,
    editUserInfo: null,
    editUserInfoloading: false,
    updateUserInfo: null,
    updateUserInfoloading: false,
    userDeleteloading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(allUsersDataApi.pending, (state) => {
        state.usersDataLoading = true;
      })
      .addCase(allUsersDataApi.fulfilled, (state, action) => {
        state.usersDataLoading = false;
        state.usersData = action.payload;
      })
      .addCase(allUsersDataApi.rejected, (state, action) => {
        state.usersDataLoading = false;
        state.error = action?.payload?.message;
      });

    builder.addCase(currentUserinfoFetch.pending, (state) => {
      state.currentUserInfoloading = true;
      state.error = null;
    });

    builder.addCase(currentUserinfoFetch.fulfilled, (state, action) => {
      state.currentUserInfoloading = false;
      state.currentUserInfo = action.payload;
    });

    builder.addCase(currentUserinfoFetch.rejected, (state, action) => {
      state.currentUserInfoloading = false;
      state.error = action.payload;
    });

    builder.addCase(editUserInfoFetch.pending, (state) => {
      state.editUserInfoloading = true;
      state.error = null;
    });

    builder.addCase(editUserInfoFetch.fulfilled, (state, action) => {
      state.editUserInfoloading = false;
      state.editUserInfo = action.payload;
    });

    builder.addCase(editUserInfoFetch.rejected, (state, action) => {
      state.editUserInfoloading = false;
      state.error = action.payload;
    });

    builder.addCase(updateUserDetail.pending, (state) => {
      state.updateUserInfoloading = true;
      state.error = null;
    });

    builder.addCase(updateUserDetail.fulfilled, (state, action) => {
      state.updateUserInfoloading = false;
      state.updateUserInfo = action.payload;
    });

    builder.addCase(updateUserDetail.rejected, (state, action) => {
      state.updateUserInfoloading = false;
      state.error = action.payload;
    });

    builder
      .addCase(userDeleteApi.pending, (state) => {
        state.userDeleteloading = true;
      })
      .addCase(userDeleteApi.fulfilled, (state, action) => {
        state.userDeleteloading = false;
        state.scheduleCreateDate = action.payload;
      })
      .addCase(userDeleteApi.rejected, (state, action) => {
        state.userDeleteloading = false;
        state.error = action?.payload?.message;
      });
  },
});

export default usersSlice.reducer;
