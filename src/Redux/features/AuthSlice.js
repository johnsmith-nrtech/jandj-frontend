import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import {
  Login,
  Logout,
  Passwordforgot,
  PasswordforgotReset,
} from "../../requests/services/auth";

// Define your initial state
const initialState = {
  user: null,
  loading: false,
  passwordforgotstate: null,
  passwordforgotloading: false,
  passwordreststate: null,
  passwordrestloading: false,
  logoutLoading: false,
  error: null,
};

// Define your async thunk for logging in
export const login = createAsyncThunk(
  "auth/login",
  async (payload, thunkAPI) => {
    try {
      const response = await Login(payload);
      localStorage.setItem("token", response.data.data.token);
      return response.data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error?.response?.data?.data.error);
    }
  }
);

export const passwordforgot = createAsyncThunk(
  "auth/passwordforgot",
  async (payload) => {
    try {
      const response = await Passwordforgot(payload);
      // console.log("responseresponseresponse", response);
      return response.data.status;
    } catch (error) {
      return error;
      // return thunkAPI.rejectWithValue(error?.response?.data?.data.error);
    }
  }
);

export const passwordrest = createAsyncThunk(
  "auth/passwordrest",
  async (payload) => {
    try {
      const response = await PasswordforgotReset(payload);
      return response.data;
    } catch (error) {
      return error;
      // return thunkAPI.rejectWithValue(error?.response?.data?.data.error);
    }
  }
);

// Define your async thunk for logging out
export const logout = createAsyncThunk("auth/logout", async (thunkAPI) => {
  try {
    const response = await Logout();
    return response.data.data;
  } catch (error) {
    return thunkAPI.rejectWithValue(error.response.data.message);
  }
});

// Create a slice for authentication
const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    resetState: () => initialState,
  },
  extraReducers: (builder) => {
    builder
      .addCase(login.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
      })
      .addCase(login.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(logout.pending, (state) => {
        state.logoutLoading = true;
      })
      .addCase(logout.fulfilled, (state) => {
        state.logoutLoading = false;
        state.user = null;
        state.error = null;
      })
      .addCase(logout.rejected, (state, action) => {
        state.logoutLoading = false;
        state.error = action.payload;
      });

    builder
      .addCase(passwordforgot.pending, (state) => {
        state.passwordforgotloading = true;
      })
      .addCase(passwordforgot.fulfilled, (state, action) => {
        state.passwordforgotloading = false;
        state.passwordforgotstate = action.payload;
      })
      .addCase(passwordforgot.rejected, (state, action) => {
        state.passwordforgotloading = false;
        state.error = action.payload;
      });

    builder
      .addCase(passwordrest.pending, (state) => {
        state.passwordrestloading = true;
      })
      .addCase(passwordrest.fulfilled, (state, action) => {
        state.passwordrestloading = false;
        state.passwordreststate = action.payload;
      })
      .addCase(passwordrest.rejected, (state, action) => {
        state.passwordrestloading = false;
        state.error = action.payload;
      });
  },
});

export const { resetState } = authSlice.actions;
// Export the actions and reducer
export default authSlice.reducer;
