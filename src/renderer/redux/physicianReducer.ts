/* eslint-disable no-param-reassign */
import { createSlice } from '@reduxjs/toolkit';
import database from '../../database/database';

const initialState = database.physicians;

export const drugReducer = createSlice({
  name: 'physician',
  initialState,
  reducers: {
    addPhysician: () => {},
    changePhysician: () => {},
    deletePhysician: () => {},
  },
});

export const { addPhysician, changePhysician, deletePhysician } =
  drugReducer.actions;

export default drugReducer.reducer;
