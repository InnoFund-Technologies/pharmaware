import {createAsyncThunk, createSlice} from "@reduxjs/toolkit";
import {IPatient} from "@src/types";

export const fetchPatients = createAsyncThunk("patients/fetchPatients", async () => {
  const response = await fetch("http://localhost:3001/api/patients");
  return await response.json();
});

const initialState: {
  patients: IPatient[];
  status: 'idle' | 'loading' | 'succeeded' | 'failed'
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
      .addCase(fetchPatients.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchPatients.fulfilled, (state, action: { payload: IPatient[] }) => {
        state.status = "succeeded";
        state.patients = action.payload;
      })
      .addCase(fetchPatients.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message ?? null;
      });
  },
});

export default patientsSlice.reducer;
