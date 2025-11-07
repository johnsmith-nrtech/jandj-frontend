import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import {
  InspectionApproveReject,
  FetchInspectionTemplateFilter,
  // InspectionsListLoad5WhysQuery,
} from "../../requests/services/template";
import {
  FetchReport,
  FetchReport5Whys,
  FetchReportFishBone,
} from "../../requests/services/page";
import {
  InspectionsListLoad,
  InspectionsListLoad5Whys,
  InspectionsListLoadFishBone,
  InspectionsListLoadFMEA,
} from "../../requests/services/template";

export const fetchAPQPInspectionList = createAsyncThunk(
  "template/fetchAPQPInspectionList",
  async (payload, thunkAPI) => {
    try {
      const response = await InspectionsListLoad(payload);
      return response.data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

export const fetchFMEAInspectionList = createAsyncThunk(
  "template/fetchFMEAInspectionList",
  async (payload, thunkAPI) => {
    try {
      const response = await InspectionsListLoadFMEA(payload);
      return response.data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);
// const objectToQueryString = (obj) => {
//   return Object.keys(obj)
//     .map(key => `${encodeURIComponent(key)}=${encodeURIComponent(obj[key])}`)
//     .join('&');
// };

export const fetch5WhyInspectionList = createAsyncThunk(
  "template/fetch5WhyInspectionList",
  async (payload, thunkAPI) => {
    // const queryString = objectToQueryString(payload);
    try {
      const response = await InspectionsListLoad5Whys(payload);
      return response.data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

// export const fetch5WhyInspectionListQuery = createAsyncThunk(
//   "template/fetch5WhyInspectionListQuery",
//   async (payload,thunkAPI) => {
//     console.log("payload==><>",payload);
//     try {
//       // const queryString = objectToQueryString(payload);
//       const response = await InspectionsListLoad5WhysQuery(payload);
//       return response.data.data;
//     } catch (error) {
//       return thunkAPI.rejectWithValue(error.message);
//     }
//   }
// );

export const fetchFishBoneInspectionList = createAsyncThunk(
  "template/fetchFishBoneInspectionList",
  async (payload, thunkAPI) => {
    try {
      const response = await InspectionsListLoadFishBone(payload);
      return response.data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

export const inspectionReportRequest = createAsyncThunk(
  "inspection/fetchReportRequest",
  async (payload, thunkAPI) => {
    try {
      const response = await FetchReport(payload);
      return response.data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

export const FetchReport5why = createAsyncThunk(
  "inspection/fetchReportRequest5Why",
  async (payload, thunkAPI) => {
    try {
      const response = await FetchReport5Whys(payload);
      return response.data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

export const FetchReportFishBoneAction = createAsyncThunk(
  "inspection/FetchReportFishBoneAction",
  async (payload, thunkAPI) => {
    try {
      const response = await FetchReportFishBone(payload);
      return response.data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

export const inspectionApproveRejectRequest = createAsyncThunk(
  "inspection/changeApproveStatus",
  async (payload, thunkAPI) => {
    try {
      const response = await InspectionApproveReject(payload);
      return response.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

export const inspectionTemplateFilterRequest = createAsyncThunk(
  "inspection/fetchInspectionTemplateFilter",
  async (payload, thunkAPI) => {
    try {
      const response = await FetchInspectionTemplateFilter(payload);
      return response.data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

const inspectionSlice = createSlice({
  name: "inspection",
  initialState: {
    inspectionListLoading: false,
    inspectionList: null,
    inspectionList_user_id: null,
    currentUser: null,
    fetchReportLoading: false,
    fetchData: null,
    fetchdata5Why: null,
    fetchdataFishBone: null,
    fetchdataFishBoneLoading: false,
    fetchdata5WhyLoading: null,
    approveRejectLoading: false,
    approveRejectResponse: null,
    ispectionTemplateFilterResp: null,
    ispectionTemplateFilterLoading: null,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(fetchAPQPInspectionList.pending, (state) => {
      state.inspectionListLoading = true;
      state.error = null;
    });

    builder.addCase(fetchAPQPInspectionList.fulfilled, (state, action) => {
      state.inspectionListLoading = false;
      state.inspectionList = action.payload.inspections;
      state.currentUser = action.payload.user;
    });

    builder.addCase(fetchAPQPInspectionList.rejected, (state, action) => {
      state.inspectionListLoading = false;
      state.error = action.payload;
    });

    builder.addCase(fetchFMEAInspectionList.pending, (state) => {
      state.inspectionListLoading = true;
      state.error = null;
    });

    builder.addCase(fetchFMEAInspectionList.fulfilled, (state, action) => {
      state.inspectionListLoading = false;
      state.inspectionList = action.payload.inspections;
      state.currentUser = action.payload.user;
    });

    builder.addCase(fetchFMEAInspectionList.rejected, (state, action) => {
      state.inspectionListLoading = false;
      state.error = action.payload;
    });
    builder.addCase(fetch5WhyInspectionList.pending, (state) => {
      state.inspectionListLoading = true;
      state.error = null;
    });

    builder.addCase(fetch5WhyInspectionList.fulfilled, (state, action) => {
      state.inspectionListLoading = false;
      state.inspectionList = action.payload.inspections;
      // state.inspectionList_user_id = action.payload.user;
      state.currentUser = action.payload.user;
    });

    builder.addCase(fetch5WhyInspectionList.rejected, (state, action) => {
      state.inspectionListLoading = false;
      state.error = action.payload;
    });
    builder.addCase(fetchFishBoneInspectionList.pending, (state) => {
      state.inspectionListLoading = true;
      state.error = null;
    });

    builder.addCase(fetchFishBoneInspectionList.fulfilled, (state, action) => {
      state.inspectionListLoading = false;
      state.inspectionList = action.payload.inspections;
      state.currentUser = action.payload.user;
    });

    builder.addCase(fetchFishBoneInspectionList.rejected, (state, action) => {
      state.inspectionListLoading = false;
      state.error = action.payload;
    });
    builder.addCase(inspectionApproveRejectRequest.pending, (state) => {
      state.approveRejectLoading = true;
      state.fetchReportLoading = true;
      state.fetchdata5WhyLoading = true;
      state.error = null;
    });

    builder.addCase(
      inspectionApproveRejectRequest.fulfilled,
      (state, action) => {
        state.approveRejectLoading = false;
        state.approveRejectResponse = action.payload;
      }
    );

    builder.addCase(
      inspectionApproveRejectRequest.rejected,
      (state, action) => {
        state.approveRejectLoading = false;
        state.error = action.payload;
      }
    );

    builder.addCase(inspectionReportRequest.pending, (state) => {
      state.fetchReportLoading = true;
      state.error = null;
    });

    builder.addCase(inspectionReportRequest.fulfilled, (state, action) => {
      state.fetchReportLoading = false;
      state.fetchData = action.payload;
    });

    builder.addCase(inspectionReportRequest.rejected, (state, action) => {
      state.fetchReportLoading = false;
      state.error = action.payload;
    });

    builder.addCase(FetchReport5why.pending, (state) => {
      state.fetchdata5WhyLoading = true;
      state.error = null;
    });

    builder.addCase(FetchReport5why.fulfilled, (state, action) => {
      state.fetchdata5WhyLoading = false;
      state.fetchdata5Why = action.payload;
    });

    builder.addCase(FetchReport5why.rejected, (state, action) => {
      state.fetchdata5WhyLoading = false;
      state.error = action.payload;
    });

    builder.addCase(inspectionTemplateFilterRequest.pending, (state) => {
      state.ispectionTemplateFilterLoading = true;
      state.error = null;
    });

    builder.addCase(
      inspectionTemplateFilterRequest.fulfilled,
      (state, action) => {
        state.ispectionTemplateFilterLoading = false;
        state.ispectionTemplateFilterResp = action.payload;
      }
    );

    builder.addCase(
      inspectionTemplateFilterRequest.rejected,
      (state, action) => {
        state.ispectionTemplateFilterLoading = false;
        state.error = action.payload;
      }
    );

    builder.addCase(FetchReportFishBoneAction.pending, (state) => {
      state.fetchdataFishBoneLoading = true;
      state.error = null;
    });

    builder.addCase(FetchReportFishBoneAction.fulfilled, (state, action) => {
      state.fetchdataFishBoneLoading = false;
      state.fetchdataFishBone = action.payload;
    });

    builder.addCase(FetchReportFishBoneAction.rejected, (state, action) => {
      state.fetchdataFishBoneLoading = false;
      state.error = action.payload;
    });
  },
});

export default inspectionSlice.reducer;
