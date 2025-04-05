import React, {useEffect} from 'react';
import {useAppDispatch, useAppSelector, useDispatchAction} from "@lib/redux-hooks";
import {createDrug, fetchDrug, updateDrug} from "@redux/slices/drugs/drugSlice";
import {fetchCategories} from "@redux/slices/drugs/categoriesSlice";
import {fetchForms} from "@redux/slices/drugs/formsSlice";
import {fetchManufacturers} from "@redux/slices/drugs/manufacturersSlice";
import {fetchUnits} from "@redux/slices/drugs/unitsSlice";
import {useNavigate, useParams} from "react-router-dom";
import DrugEditForm from "@components/drugs/drugEditForm";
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

   // Fetch all necessary data
   useEffect(() => {
      if (drugId) {
         dispatch(fetchDrug(Number(drugId)));
      }
      dispatch(fetchCategories());
      dispatch(fetchForms());
      dispatch(fetchManufacturers());
      dispatch(fetchUnits());
   }, [dispatch, drugId]);

   const handleSubmit = async (formData: IFormData) => {
      const data = await dispatch(
         drugId ? updateDrug({id: +drugId, ...formData}) :
            createDrug(formData)).unwrap()
      console.log(data)
      return {
         status: data ? 200 : 400,
      };
   };

   const handleCancel = () => isModal ? closeModal() : navigate('/drugs');

   return (
      <DrugEditForm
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