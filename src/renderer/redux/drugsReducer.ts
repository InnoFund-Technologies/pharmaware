import { createSlice } from '@reduxjs/toolkit';
import database from '../../database/database';
import {IDrug} from "../interface";

const initialState: IDrug[] = database.drugs;

export const drugsReducer = createSlice({
  name: 'drugs',
  initialState,
  reducers: {},
});

export default drugsReducer.reducer;
