import {createAsyncThunk, createSlice, Draft, PayloadAction} from "@reduxjs/toolkit";
import {IDrug} from "@src/types";
import api from "@lib/api";
import {IFormData} from "@components/drugs/types";
import {loadingState} from "@redux/types";

export const fetchDrug = createAsyncThunk(
   "drug/fetchDrug",
   async (id: number) => {
      try {
         const response = await api.get(`drugs/${id}`);
         return await response.json()
      } catch (error) {
         throw new Error(JSON.stringify(error));
      }
   },
);

export const createDrug = createAsyncThunk(
   "drug/createDrug",
   async (drug: IFormData, {rejectWithValue}) => {
      try {
         const response = await api.post('drugs', drug);
         return response.json()
      } catch (error) {
         console.error(error);
         return rejectWithValue(error);
      }
   },
);

export const updateDrug = createAsyncThunk(
   "drug/updateDrug",
   async (data: Partial<IFormData>, {rejectWithValue}) => {
      const {id, ...drug} = data;
      try {
         const response = await api.patch(`drugs/${id}`, drug)
         return response.json()
      } catch (error) {
         console.error(error);
         return rejectWithValue(error);
      }
   },
);

const initialState: {
   drug: IDrug | null,
   status: loadingState;
   error?: string | null
} = {
   drug: null,
   status: loadingState.idle,
   error: "",
};

const drugSlice = createSlice({
   name: "drug",
   initialState,
   reducers: {
      editDrug: (state, action: PayloadAction<Partial<IDrug> | ((drug: Draft<IDrug>) => Draft<IDrug>)>) => {
         if (typeof action.payload === 'function') {
            if (state.drug) {
               state.drug = action.payload(state.drug);
            }
         } else {
            state.drug = action.payload as IDrug;
         }
      },
      clearDrug: (state) => {
         state.drug = initialState.drug
      }
   },
   extraReducers: (builder) => {
      builder
         .addCase(fetchDrug.pending, (state) => {
            state.status = loadingState.loading;
         })
         .addCase(fetchDrug.fulfilled, (state, action) => {
            state.status = loadingState.succeeded;
            state.drug = action.payload;
         })
         .addCase(fetchDrug.rejected, (state, action) => {
            state.status = loadingState.failed;
            state.error = action.error ? JSON.stringify(action.error) : null;
         });

      builder
         .addCase(createDrug.pending, (state) => {
            state.status = loadingState.loading;
         })
         .addCase(createDrug.fulfilled, (state, action) => {
            state.status = loadingState.succeeded;
            state.drug = action.payload;
         })
         .addCase(createDrug.rejected, (state, action) => {
            state.status = loadingState.failed;
            state.error = action.error ? JSON.stringify(action.error) : null;
         });
   },
});

export const {clearDrug, editDrug} = drugSlice.actions;

export default drugSlice.reducer;
