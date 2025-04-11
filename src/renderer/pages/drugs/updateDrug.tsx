import React from 'react';
import {useAppDispatch, useAppSelector, useDispatchAction} from "@lib/redux-hooks";
import {createDrug, updateDrug} from "@redux/slices/drugs/drugSlice";
import {useNavigate} from "react-router-dom";
import DrugForm from "@components/drugs/drugForm";
import {IFormData} from "@components/drugs/types";

interface Props {
   isModal?: boolean;
}

export default function UpdateDrug(props: Props) {
   const {isModal} = props
   const dispatch = useAppDispatch();
   const {closeModal} = useDispatchAction();
   const navigate = useNavigate();

   // Get data from Redux store
   const {drug} = useAppSelector((state) => state.drug);
   const {units} = useAppSelector((state) => state.units);


   const handleSubmit = async (formData: IFormData) => {
      const data = await dispatch(
         drug ? updateDrug({id: drug.id, ...formData}) :
            createDrug(formData)
      ).unwrap()

      return {
         status: data ? 200 : 400,
      };
   };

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