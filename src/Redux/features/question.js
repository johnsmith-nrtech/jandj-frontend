import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import {
  FetchQuestionTypes,
  QuestionTypesUpdate,
  AddQuestionType,
} from "../../requests/services/questionApi";

const initialState = {
  signatureImg: null,
  signatureModal: false,
  displayModalState: false,
  apqpQuestions: {},
  questionTypes: null,
  mcqQuestionTypes: null,
  typeLoading: false,
  error: null,
};

export const fetchQuestionTypes = createAsyncThunk(
  "question/fetchQuestionTypes",
  async () => {
    const response = await FetchQuestionTypes();
    return response.data.data;
  }
);

export const updateQuestionTypes = createAsyncThunk(
  "question/updateQuestionTypes",
  async (data) => {
    const response = await QuestionTypesUpdate(data);
    return response.data.data;
  }
);

export const addQuestionType = createAsyncThunk(
  "question/addQuestionType",
  async (data) => {
    const response = await AddQuestionType(data);
    return response.data.data;
  }
);

const question = createSlice({
  name: "question",
  initialState,
  reducers: {
    changeSignature: (state, action) => {
      state.signatureImg = action.payload;
    },
    displaySignature: (state) => {
      state.signatureModal = !state.signatureModal;
    },
    displayModal: (state, action) => {
      state.displayModalState = action.payload;
    },
    updateApqpQuestions: (state, action) => {
      state.apqpQuestions = action.payload;
    },
    updateTypes: (state, action) => {
      state.questionTypes = action.payload;
    },
  },

  extraReducers(builder) {
    builder.addCase(fetchQuestionTypes.fulfilled, (state, action) => {
      state.questionTypes = action.payload;
    });

    builder
      .addCase(updateQuestionTypes.pending, (state) => {
        state.typeLoading = "loading";
      })
      .addCase(updateQuestionTypes.fulfilled, (state, action) => {
        state.typeLoading = "succeeded";
        state.mcqQuestionTypes = action.payload;
      })
      .addCase(updateQuestionTypes.rejected, (state, action) => {
        state.typeLoading = "failed";
        state.error = action.error.message;
      });

    builder
      .addCase(addQuestionType.pending, (state) => {
        state.typeLoading = "loading";
      })
      .addCase(addQuestionType.fulfilled, (state, action) => {
        state.typeLoading = "succeeded";
        state.mcqQuestionTypes = action.payload;
      })
      .addCase(addQuestionType.rejected, (state, action) => {
        state.typeLoading = "failed";
        state.error = action.error.message;
      });
  },
});

export const actions = question.actions;

export default question.reducer;
