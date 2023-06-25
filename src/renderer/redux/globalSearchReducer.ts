import { createSlice } from '@reduxjs/toolkit';

const initialState = false;

export const globalSearchReducer = createSlice({
  name: 'global-search',
  initialState,
  reducers: {
    handleGlobalSearch: (state) => !state,
  },
});

export const { handleGlobalSearch } = globalSearchReducer.actions;

export default globalSearchReducer.reducer;
