import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { IDrug } from '../drugsReducer';
import {drugInitialState} from "../../context/DispenseProvider";

export const addToDispenseSlice = createSlice({
  name: 'new-patient',
  initialState: drugInitialState,
  reducers: {
    addToDispense: (state, action: PayloadAction<Partial<Drug>>) => ({
      ...state,
      ...action.payload,
    }),
  },
});

export const { addToDispense } = addToDispenseSlice.actions;

export default addToDispenseSlice.reducer;
