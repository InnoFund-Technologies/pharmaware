import {useAppDispatch} from "@lib/redux-hooks";
import {closeModal, ModalType, openModal} from "@redux/appActions/modalSlice";

export const useDispatchAction = () => {
   const dispatch = useAppDispatch();

   return {
      openModal: (modal: ModalType) => dispatch(openModal(modal)),
      closeModal: () => dispatch(closeModal())
   }

}