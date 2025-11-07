import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import {
  StartInspectionQuestionCreate5Whys,
  CreateFiveWhysInspectionQuestion,
  DelQuestionChildRemove,
  DelInspectionOnClose,
} from "../../requests/services/fiveWhytemplateApi";

// Async thunk for creating Five Whys Inspection
export const createFiveWhysInspection = createAsyncThunk(
  "fivewhystartinspection/createFiveWhysInspection",
  async (id) => {
    try {
      const data = await StartInspectionQuestionCreate5Whys({
        template_id: id,
      }); // Assuming StartInspectionQuestionCreate5Whys is for creating data
      return data?.data;
    } catch (error) {
      throw Error("Failed to create Five Whys Inspection");
    }
  }
);

export const createFiveWhysInspectionQuestion = createAsyncThunk(
  "fivewhystartinspection/createFiveWhysInspectionQuestion",
  async (dataParam) => {
    try {
      const data = await CreateFiveWhysInspectionQuestion(dataParam);
      return { data: data?.data?.data, del_id: dataParam.del_id };
    } catch (error) {
      throw Error("Failed to create Five Whys Inspection");
    }
  }
);

export const delQuestionChild = createAsyncThunk(
  "fivewhystartinspection/delQuestionChild",
  async (id) => {
    try {
      const data = await DelQuestionChildRemove({ question_id: id });
      return data?.data;
    } catch (error) {
      throw Error("Failed to create Five Whys Inspection");
    }
  }
);

export const delInspectionClose = createAsyncThunk(
  "fivewhystartinspection/delInspectionClose",
  async (id) => {
    try {
      const data = await DelInspectionOnClose({ id: id });
      return data?.data;
    } catch (error) {
      throw Error("Failed to create Five Whys Inspection");
    }
  }
);

// Five Whys Start Inspection slice
const fiveWhyStartInspectionSlice = createSlice({
  name: "fivewhystartinspection",
  initialState: {
    data: [],
    childQuestions: [],
    childQuestionsLoader: false,
    deleteInspectionLoader: false,
    loading: "idle",
    error: null,
  },
  reducers: {
    clearChildQuestions: (state) => {
      state.childQuestions = [];
    },
    clearData: (state) => {
      // state.data = [];
      state.data = null;
    },
    delChildQuestionById: (state, action) => {
      state.childQuestions = state.childQuestions.filter(
        (question) => question.id !== action.payload
      );
    },
  },
  extraReducers: (builder) => {
    builder.addCase(createFiveWhysInspection.pending, (state) => {
      state.loading = "loading";
    });
    builder.addCase(createFiveWhysInspection.fulfilled, (state, action) => {
      state.loading = "succeeded";
      state.data = action.payload;
    });
    builder.addCase(createFiveWhysInspection.rejected, (state, action) => {
      state.loading = "failed";
      state.error = action.error.message;
    });

    builder.addCase(createFiveWhysInspectionQuestion.pending, (state) => {
      state.childQuestionsLoader = true;
    });
    builder.addCase(
      createFiveWhysInspectionQuestion.fulfilled,
      (state, action) => {
        state.childQuestionsLoader = false;
        const { del_id } = action.payload;
        // console.log("action====>>>>>", action);
        state.childQuestions = [
          ...(state.childQuestions?.length ? state.childQuestions : []),
          { ...action.payload?.data, del_id },
        ];
      }
    );
    builder.addCase(
      createFiveWhysInspectionQuestion.rejected,
      (state, action) => {
        state.childQuestionsLoader = false;
        state.error = action.error.message;
      }
    );

    builder.addCase(delQuestionChild.pending, (state) => {
      state.loading = "loading";
    });
    builder.addCase(delQuestionChild.fulfilled, (state) => {
      state.loading = "succeeded";
    });
    builder.addCase(delQuestionChild.rejected, (state, action) => {
      state.loading = "failed";
      state.error = action.error.message;
    });

    builder.addCase(delInspectionClose.pending, (state) => {
      state.deleteInspectionLoader = true;
    });
    builder.addCase(delInspectionClose.fulfilled, (state) => {
      state.deleteInspectionLoader = false;
    });
    builder.addCase(delInspectionClose.rejected, (state, action) => {
      state.deleteInspectionLoader = false;
      state.error = action.error.message;
    });
  },
});
export const { clearChildQuestions, delChildQuestionById, clearData } =
  fiveWhyStartInspectionSlice.actions;
// export { delQuestionChild };
export default fiveWhyStartInspectionSlice.reducer;
