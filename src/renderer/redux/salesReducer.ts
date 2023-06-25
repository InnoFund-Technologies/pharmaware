import { createSlice } from '@reduxjs/toolkit';
import database from '../../database/database';
import {IDrug} from "../interface";

export interface Sale {
  id: number;
  date: string;
  rx: number;
  patientID: number;
  repeats: number;
  name: string;
  operator: string;
  status: string;
  tender: string;
  drugs: IDrug[];
}

const initialState = database.sales;

export const salesReducer = createSlice({
  name: 'sales',
  initialState,
  reducers: {},
});

export default salesReducer.reducer;
