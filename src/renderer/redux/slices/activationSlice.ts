import { createSlice, PayloadAction } from "@reduxjs/toolkit";

// Define a type for the slice state

// Define the initial state using that type
const initialState: { status: boolean } = {
  status: true,
};

export const activationSlice = createSlice({
  name: "activation",
  initialState,
  reducers: {
    activateSystem: (
      state: { status: boolean },
      action: PayloadAction<boolean>
    ) => {
      state.status = action.payload;
    },
  },
});

export const { activateSystem } = activationSlice.actions;

export default activationSlice.reducer;
