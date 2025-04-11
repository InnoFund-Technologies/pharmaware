import {createAsyncThunk, createSlice} from "@reduxjs/toolkit";
import {IDrugCategory} from "@src/types";
import api from "@lib/api";
import {loadingState} from "@redux/types";

export const fetchCategories = createAsyncThunk(
   "categories/fetchCategories",
   async () => {
      try {
         const response = await api.get("drugs/categories");
         return response.json()
      } catch (error) {
         console.error(error)
      }
   },
);

const initialState: {
   categories: IDrugCategory[] | [];
   status: loadingState
   error?: string | null
} = {
   categories: [],
   status: loadingState.failed,
   error: "",
};

const categoriesSlice = createSlice({
   name: "drug-categories",
   initialState,
   reducers: {},
   extraReducers: (builder) => {
      builder
         .addCase(fetchCategories.pending, (state) => {
            state.status = loadingState.loading;
         })
         .addCase(fetchCategories.fulfilled, (state, action) => {
            state.status = loadingState.succeeded;
            state.categories = action.payload;
         })
         .addCase(fetchCategories.rejected, (state, action) => {
            state.status = loadingState.failed;
            state.error = action.error.message ?? null;
         });
   },
});

export default categoriesSlice.reducer;
