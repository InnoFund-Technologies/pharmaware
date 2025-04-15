import {createSlice, PayloadAction} from "@reduxjs/toolkit";

export enum modalAction {
   CREATE_DRUG = 'CREATE_DRUG',
   CREATE_PATIENT = 'CREATE_PATIENT',
   VIEW_DRUG = 'VIEW_DRUG',
   QUOTATION = 'QUOTATION',
   VIEW_PATIENT = 'VIEW_PATIENT',
}

// Infer the type of modalTypes
export type ModalType = modalAction;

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