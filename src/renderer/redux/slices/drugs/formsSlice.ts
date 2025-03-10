import {createAsyncThunk, createSlice} from "@reduxjs/toolkit";
import {IDrugForm} from "@src/types";
import api from "@lib/api";

export const fetchForms = createAsyncThunk(
   "forms/fetchForms",
   async () => {
      try {
         const response = await api.get<IDrugForm[]>("drugs/forms");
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
   forms: IDrugForm[] | [];
   status: 'idle' | 'loading' | 'succeeded' | 'failed'
   error?: string | null
} = {
   forms: [],
   status: "idle",
   error: "",
};

const formsSlice = createSlice({
   name: "drug-forms",
   initialState,
   reducers: {},
   extraReducers: (builder) => {
      builder
         .addCase(fetchForms.pending, (state) => {
            state.status = "loading";
         })
         .addCase(fetchForms.fulfilled, (state, action) => {
            state.status = "succeeded";
            state.forms = action.payload;
         })
         .addCase(fetchForms.rejected, (state, action) => {
            state.status = "failed";
            state.error = action.error.message ?? null;
         });
   },
});

export default formsSlice.reducer;
