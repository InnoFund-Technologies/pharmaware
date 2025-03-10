import {createAsyncThunk, createSlice} from "@reduxjs/toolkit";
import {IUnit} from "@src/types";
import api from "@lib/api";

export const fetchUnits = createAsyncThunk(
   "units/fetchDrugUnits",
   async () => {
      try {
         const response = await api.get<IUnit[]>("drugs/units");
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
   units: IUnit[] | [];
   status: 'idle' | 'loading' | 'succeeded' | 'failed'
   error?: string | null
} = {
   units: [],
   status: "idle",
   error: "",
};

const unitsSlice = createSlice({
   name: "drug-units",
   initialState,
   reducers: {},
   extraReducers: (builder) => {
      builder
         .addCase(fetchUnits.pending, (state) => {
            state.status = "loading";
         })
         .addCase(fetchUnits.fulfilled, (state, action) => {
            state.status = "succeeded";
            state.units = action.payload;
         })
         .addCase(fetchUnits.rejected, (state, action) => {
            state.status = "failed";
            state.error = action.error.message ?? null;
         });
   },
});

export default unitsSlice.reducer;
