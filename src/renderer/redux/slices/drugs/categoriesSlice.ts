import {createAsyncThunk, createSlice} from "@reduxjs/toolkit";
import {IDrugCategory} from "@src/types";
import api from "@lib/api";

export const fetchCategories = createAsyncThunk(
   "categories/fetchCategories",
   async () => {
      try {
         const response = await api.get<IDrugCategory[]>("drugs/categories");
         if (response.data) {
            return response.data;
         }
         return []
      } catch (error) {
         console.log(error)
         return []
      }
   },
);

const initialState: {
   categories: IDrugCategory[] | [];
   status: 'idle' | 'loading' | 'succeeded' | 'failed'
   error?: string | null
} = {
   categories: [],
   status: "idle",
   error: "",
};

const categoriesSlice = createSlice({
   name: "drug-categories",
   initialState,
   reducers: {},
   extraReducers: (builder) => {
      builder
         .addCase(fetchCategories.pending, (state) => {
            state.status = "loading";
         })
         .addCase(fetchCategories.fulfilled, (state, action) => {
            state.status = "succeeded";
            state.categories = action.payload;
         })
         .addCase(fetchCategories.rejected, (state, action) => {
            state.status = "failed";
            state.error = action.error.message ?? null;
         });
   },
});

export default categoriesSlice.reducer;
