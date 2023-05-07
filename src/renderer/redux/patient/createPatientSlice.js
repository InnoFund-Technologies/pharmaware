import { createSlice } from '@reduxjs/toolkit';

const initialState = {};

export const createPatientSlice = createSlice({
  name: 'new-patient',
  initialState,
  reducers: {
    createPatient: (state, action) => ({ ...state, ...action.payload }),
  },
});

export const { createPatient } = createPatientSlice.actions;

export default createPatientSlice.reducer;
