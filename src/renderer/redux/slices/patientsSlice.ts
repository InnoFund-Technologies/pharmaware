import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { IPatient } from "@src/types";

export const fetchInventory = createAsyncThunk("patients/fetchpatients", async () => {
  const response = await fetch("http://localhost:3001/api/patients");
  return await response.json();
});

const initialState: {
  patients: IPatient[];
  status: 'idle'|'loading'|'succeeded'|'failed'
  error?: string | null
} = {
  patients: [],
  status: "idle", 
  error: "",
};

const patientsSlice = createSlice({
  name: "patients",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchInventory.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchInventory.fulfilled, (state, action: {payload: IPatient[]}) => {
        state.status = "succeeded";
        state.patients = action.payload;
      })
      .addCase(fetchInventory.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message ?? null;
      });
  },
});

export default patientsSlice.reducer;
