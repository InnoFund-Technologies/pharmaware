import {createAsyncThunk, createSlice} from "@reduxjs/toolkit";
import {IPatient} from "@src/types";
import api from "@lib/api";

export const fetchPatient = createAsyncThunk(
   "patient/fetchPatient",
   async (id: number) => {
      try {
         const response = await api.get(`patients/${id}`);
         return response.json()
      } catch (error) {
         throw new Error(JSON.stringify(error));
      }
   },
);

export const createPatient = createAsyncThunk(
   "patient/createPatient",
   async (patient: IPatient, {rejectWithValue}) => {
      try {
         const response = await api.post('patients', patient);
         return response.json()
      } catch (error) {
         console.error(error);
         return rejectWithValue(error);
      }
   },
);

export const updatePatient = createAsyncThunk(
   "patient/updatePatient",
   async (data: Partial<IPatient>, {rejectWithValue}) => {
      const {id, ...patient} = data;
      try {
         const response = await api.patch(`patients/${id}`, patient)
         return response.json()
      } catch (error) {
         console.error(error);
         return rejectWithValue(error);
      }
   },
);

const initialState: {
   patient: IPatient | null,
   status: 'idle' | 'loading' | 'succeeded' | 'failed'
   error?: string | null
} = {
   patient: null,
   status: "idle",
   error: "",
};

const patientSlice = createSlice({
   name: "patients",
   initialState,
   reducers: {},
   extraReducers: (builder) => {
      builder
         .addCase(fetchPatient.pending, (state) => {
            state.status = "loading";
         })
         .addCase(fetchPatient.fulfilled, (state, action) => {
            state.status = "succeeded";
            state.patient = action.payload;
         })
         .addCase(fetchPatient.rejected, (state, action) => {
            state.status = "failed";
            state.error = action.error ? JSON.stringify(action.error) : null;
         });

      builder
         .addCase(createPatient.pending, (state) => {
            state.status = 'loading'
         })
         .addCase(createPatient.fulfilled, (state, action) => {
            state.status = "succeeded";
            state.patient = action.payload;
         })
         .addCase(createPatient.rejected, (state, action) => {
            state.status = "failed";
            state.error = action.error ? JSON.stringify(action.error) : null;
         });
   },
});

export default patientSlice.reducer;
