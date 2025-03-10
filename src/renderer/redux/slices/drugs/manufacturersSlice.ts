import {createAsyncThunk, createSlice} from "@reduxjs/toolkit";
import {IDrugForm} from "@src/types";
import api from "@lib/api";

export const fetchManufacturers = createAsyncThunk(
   "manufacturers/fetchManufacturers",
   async () => {
      try {
         const response = await api.get("drugs/manufacturers");
         return response.json()
      } catch (error) {
         console.error(error)
      }
   },
);

const initialState: {
   manufacturers: IDrugForm[] | [];
   status: 'idle' | 'loading' | 'succeeded' | 'failed'
   error?: string | null
} = {
   manufacturers: [],
   status: "idle",
   error: "",
};

const manufacturersSlice = createSlice({
   name: "drug-manufacturers",
   initialState,
   reducers: {},
   extraReducers: (builder) => {
      builder
         .addCase(fetchManufacturers.pending, (state) => {
            state.status = "loading";
         })
         .addCase(fetchManufacturers.fulfilled, (state, action) => {
            state.status = "succeeded";
            state.manufacturers = action.payload;
         })
         .addCase(fetchManufacturers.rejected, (state, action) => {
            state.status = "failed";
            state.error = action.error.message ?? null;
         });
   },
});

export default manufacturersSlice.reducer;
