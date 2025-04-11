import {createAsyncThunk, createSlice} from "@reduxjs/toolkit";
import {IManufacturer} from "@src/types";
import api from "@lib/api";
import {loadingState} from "@redux/types";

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
   manufacturers: IManufacturer[] | [];
   status: loadingState;
   error?: string | null
} = {
   manufacturers: [],
   status: loadingState.idle,
   error: "",
};

const manufacturersSlice = createSlice({
   name: "manufacturers",
   initialState,
   reducers: {},
   extraReducers: (builder) => {
      builder
         .addCase(fetchManufacturers.pending, (state) => {
            state.status = loadingState.loading;
         })
         .addCase(fetchManufacturers.fulfilled, (state, action) => {
            state.status = loadingState.succeeded;
            state.manufacturers = action.payload;
         })
         .addCase(fetchManufacturers.rejected, (state, action) => {
            state.status = loadingState.failed;
            state.error = action.error.message ?? null;
         });
   },
});

export default manufacturersSlice.reducer;
