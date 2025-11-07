import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { uploadFilefuc } from "../../requests/services/file";
// import { data } from 'autoprefixer';
// import api, { BaseUrl, fileDeleteApi, fileUploadApi } from '../api';

// Async thunk for deleting a file
// export const deleteFile = createAsyncThunk('file/deleteFile', async (data) => {
//   const response = await api.post(`${BaseUrl}/api/${fileDeleteApi}`, data);
//   return response.data;
// });

export const uploadFile = createAsyncThunk(
  "file/uploadFile",
  async (payload) => {
    try {
      const data = await uploadFilefuc(payload);
      return data?.data;
    } catch (error) {
      throw Error("Failed to create Five Whys Inspection");
    }
  }
);

const initialState = {
  imageUrl: null,
  error: null,
  uploadFileloading: false,
};

const fileSlice = createSlice({
  name: "file",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    // Reducer for deleteFile success
    // builder.addCase(deleteFile.fulfilled, (state, action) => {
    //   // Handle deleteFile success action
    //   // You may update the state if needed
    // });

    // // Reducer for deleteFile failure
    // builder.addCase(deleteFile.rejected, (state, action) => {
    //   // Handle deleteFile failure action
    //   // You may update the state if needed
    // });

    builder
      .addCase(uploadFile.pending, (state, action) => {
        state.uploadFileloading = true;
      })

      .addCase(uploadFile.fulfilled, (state, action) => {
        state.imageUrl = action.payload;
        state.uploadFileloading = false;
        state.error = null;
      })

      .addCase(uploadFile.rejected, (state, action) => {
        state.imageUrl = null;
        state.error = action.error.message;
        state.uploadFileloading = false;
      });
  },
});

// export const {  } = fileSlice.actions;
export default fileSlice.reducer;
