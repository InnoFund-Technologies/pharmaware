import * as React from 'react';
import {FormEvent, useState} from 'react';
import {Box, Grid, Paper, Typography} from '@mui/material';
import {IDrug, IDrugPrice, IDrugStrength, IUnit} from "@src/types";
import DrugHeader from "@components/drugs/drugForm/drugHeader";
import SpecificationsForm from "@components/drugs/drugForm/specificationsForm";
import BasicInfoForm from "@components/drugs/drugForm/basicInfoForm";
import {useSnackbar} from "@components/ui/snackbar";
import TabsWithNavigation, {TabPanel} from "@components/drugs/drugForm/tabsWithNavigation";
import {StrengthsTab} from "@components/drugs/drugForm/strengthsTab";
import {PricesTab} from "@components/drugs/drugForm/pricesTab";

interface DrugEditFormProps {
   drug: Partial<IDrug> | null;
   units: IUnit[];
   onSubmit: (drug: Partial<IDrug>) => Promise<{ status: number }>;
   onCancel: () => void;
}

export default function DrugForm(
   {
      drug,
      units,
      onSubmit,
      onCancel
   }: DrugEditFormProps) {
   const isNewDrug = !drug;
   const snackbar = useSnackbar();

   const [formData, setFormData] = useState<IDrug | null>({...drug} as IDrug);
   const [originalData, setOriginalData] = useState<IDrug | null>(drug ? {...drug} as IDrug : null);
   const [modifiedFields, setModifiedFields] = useState<Set<string>>(new Set());
   const [errors, setErrors] = useState<Record<keyof IDrug, string>>()
   const [isStrengthsModified, setIsStrengthsModified] = useState(false);
   const [strength, setStrengths] = useState<IDrugStrength[]>(drug?.strength || []);
   const [prices, setPrices] = useState<IDrugPrice[]>(drug?.prices || []);
   const [isPricesModified, setIsPricesModified] = useState(false);

   const showErrors = (error: { message?: string; details?: { message: string; field: string }[] }) => {
      snackbar.error(error.message ?? error.details?.[0]?.message ?? 'The drug could not be saved.');
      setErrors(error.details?.reduce((acc, detail) => ({
         ...acc,
         [detail.field]: detail.message,
      }), {} as Record<keyof IDrug, string>));
   };

   const submitNewDrug = ({forms, manufacturers, ...data}: IDrug) => {
      onSubmit({
         ...data,
         forms: forms?.map(({id}) => id),
         manufacturers: manufacturers?.map(({id}) => id),
         strengths: strength.map(({value, unitId, isPrimary, description}) => ({
            value,
            unitId,
            isPrimary,
            description: description ?? undefined,
         })),
      } as unknown as Partial<IDrug>)
         .then(() => {
            snackbar.success('Drug added successfully.');
            onCancel();
         })
         .catch(showErrors);
   };

   // Submit form with only modified fields
   const handleSubmit = (e: FormEvent) => {
      e.preventDefault();

      if (!formData) return;

      if (isNewDrug) {
         submitNewDrug(formData);
         return;
      }

      // Create partial data object with only modified fields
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

      // For strength and prices - only include if modified
      if (isStrengthsModified) {
         updatedData.strength = strength as IDrugStrength[];
      }

      if (isPricesModified) {
         updatedData.prices = prices;
      }

      // Always include ID for updates
      if (!isNewDrug && drug?.id) {
         updatedData.id = drug.id;
      }

      // Only submit if there are changes
      if (isNewDrug || modifiedFields.size > 0 || isStrengthsModified || isPricesModified) {
         onSubmit(updatedData)
            .then(res => {
               if (res.status === 200) {
                  snackbar.success('Drug updated successfully.');
                  // Reset tracking on successful submit
                  if (!isNewDrug) {
                     setModifiedFields(new Set());
                     setIsStrengthsModified(false);
                     setIsPricesModified(false);

                     // Update original data with new values
                     setOriginalData({...formData});
                     // For new drug, clear form
                     clearForm();
                  }
               }
            })
            .catch(showErrors);
      } else {
         // No changes made
         snackbar.info('No changes detected, skipping submit');
      }
   };

   // Clear form function
   const clearForm = () => {
      setFormData(null);
      setOriginalData(null);
      setStrengths([]);
      setPrices([]);
      setModifiedFields(new Set());
      setIsStrengthsModified(false);
      setIsPricesModified(false);
      setErrors(undefined);
   };

   return (
      <Box component="form" onSubmit={handleSubmit}>
         {/* Drug Header with Action Buttons */}
         <DrugHeader
            drug={drug}
            isPricesModified={isPricesModified}
            isStrengthsModified={isStrengthsModified}
            modifiedFields={modifiedFields}
            onCancel={onCancel}
         />

         <Grid container spacing={4}>
            {/* Basic Information */}
            <Grid size={{xs: 12, md: 9}}>
               <BasicInfoForm
                  originalData={originalData}
                  formData={formData}
                  setFormData={setFormData}
                  setErrors={setErrors}
                  setModifiedFields={setModifiedFields}
                  errors={errors}
                  isNewDrug={isNewDrug}
               />
            </Grid>
            {/* Right Column */}
            <Grid size={{xs: 12, md: 3}}>
               <SpecificationsForm
                  formData={formData}
                  setFormData={setFormData}
                  originalData={originalData}
                  setModifiedFields={setModifiedFields}
               />
            </Grid>
            <Grid size={{xs: 12}}>
               {/* Tabs Section */}
               <TabsWithNavigation tabs={[{name: 'Strength', id: '1'}, {name: 'Prices', id: '2'}]}>
                  <TabPanel index={0}>
                     <StrengthsTab
                        strengths={strength}
                        setStrengths={setStrengths}
                        units={units}
                        isStrengthsModified={isStrengthsModified}/>
                  </TabPanel>
                  <TabPanel index={1}>
                     <PricesTab
                        prices={prices}
                        setPrices={setPrices}
                        strengths={strength}
                        units={units}
                        formData={formData} drug={drug}/>
                  </TabPanel>
               </TabsWithNavigation>
            </Grid>
         </Grid>

         {/* Debug information - can be removed in production */}
         {!isNewDrug && (
            <Paper elevation={1} sx={{mt: 3, p: 2, display: 'none'}}>  {/* Set display to 'block' for debugging */}
               <Typography variant="h6">Modified Fields</Typography>
               <Typography variant="body2">
                  {Array.from(modifiedFields).join(', ') || 'No fields modified'}
               </Typography>
               <Typography variant="body2" mt={1}>
                  Strengths modified: {isStrengthsModified ? 'Yes' : 'No'}
               </Typography>
               <Typography variant="body2">
                  Prices modified: {isPricesModified ? 'Yes' : 'No'}
               </Typography>
            </Paper>
         )}
      </Box>
   );
}