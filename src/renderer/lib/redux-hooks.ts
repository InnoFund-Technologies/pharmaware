import {TypedUseSelectorHook, useDispatch, useSelector} from 'react-redux';
import type {AppDispatch, RootState} from '@redux/store';
import {closeModal, ModalType, openModal} from "@redux/appActions/modalSlice";
import {ICity, IDrug} from "@src/types";
import {clearDrug, editDrug} from "@redux/slices/drugs/drugSlice";
import {useMemo} from "react";
import {addCities, clearCities} from "@redux/slices/worldCities/citiesSlice";

export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;

export const useDispatchAction = () => {
   const dispatch = useAppDispatch();

   const actions = useMemo(() => ({
      openModal: (modal: ModalType) => dispatch(openModal(modal)),
      closeModal: () => dispatch(closeModal()),
      editDrug: (drug: Partial<IDrug> | ((drug: IDrug) => IDrug)) => dispatch(editDrug(drug)),
      clearDrug: () => dispatch(clearDrug()),
      clearCities: () => dispatch(clearCities()),
      addCities: (cities: ICity[]) => dispatch(addCities(cities)),
   }), [dispatch])

   return actions;
}