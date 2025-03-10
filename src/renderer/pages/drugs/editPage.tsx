// In a parent component or page
import React, {useEffect} from 'react';
import {Container} from '@mui/material';
import {useAppDispatch, useAppSelector} from "@lib/redux-hooks";
import {createDrug, fetchDrug, updateDrug} from "@redux/slices/drugs/drugSlice";
import {fetchCategories} from "@redux/slices/drugs/categoriesSlice";
import {fetchForms} from "@redux/slices/drugs/formsSlice";
import {fetchManufacturers} from "@redux/slices/drugs/manufacturersSlice";
import {fetchUnits} from "@redux/slices/drugs/unitsSlice";
import {useNavigate, useParams} from "react-router-dom";
import DrugEditForm from "@components/drugs/drugEditForm";
import {IDrug} from "@src/types";

export default function EditDrugPage() {
   const dispatch = useAppDispatch();
   const navigate = useNavigate();
   const {drugId} = useParams(); // Get from URL if editing

   // Get data from Redux store
   const {drug} = useAppSelector((state) => state.drug);
   const { categories } = useAppSelector((state) => state.categories);
   const { forms } = useAppSelector((state) => state.forms);
   const { manufacturers } = useAppSelector((state) => state.manufacturers);
   const { units } = useAppSelector((state) => state.units);

   // Fetch all necessary data
   useEffect(() => {
      if (drugId) {
         dispatch(fetchDrug(drugId));
      }
      dispatch(fetchCategories());
      dispatch(fetchForms());
      dispatch(fetchManufacturers());
      dispatch(fetchUnits());
   }, [dispatch, drugId]);

   const handleSubmit = (formData) => {
      if (drugId) {
         dispatch(updateDrug({id: drugId, ...formData}));
      } else {
         dispatch(createDrug(formData));
      }
      // Navigate back to drugs list or to the detail view
      navigate('/drugs');
   };

   const handleCancel = () => {
      navigate('/drugs');
   };

   return (
      <Container>
         <DrugEditForm
            drug={drugId ? drug as IDrug : undefined}
            categories={categories}
            forms={forms}
            manufacturers={manufacturers}
            units={units}
            onSubmit={handleSubmit}
            onCancel={handleCancel}
         />
      </Container>
   );
}