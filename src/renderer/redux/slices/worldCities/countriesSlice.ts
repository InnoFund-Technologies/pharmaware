import {createAsyncThunk, createSlice} from "@reduxjs/toolkit";
import {ICountry} from "@src/types";
import api from "@lib/api";
import {loadingState} from "@redux/types";

interface ActionState {
   countries: ICountry[];
   country: ICountry | null;
   countryStatus: loadingState
   countriesStatus: loadingState
}

const initialState: ActionState = {
   countryStatus: loadingState.idle,
   countriesStatus: loadingState.idle,
   countries: [],
   country: null
};

export const fetchCountries = createAsyncThunk(
   "countries/fetchCountries",
   async () => {
      const response = await api.get("world-cities/countries");
      return response.json()
   }
);

export const fetchCountry = createAsyncThunk(
   "countries/fetchCountry",
   async (ios: string) => {
      const response = await api.get(`world-cities/countries/${ios}`);
      return response.json()
   }
);

export const countriesSlice = createSlice({
   name: "countries",
   initialState,
   reducers: {},
   extraReducers: (builder) => {
      builder.addCase(fetchCountries.pending, (state) => {
         state.countriesStatus = loadingState.loading;
      }).addCase(fetchCountries.fulfilled, (state, action) => {
         state.countriesStatus = loadingState.succeeded
         state.countries = action.payload
      }).addCase(fetchCountries.rejected, (state) => {
         state.countriesStatus = loadingState.failed
      })

      builder.addCase(fetchCountry.pending, (state) => {
         state.countryStatus = loadingState.loading;
      }).addCase(fetchCountry.fulfilled, (state, action) => {
         state.countryStatus = loadingState.succeeded
         state.countries = action.payload
      }).addCase(fetchCountry.rejected, (state) => {
         state.countryStatus = loadingState.failed
      })
   }
});

export default countriesSlice.reducer;
