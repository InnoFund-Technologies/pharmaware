import {createAsyncThunk, createSlice} from "@reduxjs/toolkit";
import {IPhysician} from "@src/types";
import api from "@lib/api";
import {loadingState} from "@redux/types";

export const fetchPhysicians = createAsyncThunk(
   "physicians/fetchPhysicians",
   async () => {
      try {
         const response = await api.get(`patients/physicians`);
         return await response.json()
      } catch (error) {
         throw new Error(JSON.stringify(error));
      }
   },
);


const initialState: {
   physicians: IPhysician[] | [],
   status: loadingState;
   error?: string | null
} = {
   physicians: [],
   status: loadingState.idle,
   error: "",
};

const physiciansSlice = createSlice({
   name: "physicians",
   initialState,
   reducers: {},
   extraReducers: (builder) => {
      builder
         .addCase(fetchPhysicians.pending, (state) => {
            state.status = loadingState.loading;
         })
         .addCase(fetchPhysicians.fulfilled, (state, action) => {
            state.status = loadingState.succeeded;
            state.physicians = action.payload;
         })
         .addCase(fetchPhysicians.rejected, (state, action) => {
            state.status = loadingState.failed;
            state.error = action.error ? JSON.stringify(action.error) : null;
         });
   },
});


export default physiciansSlice.reducer;
