import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import {
  NotificationsIndex,
  NotificationsSetting,
  NotificationsUpdate,
} from "../../requests/services/notifications";

const initialState = {
  notificationData: null,
  notificationSettingData: null,
  loading: false,
  updateLoading: false,
  error: null,
};

export const getAllNotifications = createAsyncThunk(
  "notification/getAllNotifications",
  async (thunkAPI) => {
    try {
      const response = await NotificationsIndex();
      return response.data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

export const getNotificationsSetting = createAsyncThunk(
  "notification/getNotificationsSetting",
  async (thunkAPI) => {
    try {
      const response = await NotificationsSetting();
      return response.data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

export const updateNotificationsSetting = createAsyncThunk(
  "notification/updateNotificationsSetting",
  async (payload, thunkAPI) => {
    try {
      const response = await NotificationsUpdate(payload);
      return response.data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

// Create a slice for authentication
const notificationSlice = createSlice({
  name: "notification",
  initialState,
  reducers: {
    setNotificationSetting(state, action) {
      state.notificationSettingData = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getAllNotifications.pending, (state) => {
        state.loading = true;
      })
      .addCase(getAllNotifications.fulfilled, (state, action) => {
        state.loading = false;
        state.notificationData = action.payload;
      })
      .addCase(getAllNotifications.rejected, (state, action) => {
        state.loading = false;
        state.error = action?.payload?.message;
      });

    builder
      .addCase(getNotificationsSetting.pending, (state) => {
        state.loading = true;
      })
      .addCase(getNotificationsSetting.fulfilled, (state, action) => {
        state.loading = false;
        state.notificationSettingData = action.payload;
      })
      .addCase(getNotificationsSetting.rejected, (state, action) => {
        state.loading = false;
        state.error = action?.payload?.message;
      });

    builder
      .addCase(updateNotificationsSetting.pending, (state) => {
        state.updateLoading = true;
      })
      .addCase(updateNotificationsSetting.fulfilled, (state) => {
        state.updateLoading = false;
      })
      .addCase(updateNotificationsSetting.rejected, (state, action) => {
        state.updateLoading = false;
        state.error = action?.payload?.message;
      });
  },
});
export const { setNotificationSetting } = notificationSlice.actions;
export default notificationSlice.reducer;
