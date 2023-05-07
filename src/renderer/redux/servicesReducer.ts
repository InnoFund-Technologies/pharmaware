import { createSlice } from '@reduxjs/toolkit';
import database from '../../database/database';

const initialState = database.services;

export const servicesReducer = createSlice({
  name: 'services',
  initialState,
  reducers: {},
});

export default servicesReducer.reducer;
