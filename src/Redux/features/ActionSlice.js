import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import {
  ActionIndex,
  ActionIndex5Why,
  ActionIndexFishBone,
  ActionCreate,
  ActionStore,
  ActionEdit,
  ActionIndexFmea,
  ActionUpdate,
  ActionDelete,
} from "../../requests/services/actions";

const initialState = {
  actionData: null,
  craeteActionData: null,
  editActionData: null,
  loading: false,
  editLoading: false,
  submitLoading: false,
  deleteLoading: false,
  error: null,
};

export const getActionAPQP = createAsyncThunk(
  "action/getActionAPQP",
  async (thunkAPI) => {
    try {
      const response = await ActionIndex();
      return response.data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

export const getAction5Why = createAsyncThunk(
  "action/getAction5Why",
  async (thunkAPI) => {
    try {
      const response = await ActionIndex5Why();
      return response.data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

export const getActionFishBone = createAsyncThunk(
  "action/getActionFishBone",
  async (thunkAPI) => {
    try {
      const response = await ActionIndexFishBone();
      return response.data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

export const getActionfmea = createAsyncThunk(
  "action/getActionfmea",
  async (thunkAPI) => {
    try {
      const response = await ActionIndexFmea();
      return response.data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

export const getDataActionCreate = createAsyncThunk(
  "action/getDataActionCreate",
  async (thunkAPI) => {
    try {
      const response = await ActionCreate();
      return response.data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

export const storeAction = createAsyncThunk(
  "action/storeAction",
  async (payload, thunkAPI) => {
    try {
      const response = await ActionStore(payload);
      return response.data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

export const updateAction = createAsyncThunk(
  "action/updateAction",
  async (payload, thunkAPI) => {
    try {
      const response = await ActionUpdate(payload);
      return response.data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

export const deleteAction = createAsyncThunk(
  "action/deleteAction",
  async (payload, thunkAPI) => {
    try {
      const response = await ActionDelete(payload);
      return response.data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

export const editAction = createAsyncThunk(
  "action/editAction",
  async (payload, thunkAPI) => {
    try {
      const response = await ActionEdit(payload);
      return response.data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

// Create a slice for authentication
const actionSlice = createSlice({
  name: "action",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getActionAPQP.pending, (state) => {
        state.loading = true;
      })
      .addCase(getActionAPQP.fulfilled, (state, action) => {
        state.loading = false;
        state.actionData = action.payload;
      })
      .addCase(getActionAPQP.rejected, (state, action) => {
        state.loading = false;
        state.error = action?.payload?.message;
      });

    builder
      .addCase(getAction5Why.pending, (state) => {
        state.loading = true;
      })
      .addCase(getAction5Why.fulfilled, (state, action) => {
        state.loading = false;
        state.actionData = action.payload;
      })
      .addCase(getAction5Why.rejected, (state, action) => {
        state.loading = false;
        state.error = action?.payload?.message;
      });

    builder
      .addCase(getActionFishBone.pending, (state) => {
        state.loading = true;
      })
      .addCase(getActionFishBone.fulfilled, (state, action) => {
        state.loading = false;
        state.actionData = action.payload;
      })
      .addCase(getActionFishBone.rejected, (state, action) => {
        state.loading = false;
        state.error = action?.payload?.message;
      });

    builder
      .addCase(getActionfmea.pending, (state) => {
        state.loading = true;
      })
      .addCase(getActionfmea.fulfilled, (state, action) => {
        state.loading = false;
        state.actionData = action.payload;
      })
      .addCase(getActionfmea.rejected, (state, action) => {
        state.loading = false;
        state.error = action?.payload?.message;
      });

    builder
      .addCase(getDataActionCreate.pending, (state) => {
        state.loading = false;
      })
      .addCase(getDataActionCreate.fulfilled, (state, action) => {
        state.craeteActionData = action.payload;
      })
      .addCase(getDataActionCreate.rejected, (state, action) => {
        state.loading = false;
        state.error = action?.payload?.message;
      });

    builder
      .addCase(storeAction.pending, (state) => {
        state.submitLoading = true;
      })
      .addCase(storeAction.fulfilled, (state) => {
        state.submitLoading = false;
      })
      .addCase(storeAction.rejected, (state, action) => {
        state.submitLoading = false;
        state.error = action?.payload?.message;
      });

    builder
      .addCase(updateAction.pending, (state) => {
        state.submitLoading = true;
      })
      .addCase(updateAction.fulfilled, (state) => {
        state.submitLoading = false;
      })
      .addCase(updateAction.rejected, (state, action) => {
        state.submitLoading = false;
        state.error = action?.payload?.message;
      });

    builder
      .addCase(deleteAction.pending, (state) => {
        state.deleteLoading = true;
      })
      .addCase(deleteAction.fulfilled, (state) => {
        state.deleteLoading = false;
      })
      .addCase(deleteAction.rejected, (state, action) => {
        state.deleteLoading = false;
        state.error = action?.payload?.message;
      });

    builder
      .addCase(editAction.pending, (state) => {
        state.editLoading = true;
      })
      .addCase(editAction.fulfilled, (state, action) => {
        state.editLoading = false;
        state.editActionData = action.payload;
      })
      .addCase(editAction.rejected, (state, action) => {
        state.editLoading = false;
        state.error = action?.payload?.message;
      });
  },
});
export default actionSlice.reducer;
