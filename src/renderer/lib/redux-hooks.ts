import { TypedUseSelectorHook, useDispatch, useSelector } from 'react-redux';
import type { RootState, AppDispatch } from '@redux/store';
import {closeModal, ModalType, openModal} from "@redux/appActions/modalSlice";

// Use throughout your app instead of plain `useDispatch` and `useSelector`
export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;

export const useDispatchAction = () => {
   const dispatch = useAppDispatch();

   return {
      openModal: (modal: ModalType) => dispatch(openModal(modal)),
      closeModal: () => dispatch(closeModal())
   }

}