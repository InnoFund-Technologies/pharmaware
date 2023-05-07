import { createSlice } from '@reduxjs/toolkit';

const initialState = false;

export const globalSerachReducer = createSlice({
  name: 'global-search',
  initialState,
  reducers: {
    handleGlobalSearch: (state, { payload }) => !state === payload,
  },
});

export const { handleGlobalSearch } = globalSerachReducer.actions;

export default globalSerachReducer.reducer;
