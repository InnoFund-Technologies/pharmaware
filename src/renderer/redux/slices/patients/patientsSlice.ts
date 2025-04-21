import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { IPatient } from '@src/types';
import api from '@lib/api';
import { loadingState } from '@redux/types';

interface SearchParams {
   limit?: number;
   cursor?: { id: number };
}

export const fetchPatients = createAsyncThunk(
   'patients/fetchPatients',
   async (params: SearchParams, { rejectWithValue }) => {
      const searchParams = new URLSearchParams({
         limit: `${params?.limit ?? '10'}`,
         ...(params.cursor && { cursor: `${params.cursor.id}` })
      });

      const response = await api.get(`patients?${searchParams.toString()}`);

      if (!response.ok) {
         return rejectWithValue('Failed to fetch patients');
      }

      return response.json();
   }
);

interface PatientsState {
   patients: IPatient[];
   status: loadingState;
   error?: string | null;
   patientIds: Record<string, true>;
   pagination: {
      limit: number;
      total: number;
      nextCursor?: { id: number };
      hasMore: boolean;
   };
}

const initialState: PatientsState = {
   patients: [],
   status: loadingState.idle,
   patientIds: {},
   error: null,
   pagination: {
      limit: 10,
      total: 0,
      hasMore: true,
   },
};

const patientsSlice = createSlice({
   name: 'patients',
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
         state.patients.push(...newPatients);
      },
      resetPatients: (state) => {
         state.patients = [];
         state.patientIds = {};
         state.pagination.nextCursor = undefined;
         state.pagination.hasMore = true;
         state.pagination.total = 0; // Reset total
         state.status = loadingState.idle;
      },
   },
   extraReducers: (builder) => {
      builder
         .addCase(fetchPatients.pending, (state) => {
            state.status = loadingState.loading;
         })
         .addCase(fetchPatients.fulfilled, (state, action) => {
            state.status = loadingState.succeeded;
            const newPatients = action.payload.data || [];
            const uniquePatients = newPatients.filter((patient: IPatient) => {
               const id = `${patient.id}`;
               if (state.patientIds[id]) return false;
               state.patientIds[id] = true;
               return true;
            });
            state.patients.push(...uniquePatients);

            state.pagination = {
               limit: action.payload.pagination.limit,
               total: action.payload.pagination.total ?? state.pagination.total, // Fallback to current total
               nextCursor: action.payload.pagination.nextCursor,
               hasMore: !!action.payload.pagination.nextCursor,
            };

            // Debug log
            console.log('Patients updated:', {
               patientCount: state.patients.length,
               total: state.pagination.total,
               hasMore: state.pagination.hasMore,
               nextCursor: state.pagination.nextCursor,
            });
         })
         .addCase(fetchPatients.rejected, (state, action) => {
            state.status = loadingState.failed;
            state.error = action.error.message ?? null;
            console.error('Fetch patients failed:', action.error.message);
         });
   },
});

export const { addPatients, resetPatients } = patientsSlice.actions;
export default patientsSlice.reducer;