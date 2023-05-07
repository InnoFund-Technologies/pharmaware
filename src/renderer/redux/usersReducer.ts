import { createSlice } from '@reduxjs/toolkit';
import database from '../../database/database';

const initialState = database.users;

export const usersReducer = createSlice({
  name: 'users',
  initialState,
  reducers: {},
});

export default usersReducer.reducer;
