import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import {
  ResumeInspectionfishbone,
  TemplateList,
  TemplateList5Whys,
  TemplateListFishBone,
  TemplateListFMEA,
  CreateTemplate,
  UpdateTemplate,
  LoadTemplateUpdated,
  AddQuestionInTemplate,
  ResumeInspectionAPQP,
  MemberUsersFEMEA,
} from "../../requests/services/template";

import { DelQuestionChildRemove } from "../../requests/services/fiveWhytemplateApi";

// Define the initial state
const initialState = {
  fetchData: null,
  fetchDataListAPQP: null,
  fetchData5Why: null,
  fetchDataFishBone: null,
  fetchDataListFMEA: null,
  memberUsersData: null,
  fetchTemplateData: null,
  fetchTemplateDataResume: null,
  resumeInspectionAnswers: null,
  loading: false,
  templateLaoder: false,
  createTemplateLoader: false,
  addTemplateQuestionLoader: false,
  deleteQuestionLoader: false,
  error: null,
};

export const templateCraeteRequest = createAsyncThunk(
  "template/templateCraeteRequest",
  async (payload, thunkAPI) => {
    try {
      const response = await CreateTemplate(payload);
      return response.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

export const templateUpdateRequest = createAsyncThunk(
  "template/templateUpdateRequest",
  async (payload, thunkAPI) => {
    try {
      const response = await UpdateTemplate(payload);
      return response.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

export const templateAPQPListRequest = createAsyncThunk(
  "template/fetchAPQPTemplateList",
  async (thunkAPI) => {
    try {
      const response = await TemplateList();
      return response.data.data.templates;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

export const template5WhyListRequest = createAsyncThunk(
  "template/fetch5WhyTemplateList",
  async (thunkAPI) => {
    try {
      const response = await TemplateList5Whys();
      return response.data.data.templates;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

export const templateFishBoneListRequest = createAsyncThunk(
  "template/templateFishBoneListRequest",
  async (thunkAPI) => {
    try {
      const response = await TemplateListFishBone();
      return response.data.data.templates;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

export const templateFMEAListRequest = createAsyncThunk(
  "template/templateFMEAListRequest",
  async (thunkAPI) => {
    try {
      const response = await TemplateListFMEA();
      return response.data.data.templates;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

// user get for dropdown of start inspections
export const memberUsers = createAsyncThunk(
  "template/memberUsers",
  async (thunkAPI) => {
    try {
      const response = await MemberUsersFEMEA();
      // console.log("response.dataresponse.data========>>>>>>===-=-=",response.data.data.users.Inpection);
      return response.data.data.users.Inpection;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

// get template request
export const getTemplateDataRequest = createAsyncThunk(
  "template/getTemplateDataRequest",
  async (payload, thunkAPI) => {
    try {
      const response = await LoadTemplateUpdated(payload);
      return response.data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

// resume inspection

export const resumeAPQPInspectionRequest = createAsyncThunk(
  "template/resumeAPQPInspectionRequest",
  async ({ parameter, inspectionId }, thunkAPI) => {
    try {
      const response = await ResumeInspectionAPQP(parameter, inspectionId);
      return response.data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

export const resumeInspectionRequest = createAsyncThunk(
  "template/resumeInspectionRequest",
  async ({ parameter, inspectionId }, thunkAPI) => {
    try {
      const response = await ResumeInspectionfishbone(parameter, inspectionId);
      return response.data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

// add template Question
export const addTemplateQuestionRequest = createAsyncThunk(
  "template/addTemplateQuestionRequest",
  async (payload, thunkAPI) => {
    try {
      const response = await AddQuestionInTemplate(payload);
      return response.data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

// delete Question
export const deleteQuestion = createAsyncThunk(
  "template/deleteQuestion",
  async (id, thunkAPI) => {
    try {
      const data = await DelQuestionChildRemove({ question_id: id });
      return data?.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

const templateSlice = createSlice({
  name: "template",
  initialState,
  reducers: {
    setFetchTemplateData(state, action) {
      state.addTemplateQuestionLoader = false;
      state.fetchTemplateData = action.payload;
    },

    deleteQuestionInState: (state, action) => {
      state.deleteQuestionLoader = false;
      state.fetchTemplateData = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(templateCraeteRequest.pending, (state) => {
        state.createTemplateLoader = true;
        state.error = null;
      })

      .addCase(templateCraeteRequest.fulfilled, (state, action) => {
        state.createTemplateLoader = false;
        state.fetchData = action.payload;
      })

      .addCase(templateCraeteRequest.rejected, (state, action) => {
        state.createTemplateLoader = false;
        state.error = action.payload;
      });

    builder.addCase(templateAPQPListRequest.pending, (state) => {
      state.loading = true;
      state.error = null;
    });

    builder.addCase(templateAPQPListRequest.fulfilled, (state, action) => {
      state.loading = false;
      state.fetchDataListAPQP = action.payload;
    });

    builder.addCase(templateAPQPListRequest.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload;
    });

    builder.addCase(template5WhyListRequest.pending, (state) => {
      state.loading = true;
      state.error = null;
    });

    builder.addCase(template5WhyListRequest.fulfilled, (state, action) => {
      state.loading = false;
      state.fetchData5Why = action.payload;
    });

    builder.addCase(template5WhyListRequest.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload;
    });

    builder.addCase(templateFishBoneListRequest.pending, (state) => {
      state.loading = true;
      state.error = null;
    });

    builder.addCase(templateFishBoneListRequest.fulfilled, (state, action) => {
      state.loading = false;
      state.fetchDataFishBone = action.payload;
    });

    builder.addCase(templateFishBoneListRequest.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload;
    });

    builder
      .addCase(templateFMEAListRequest.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(templateFMEAListRequest.fulfilled, (state, action) => {
        state.loading = false;
        state.fetchDataListFMEA = action.payload;
      })

      .addCase(templateFMEAListRequest.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });

    builder.addCase(getTemplateDataRequest.pending, (state) => {
      state.templateLaoder = true;
      state.error = null;
    });

    builder.addCase(getTemplateDataRequest.fulfilled, (state, action) => {
      state.templateLaoder = false;
      state.fetchTemplateData = action.payload;
    });

    builder.addCase(getTemplateDataRequest.rejected, (state, action) => {
      state.templateLaoder = false;
      state.error = action.payload;
    });
    builder.addCase(resumeInspectionRequest.pending, (state) => {
      state.templateLaoder = true;
      state.error = null;
    });

    builder.addCase(resumeInspectionRequest.fulfilled, (state, action) => {
      state.templateLaoder = false;
      state.fetchTemplateData = action.payload;
      state.fetchTemplateDataResume = action.payload;
      state.resumeInspectionAnswers = action.payload.answers;
    });

    builder.addCase(resumeInspectionRequest.rejected, (state, action) => {
      state.templateLaoder = false;
      state.error = action.payload;
    });

    builder.addCase(resumeAPQPInspectionRequest.pending, (state) => {
      state.templateLaoder = true;
      state.error = null;
    });

    builder.addCase(resumeAPQPInspectionRequest.fulfilled, (state, action) => {
      state.templateLaoder = false;
      state.fetchTemplateData = action.payload;
      state.fetchTemplateDataResume = action.payload;
      state.resumeInspectionAnswers = action.payload.answers;
    });

    builder.addCase(resumeAPQPInspectionRequest.rejected, (state, action) => {
      state.templateLaoder = false;
      state.error = action.payload;
    });

    // user get for start inspection dropdown
    builder
      .addCase(memberUsers.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(memberUsers.fulfilled, (state, action) => {
        state.loading = false;
        state.memberUsersData = action.payload;
      })

      .addCase(memberUsers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });

    // for add question
    builder.addCase(addTemplateQuestionRequest.pending, (state) => {
      state.addTemplateQuestionLoader = true;
      state.error = null;
    });

    builder.addCase(addTemplateQuestionRequest.fulfilled, (state) => {
      state.addTemplateQuestionLoader = false;
    });

    builder.addCase(addTemplateQuestionRequest.rejected, (state, action) => {
      state.addTemplateQuestionLoader = false;
      state.error = action.payload;
    });

    // for delete question
    builder.addCase(deleteQuestion.pending, (state) => {
      state.deleteQuestionLoader = true;
    });
    builder.addCase(deleteQuestion.fulfilled, (state) => {
      state.deleteQuestionLoader = true;
    });
    builder.addCase(deleteQuestion.rejected, (state, action) => {
      state.deleteQuestionLoader = false;
      state.error = action.error.message;
    });
  },
});
export const {
  setFetchTemplateData,
  fetchTemplateDataResume,
  deleteQuestionInState,
} = templateSlice.actions;
export default templateSlice.reducer;
