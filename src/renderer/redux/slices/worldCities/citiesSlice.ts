import {createAsyncThunk, createSlice, PayloadAction} from "@reduxjs/toolkit";
import {ICity} from "@src/types";
import api from "@lib/api";
import {loadingState} from "@redux/types";

interface ActionState {
   cities: ICity[];
   status: loadingState
   error: null | string
   selectedCity: null | ICity;
}

interface SearchParams {
   query?: string;
   countryIso2?: string;
   limit?: number;
}


export const fetchCities = createAsyncThunk(
   "cities/fetchCities",
   async (countryIso2: string) => {
      const response = await api.get(`world-cities/cities?countryIso2=${countryIso2}`);
      return response.json()
   }
);

export const searchCities = createAsyncThunk(
   'cities/search',
   async (params: SearchParams, {rejectWithValue}) => {
      const {query, countryIso2, limit = 10} = params;

      const searchParams = new URLSearchParams({
         limit: limit.toString()
      });

      if (query) {
         searchParams.append('query', query);
      }

      if (countryIso2) {
         searchParams.append('countryIso2', countryIso2);
      }

      const response = await api.get(`world-cities/cities?${searchParams.toString()}`);

      if (!response.ok) {
         return rejectWithValue('Failed to fetch cities');
      }

      return await response.json();
   }
);

const initialState: ActionState = {
   status: loadingState.idle,
   cities: [],
   error: null,
   selectedCity: null,
};

export const citiesSlice = createSlice({
   name: "cities",
   initialState,
   reducers: {
      selectCity: (state, action: PayloadAction<ICity>) => {
         state.selectedCity = action.payload;
      },
      clearSelectedCity: (state) => {
         state.selectedCity = null;
      },
      addCities: (state, action: PayloadAction<ICity[]>) => {
         state.cities = action.payload;
      },
      clearCities: (state) => {
         state.cities = []
         state.status = loadingState.idle
      }
   },
   extraReducers: (builder) => {
      builder.addCase(fetchCities.pending, (state) => {
         state.status = loadingState.loading;
      }).addCase(fetchCities.fulfilled, (state, action) => {
         state.status = loadingState.succeeded
         state.cities = action.payload
      }).addCase(fetchCities.rejected, (state) => {
         state.status = loadingState.failed
      })

      builder
         .addCase(searchCities.pending, (state) => {
            state.status = loadingState.loading;
            state.error = null;
         })
         .addCase(searchCities.fulfilled, (state, action: PayloadAction<ICity[]>) => {
            state.status = loadingState.succeeded;
            state.cities = action.payload;
         })
         .addCase(searchCities.rejected, (state, action) => {
            state.status = loadingState.failed;
            state.error = action.payload as string;
         });
   }
});

export const {addCities, clearCities, selectCity, clearSelectedCity} = citiesSlice.actions;

export default citiesSlice.reducer;
