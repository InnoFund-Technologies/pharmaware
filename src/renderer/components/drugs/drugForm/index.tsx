import * as React from 'react';
import {FormEvent, useEffect, useState} from 'react';
import {Alert, Box, Collapse, Grid} from '@mui/material';
import {IDrug, IDrugPrice, IDrugStrength, IUnit} from '@src/types';
import DrugHeader from './drugHeader';
import BasicInfoForm from './basicInfoForm';
import SpecificationsForm from './specificationsForm';
import TabsWithNavigation, {TabPanel} from './tabsWithNavigation';
import {StrengthsTab} from './strengthsTab';
import {PricesTab} from './pricesTab';
import {useSnackbar} from "@components/ui/Snackbar";

interface DrugEditFormProps {
   drug: Partial<IDrug> | null;
   units: IUnit[];
   onSubmit: (drug: Partial<IDrug>) => Promise<{ status: number }>;
   onCancel: () => void;
}

export default function DrugForm({drug, units, onSubmit, onCancel}: DrugEditFormProps) {
   const isNewDrug = !drug;
   const [formData, setFormData] = useState<IDrug | null>(drug ? {...drug} as IDrug : null);
   const [originalData, setOriginalData] = useState<IDrug | null>(drug ? {...drug} as IDrug : null);
   const [modifiedFields, setModifiedFields] = useState<Set<string>>(new Set());
   const [errors, setErrors] = useState<Record<keyof IDrug, string> | null>(null);
   const [submitError, setSubmitError] = useState('');
   const [strengths, setStrengths] = useState<IDrugStrength[]>(drug?.strength || []);
   const [originalStrengths, setOriginalStrengths] = useState<IDrugStrength[]>(drug?.strength || []);
   const [isStrengthsModified, setIsStrengthsModified] = useState(false);
   const [prices, setPrices] = useState<IDrugPrice[]>(drug?.prices || []);
   const [originalPrices, setOriginalPrices] = useState<IDrugPrice[]>(drug?.prices || []);
   const [isPricesModified, setIsPricesModified] = useState(false);
   const snackbar = useSnackbar()

   useEffect(() => {
      if (drug) {
         setFormData({...drug} as IDrug);
         setOriginalData({...drug} as IDrug);
         setStrengths(drug.strength || []);
         setOriginalStrengths(drug.strength || []);
         setPrices(drug.prices || []);
         setOriginalPrices(drug.prices || []);
      }
   }, [drug]);

   useEffect(() => {
      setIsStrengthsModified(JSON.stringify(strengths) !== JSON.stringify(originalStrengths));
   }, [strengths, originalStrengths]);

   useEffect(() => {
      setIsPricesModified(JSON.stringify(prices) !== JSON.stringify(originalPrices));
   }, [prices, originalPrices]);

   const handleSubmit = (e: FormEvent) => {
      e.preventDefault();
      if (!formData) return;

      let updatedData: IDrug = {} as IDrug;

      // For basic fields
      modifiedFields.forEach((field) => {
         const key = field as keyof IDrug;
         // Only add the field if it's defined in formData
         if (formData && key in formData) {
            switch (key) {
               case 'forms':
               case 'manufacturers':
                  updatedData = {
                     ...updatedData,
                     [key]:
                        formData[key]?.map((val: { id: number; }) => val.id) as unknown
                  };
                  break;
               default:
                  updatedData = {...updatedData, [key]: formData[key]};
            }
         }
      });

      if (isStrengthsModified) updatedData.strength = strengths;
      if (isPricesModified) updatedData.prices = prices;
      if (!isNewDrug && drug?.id) updatedData.id = drug.id;

      if (isNewDrug || modifiedFields.size > 0 || isStrengthsModified || isPricesModified) {
         onSubmit(updatedData)
            .then((res) => {
               if (res.status === 200) {
                  snackbar.success('Drug updated successfully.');
                  if (!isNewDrug) {
                     setModifiedFields(new Set());
                     setIsStrengthsModified(false);
                     setIsPricesModified(false);
                     setOriginalData({...formData});
                     setOriginalStrengths([...strengths]);
                     setOriginalPrices([...prices]);
                  } else {
                     setFormData(null);
                     setOriginalData(null);
                     setStrengths([]);
                     setOriginalStrengths([]);
                     setPrices([]);
                     setOriginalPrices([]);
                     setModifiedFields(new Set());
                     setIsStrengthsModified(false);
                     setIsPricesModified(false);
                     setErrors(null);
                     setSubmitError('');
                  }
               }
            })
            .catch((error) => {
               if (error.message) setSubmitError(error.message);
               setErrors(
                  error.details?.reduce(
                     (acc: { [x: string]: string }, error: { message: string; field: string }) => {
                        acc[error.field] = error.message;
                        return acc;
                     },
                     {}
                  )
               );
            });
      } else {
         setSubmitError('No changes detected');
      }
   };

   return (
      <Box component="form" onSubmit={handleSubmit}>
         <DrugHeader
            isNewDrug={isNewDrug}
            tradeName={drug?.tradeName}
            modifiedFields={modifiedFields}
            isStrengthsModified={isStrengthsModified}
            isPricesModified={isPricesModified}
            onCancel={onCancel}
         />
         {submitError && (
            <Collapse in={Boolean(submitError)}>
               <Alert sx={{mb: 2}} severity="error">
                  {submitError}.
               </Alert>
            </Collapse>
         )}
         <Grid container spacing={4}>
            <Grid size={{xs: 12, md: 9}}>
               <BasicInfoForm
                  formData={formData}
                  errors={errors}
                  isNewDrug={isNewDrug}
                  originalData={originalData}
                  setFormData={setFormData}
                  setErrors={setErrors}
                  setModifiedFields={setModifiedFields}
                  setSubmitError={setSubmitError}
               />
            </Grid>
            <Grid size={{xs: 12, md: 3}}>
               <SpecificationsForm
                  formData={formData}
                  originalData={originalData}
                  setFormData={setFormData}
                  setModifiedFields={setModifiedFields}
               />
            </Grid>
            <Grid size={{xs: 12}}>
               <TabsWithNavigation
                  tabs={[
                     {name: 'Strengths', id: 'strengths'},
                     {name: 'Prices', id: 'prices'},
                  ]}
               >
                  <TabPanel index={0}>
                     <StrengthsTab
                        strengths={strengths}
                        setStrengths={setStrengths}
                        units={units}
                        isStrengthsModified={isStrengthsModified}
                     />
                  </TabPanel>
                  <TabPanel index={1}>
                     <PricesTab
                        prices={prices}
                        setPrices={setPrices}
                        strengths={strengths}
                        units={units}
                        formData={formData}
                        drug={drug}
                     />
                  </TabPanel>
               </TabsWithNavigation>
            </Grid>
         </Grid>
      </Box>
   );
}