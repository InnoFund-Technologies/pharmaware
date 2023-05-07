import { createSlice } from '@reduxjs/toolkit';
import database from '../../database/database';
import { IDrug } from './drugsReducer';

export interface Sale {
  id: number;
  date: string;
  rx: number;
  patientID: number;
  rpts: number;
  name: string;
  operator: string;
  status: string;
  tender: string;
  drugs: Drug[];
}

const initialState = database.sales;

export const salesReducer = createSlice({
  name: 'sales',
  initialState,
  reducers: {},
});

export default salesReducer.reducer;
