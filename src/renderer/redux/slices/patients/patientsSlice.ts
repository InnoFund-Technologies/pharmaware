import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import { IPatient } from "@src/types";
import api from "@lib/api";
import { loadingState } from "@redux/types";

interface SearchParams {
   limit?: number;
   page?: number;
}

export const fetchPatients = createAsyncThunk(
   "patients/fetchPatients",
   async (params: SearchParams, { rejectWithValue }) => {
      const searchParams = new URLSearchParams({
         limit: `${params?.limit ?? "10"}`,
         page: `${params?.page ?? "1"}`,
      });

      const response = await api.get(`patients?${searchParams.toString()}`);

      if (!response.ok) {
         return rejectWithValue("Failed to fetch patients");
      }

      return response.json();
   }
);

const initialState: {
   patients: IPatient[];
   status: loadingState;
   error?: string | null;
   patientIds: Record<string, true>;
   pagination: {
      page: number;
      limit: number;
      total: number;
   };
} = {
   patients: [],
   status: loadingState.idle,
   patientIds: {},
   error: "",
   pagination: {
      page: 1,
      limit: 10,
      total: 0,
   },
};

const patientsSlice = createSlice({
   name: "patients",
   initialState,
   reducers: {
      addPatients: (state, action: PayloadAction<IPatient | IPatient[]>) => {
         const patients = Array.isArray(action.payload) ? action.payload : [action.payload];
         const newPatients = patients.filter((patient) => {
            const id = `${patient.id}`;
            if (state.patientIds[id]) return false;
            state.patientIds[id] = true;
            return true;
         });
         state.patients = [...state.patients, ...newPatients];
      },
   },
   extraReducers: (builder) => {
      builder
         .addCase(fetchPatients.pending, (state) => {
            state.status = loadingState.loading;
         })
         .addCase(fetchPatients.fulfilled, (state, action) => {
            state.status = loadingState.succeeded;
            const newPatients = action.payload.data || action.payload;
            const uniquePatients = newPatients.filter((patient: IPatient) => {
               const id = `${patient.id}`;
               if (state.patientIds[id]) return false; // Already exists
               state.patientIds[id] = true;
               return true;
            });
            state.patients = [...state.patients, ...uniquePatients];

            if (action.payload.pagination) {
               state.pagination = {
                  page: action.payload.pagination.page,
                  limit: action.payload.pagination.limit,
                  total: action.payload.pagination.total,
               };
            }
         })
         .addCase(fetchPatients.rejected, (state, action) => {
            state.status = loadingState.failed;
            state.error = action.error.message ?? null;
         });
   },
});

export const { addPatients } = patientsSlice.actions;
export default patientsSlice.reducer;