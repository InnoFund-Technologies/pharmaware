import {createSlice, PayloadAction} from "@reduxjs/toolkit";

interface ModalState {
  show: string | null;
}

const initialState: ModalState = {
  show: null,
};

const modalSlice = createSlice({
  name: "modal",
  initialState,
  reducers: {
    openModal(state, action: PayloadAction<string>) {
      state.show = action.payload;
    },
    closeModal(state) {
      state.show = null;
    },
  },
});

export const {openModal, closeModal} = modalSlice.actions;

export default modalSlice.reducer;
