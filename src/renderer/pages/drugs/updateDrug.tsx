import React, {useCallback, useEffect} from 'react';
import {useAppDispatch, useAppSelector, useDispatchAction} from "@lib/redux-hooks";
import {createDrug, updateDrug} from "@redux/slices/drugs/drugSlice";
import {fetchDrugs} from "@redux/slices/drugs/drugsSlice";
import {fetchUnits} from "@redux/slices/drugs/unitsSlice";
import {useNavigate} from "react-router-dom";
import DrugForm from "@components/drugs/drugForm";
import {IFormData} from "@components/drugs/types";
import {IDrug} from "@src/types";

interface Props {
   isModal?: boolean;
   drug: IDrug | null;
}

export default function UpdateDrug(props: Props) {
   const {isModal, drug} = props
   const dispatch = useAppDispatch();
   const {closeModal} = useDispatchAction();
   const navigate = useNavigate();

   // Get data from Redux store
   const {units, status} = useAppSelector((state) => state.units);

   useEffect(() => {
      if (status === 'idle') dispatch(fetchUnits());
   }, [dispatch, status]);

   const handleSubmit = useCallback(async (formData: IFormData) => {
      const data = await dispatch(
         drug ? updateDrug({id: drug.id, ...formData}) :
            createDrug(formData)
      ).unwrap()

      dispatch(fetchDrugs());

      return {
         status: data ? 200 : 400,
         data
      };
   }, []);

   const handleCancel = () => isModal ? closeModal() : navigate('/drugs');

   return (
      <DrugForm
         drug={drug}
         units={units}
         onSubmit={handleSubmit}
         onCancel={handleCancel}
      />
   );
}