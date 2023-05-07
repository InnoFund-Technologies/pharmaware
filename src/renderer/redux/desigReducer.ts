import { createSlice } from '@reduxjs/toolkit';
import database from '../../database/database';

const initialState: { id: string; name: string }[] = database.designations;

export const desigReducer = createSlice({
  name: 'designations',
  initialState,
  reducers: {},
});

export default desigReducer.reducer;
