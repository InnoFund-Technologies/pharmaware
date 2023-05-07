import { createSlice } from '@reduxjs/toolkit';

const initialState: { scripts: string[] } = {
  scripts: [],
};

export const suspendedRxSlice = createSlice({
  name: 'suspended-rx',
  initialState,
  reducers: {},
});

export default suspendedRxSlice.reducer;
