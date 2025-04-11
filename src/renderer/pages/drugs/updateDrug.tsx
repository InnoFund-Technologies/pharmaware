import React from 'react';
import {useAppDispatch, useAppSelector, useDispatchAction} from "@lib/redux-hooks";
import {createDrug, updateDrug} from "@redux/slices/drugs/drugSlice";
import {useNavigate, useParams} from "react-router-dom";
import DrugForm from "@components/drugs/drugForm";
import {IFormData} from "@components/drugs/types";
import {IDrug} from "@src/types";

interface Props {
   isModal?: boolean;
}

export default function EditDrug(props: Props) {
   const {isModal} = props
   const dispatch = useAppDispatch();
   const {closeModal} = useDispatchAction();
   const navigate = useNavigate();
   const {drugId} = useParams(); // Get from URL if editing

   // Get data from Redux store
   const {drug} = useAppSelector((state) => state.drug);
   const {categories} = useAppSelector((state) => state.categories);
   const {forms} = useAppSelector((state) => state.forms);
   const {manufacturers} = useAppSelector((state) => state.manufacturers);
   const {units} = useAppSelector((state) => state.units);


   const handleSubmit = async (formData: IFormData) => {
      const data = await dispatch(
         drugId ? updateDrug({id: +drugId, ...formData}) :
            createDrug(formData)).unwrap()

      return {
         status: data ? 200 : 400,
      };
   };

   const handleCancel = () => isModal ? closeModal() : navigate('/drugs');

   return (
      <DrugForm
         drug={drugId ? drug as IDrug : undefined}
         categories={categories}
         forms={forms}
         manufacturers={manufacturers}
         units={units}
         onSubmit={handleSubmit}
         onCancel={handleCancel}
      />
   );
}