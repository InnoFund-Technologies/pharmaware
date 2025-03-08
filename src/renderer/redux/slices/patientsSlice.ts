import {createAsyncThunk, createSlice} from "@reduxjs/toolkit";
import {IPatient} from "@src/types";
import api from "@lib/api";

export const fetchPatients = createAsyncThunk(
  "patients/fetchPatients",
  async () => {
    try {
      const response = await api.get<IPatient[]>("patients");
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
  patients: IPatient[] | [];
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
      .addCase(fetchPatients.fulfilled, (state, action) => {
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
