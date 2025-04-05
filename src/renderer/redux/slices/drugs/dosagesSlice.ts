import {createAsyncThunk, createSlice} from "@reduxjs/toolkit";
import api from "@lib/api";
import {fetchDrugs} from "@redux/slices/drugs/drugsSlice";
import {IDrugDosage} from "@src/types";

export const fetchDosages = createAsyncThunk(
   "dosages/fetchDosages",
   async () => {
      try {
         const response = await api.get("drugs/dosages");
         return response.json()
      } catch (error) {
         console.error(error)
      }
   },
);

// Define the initial state using that type
const initialState: {
   dosages: IDrugDosage[],
   status: 'idle' | 'loading' | 'succeeded' | 'failed',
   error?: string | null
} = {
   dosages: [],
   status: 'idle',
   error: null,
};

export const dosagesSlice = createSlice({
   name: "dosages",
   initialState,
   reducers: {},
   extraReducers: (builder) => {
      builder
         .addCase(fetchDrugs.pending, (state) => {
            state.status = "loading";
         })
         .addCase(fetchDrugs.fulfilled, (state, action) => {
            state.status = "succeeded";
            state.dosages = action.payload;
         })
         .addCase(fetchDrugs.rejected, (state, action) => {
            state.status = "failed";
            state.error = action.error.message ?? null;
         });
   },
});


export default dosagesSlice.reducer;
