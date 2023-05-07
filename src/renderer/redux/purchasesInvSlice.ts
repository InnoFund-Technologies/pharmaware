import { createSlice } from '@reduxjs/toolkit';
import database from '../../database/database';

const initialState: {
  invoices: {
    customer: string;
    email: string;
    status: string;
    id: string;
    amount: string;
    date: string;
  }[];
} = {
  invoices: database.purchasesInv,
};

const purchasesInvSlice = createSlice({
  name: 'purchases-invoice',
  initialState,
  reducers: {},
});

export default purchasesInvSlice.reducer;
