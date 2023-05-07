/* eslint-disable no-param-reassign */
import { createSlice } from '@reduxjs/toolkit';
import database from '../../database/database';

type OperatorsState = {
  id: string;
  name: string;
  position: string;
};

const initialState: OperatorsState[] = database.operators;

export const operatorsSlice = createSlice({
  name: 'operators',
  initialState,
  reducers: {},
});

export default operatorsSlice.reducer;
