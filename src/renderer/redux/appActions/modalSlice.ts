import {createSlice, PayloadAction} from "@reduxjs/toolkit";

// Define the possible modal types
const modalTypes = [
   'CREATE_DRUG',
   'CREATE_PATIENT',
   'VIEW_DRUG',
   'QUOTATION'
] as const;

// Infer the type of modalTypes
export type ModalType = typeof modalTypes[number];

// Define the state interface
interface ModalState {
   show: ModalType | null;
}

// Initial state
const initialState: ModalState = {
   show: null,
};

// Create the slice
const modalSlice = createSlice({
   name: "modal",
   initialState,
   reducers: {
      openModal(state, action: PayloadAction<ModalType>) {
         state.show = action.payload;
      },
      closeModal(state) {
         state.show = null;
      },
   },
});

// Export the actions
export const {openModal, closeModal} = modalSlice.actions;

// Export the reducer
export default modalSlice.reducer;