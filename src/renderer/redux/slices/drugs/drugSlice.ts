import {createAsyncThunk, createSlice} from "@reduxjs/toolkit";
import {IDrug} from "@src/types";
import api from "@lib/api";

export const fetchDrug = createAsyncThunk(
   "drug/fetchDrug",
   async (id: string) => {
      try {
         const response = await api.get<IDrug>(`drugs/${id}`);
         if (response.data) {
            return response.data;
         }
         return {}
      } catch (error) {
         console.log(error)
         return {}
      }
   },
);

const initialState: {
   drug: Partial<IDrug>,
   status: 'idle' | 'loading' | 'succeeded' | 'failed'
   error?: string | null
} = {
   drug: {},
   status: "idle",
   error: "",
};

const drugSlice = createSlice({
   name: "drugs",
   initialState,
   reducers: {
      createDrug: (state, action) => {

      }, updateDrug: (state, action) => {
      }
   },
   extraReducers: (builder) => {
      builder
         .addCase(fetchDrug.pending, (state) => {
            state.status = "loading";
         })
         .addCase(fetchDrug.fulfilled, (state, action) => {
            state.status = "succeeded";
            state.drug = action.payload;
         })
         .addCase(fetchDrug.rejected, (state, action) => {
            state.status = "failed";
            state.error = action.error.message ?? null;
         });
   },
});

export const {createDrug, updateDrug} = drugSlice.actions;

export default drugSlice.reducer;
