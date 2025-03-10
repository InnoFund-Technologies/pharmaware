import {createAsyncThunk, createSlice} from "@reduxjs/toolkit";
import {IDrug} from "@src/types";
import api from "@lib/api";
import {IFormData} from "@components/drugs/types";

export const fetchDrug = createAsyncThunk(
   "drug/fetchDrug",
   async (id: string) => {
      try {
         const response = await api.get(`drugs/${id}`);
         return response.json()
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
         const response = await api.post(`drug/${id}`, drug)
         return response.json()
      } catch (error) {
         console.error(error);
         return rejectWithValue(error);
      }
   },
);

const initialState: {
   drug: Partial<IDrug>,
   status: 'idle' | 'loading' | 'succeeded' | 'failed'
   error?: string | null
} = {
   drug: {},
   status: "idle",
   error: "",
};

const drugSlice = createSlice({
   name: "drugs",
   initialState,
   reducers: {},
   extraReducers: (builder) => {
      builder
         .addCase(fetchDrug.pending, (state) => {
            state.status = "loading";
         })
         .addCase(fetchDrug.fulfilled, (state, action) => {
            state.status = "succeeded";
            state.drug = action.payload;
         })
         .addCase(fetchDrug.rejected, (state, action) => {
            state.status = "failed";
            state.error = action.error ? JSON.stringify(action.error) : null;
         });

      builder
         .addCase(createDrug.pending, (state) => {
            state.status = 'loading'
         })
         .addCase(createDrug.fulfilled, (state, action) => {
            state.status = "succeeded";
            state.drug = action.payload;
         })
         .addCase(createDrug.rejected, (state, action) => {
            state.status = "failed";
            state.error = action.error ? JSON.stringify(action.error) : null;
         });
   },
});

export default drugSlice.reducer;
