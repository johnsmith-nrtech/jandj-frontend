import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { UserInfo } from "../../requests/services/users";
import {
  ScheduleCreate,
  ScheduleEdit,
  ScheduleUpdate,
  APQPScheduleIndex,
  FiveWhysScheduleIndex,
  ScheduleDelete,
  FishBoneScheduleIndex,
  FMEAScheduleIndex,
} from "../../requests/services/schedule";
import toast from "react-hot-toast";

export const APQPScheduleList = createAsyncThunk(
  "schedules/APQPScheduleList",
  async (thunkAPI) => {
    try {
      const response = await APQPScheduleIndex();
      return response.data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

export const FiveWhysScheduleList = createAsyncThunk(
  "schedules/FiveWhysScheduleList",
  async (thunkAPI) => {
    try {
      const response = await FiveWhysScheduleIndex();
      return response.data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

export const FishBoneScheduleList = createAsyncThunk(
  "schedules/FishBoneScheduleList",
  async (thunkAPI) => {
    try {
      const response = await FishBoneScheduleIndex();
      return response.data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

export const FMEAScheduleList = createAsyncThunk(
  "schedules/FMEAScheduleList",
  async (thunkAPI) => {
    try {
      const response = await FMEAScheduleIndex();
      return response.data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);
export const crreateNewSchedule = createAsyncThunk(
  "schedules/crreateNewSchedule",
  async (thunkAPI) => {
    try {
      const response = await ScheduleCreate();
      return response.data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

export const deleteSchedule = createAsyncThunk(
  "schedules/deleteSchedule",
  async (payload, thunkAPI) => {
    try {
      const response = await ScheduleDelete(payload);
      return response.data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

export const currentUserinfoFetch = createAsyncThunk(
  "schedules/user-role",
  async (thunkAPI) => {
    try {
      const response = await UserInfo();
      return response.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

export const editScheduleInfoFetch = createAsyncThunk(
  "schedules/editScheduleInfoFetch",
  async (payload, thunkAPI) => {
    try {
      const response = await ScheduleEdit(payload);
      return response.data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

export const updateScheduleDetail = createAsyncThunk(
  "schedules/updateScheduleDetail",
  async (payload, thunkAPI) => {
    const { formData, id } = payload;
    try {
      const response = await ScheduleUpdate(formData, id);
      if (response?.data?.message) {
        toast.success(response?.data?.message);
      }
      return response.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

const usersSlice = createSlice({
  name: "schedules",
  initialState: {
    scheduleList: null,
    scheduleListLoader: false,
    scheduleCreateDate: null,
    currentUserInfo: null,
    currentUserInfoloading: false,
    editScheduleInfo: null,
    editScheduleInfoloading: false,
    updateScheduleInfo: null,
    updateScheduleInfoloading: false,
    deleteScheduleloading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(APQPScheduleList.pending, (state) => {
        state.scheduleListLoader = true;
      })
      .addCase(APQPScheduleList.fulfilled, (state, action) => {
        state.scheduleListLoader = false;
        state.scheduleList = action.payload;
      })
      .addCase(APQPScheduleList.rejected, (state, action) => {
        state.scheduleListLoader = false;
        state.error = action?.payload?.message;
      });

    builder
      .addCase(FiveWhysScheduleList.pending, (state) => {
        state.scheduleListLoader = true;
      })
      .addCase(FiveWhysScheduleList.fulfilled, (state, action) => {
        state.scheduleListLoader = false;
        state.scheduleList = action.payload;
      })
      .addCase(FiveWhysScheduleList.rejected, (state, action) => {
        state.scheduleListLoader = false;
        state.error = action?.payload?.message;
      });

    builder
      .addCase(FishBoneScheduleList.pending, (state) => {
        state.scheduleListLoader = true;
      })
      .addCase(FishBoneScheduleList.fulfilled, (state, action) => {
        state.scheduleListLoader = false;
        state.scheduleList = action.payload;
      })
      .addCase(FishBoneScheduleList.rejected, (state, action) => {
        state.scheduleListLoader = false;
        state.error = action?.payload?.message;
      });

    builder
      .addCase(FMEAScheduleList.pending, (state) => {
        state.scheduleListLoader = true;
      })
      .addCase(FMEAScheduleList.fulfilled, (state, action) => {
        state.scheduleListLoader = false;
        state.scheduleList = action.payload;
      })
      .addCase(FMEAScheduleList.rejected, (state, action) => {
        state.scheduleListLoader = false;
        state.error = action?.payload?.message;
      });

    builder
      .addCase(crreateNewSchedule.pending, (state) => {
        state.scheduleListLoader = true;
      })
      .addCase(crreateNewSchedule.fulfilled, (state, action) => {
        state.scheduleListLoader = false;
        state.scheduleCreateDate = action.payload;
      })
      .addCase(crreateNewSchedule.rejected, (state, action) => {
        state.scheduleListLoader = false;
        state.error = action?.payload?.message;
      });

    builder
      .addCase(deleteSchedule.pending, (state) => {
        state.deleteScheduleloading = true;
      })
      .addCase(deleteSchedule.fulfilled, (state, action) => {
        state.deleteScheduleloading = false;
        state.scheduleCreateDate = action.payload;
      })
      .addCase(deleteSchedule.rejected, (state, action) => {
        state.deleteScheduleloading = false;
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

    builder.addCase(editScheduleInfoFetch.pending, (state) => {
      state.editScheduleInfoloading = true;
      state.error = null;
    });

    builder.addCase(editScheduleInfoFetch.fulfilled, (state, action) => {
      state.editScheduleInfoloading = false;
      state.editScheduleInfo = action.payload;
    });

    builder.addCase(editScheduleInfoFetch.rejected, (state, action) => {
      state.editScheduleInfoloading = false;
      state.error = action.payload;
    });

    builder.addCase(updateScheduleDetail.pending, (state) => {
      state.updateScheduleInfoloading = true;
      state.error = null;
    });

    builder.addCase(updateScheduleDetail.fulfilled, (state, action) => {
      state.updateScheduleInfoloading = false;
      state.updateScheduleInfo = action.payload;
    });

    builder.addCase(updateScheduleDetail.rejected, (state, action) => {
      state.updateScheduleInfoloading = false;
      state.error = action.payload;
    });
  },
});

export default usersSlice.reducer;
