import { createSlice } from '@reduxjs/toolkit';
import database from '../../database/database';

const initialState = database.locums;

export const locumReducer = createSlice({
  name: 'locum',
  initialState,
  reducers: {},
});

export default locumReducer.reducer;
