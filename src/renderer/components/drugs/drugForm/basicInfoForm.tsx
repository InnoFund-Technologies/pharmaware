import React from 'react';
import {Grid, Paper, TextField} from '@mui/material';
import {DatePicker} from '@mui/x-date-pickers/DatePicker';
import dayjs from "dayjs";
import {IDrug} from "@src/types";
import CategoriesPicker from "@components/drugs/categoriesPicker";
import FormsPicker from "@components/drugs/formsPicker";
import ManufacturerPicker from "@components/drugs/manufacturerPicker";

interface BasicInfoFormProps {
   formData: IDrug | null;
   errors: Record<keyof IDrug, string> | undefined;
   isNewDrug: boolean;
   handleChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
   handleDateChange: (name: string) => (date: dayjs.Dayjs | null) => void;
   modifiedFields: Set<string>;
   originalData: Partial<IDrug> | null;
}

const BasicInfoForm: React.FC<BasicInfoFormProps> = (
   {
      formData,
      errors,
      isNewDrug,
      handleChange,
      handleDateChange,
      originalData
   }) => {
   const updateModifiedFields = (fieldName: string, value: any, originalValue: any) => {
      // This is a placeholder for the logic to update modified fields
      // In the actual implementation, this would be handled by the parent component
      console.log('Field modified:', fieldName, value, originalValue);
   };

   return (
      <Paper elevation={1} sx={{p: 2, mb: 3}}>
         <Grid container spacing={3}>
            {/* Row 1 */}
            <Grid size={{xs: 12, md: 6}}>
               <TextField
                  required
                  fullWidth
                  label="Trade Name"
                  name="tradeName"
                  value={formData?.tradeName ?? ''}
                  onChange={handleChange}
                  margin="normal"
                  error={!!errors?.tradeName}
                  helperText={errors?.tradeName}
               />
            </Grid>
            <Grid size={{xs: 12, md: 6}}>
               <TextField
                  required
                  fullWidth
                  label="Generic Name"
                  name="genericName"
                  value={formData?.genericName ?? ''}
                  onChange={handleChange}
                  margin="normal"
                  error={!!errors?.genericName}
                  helperText={errors?.genericName}
               />
            </Grid>

            {/* Row 2 */}
            <Grid size={{xs: 12, md: 6}}>
               <TextField
                  fullWidth
                  slotProps={{
                     input: {
                        readOnly: !isNewDrug
                     }
                  }}
                  label="Registration Number"
                  name="registrationNo"
                  value={formData?.registrationNo ?? ''}
                  onChange={isNewDrug ? handleChange : undefined}
                  margin="normal"
                  error={!!errors?.registrationNo}
                  helperText={errors?.registrationNo}
               />
            </Grid>
            <Grid size={{xs: 12, md: 6}}>
               <TextField
                  fullWidth
                  label="QR Code"
                  name="qrCode"
                  error={!!errors?.qrCode}
                  value={formData?.qrCode ?? ''}
                  onChange={handleChange}
                  margin="normal"
                  helperText={errors?.qrCode}
               />
            </Grid>

            {/* Row 3 */}
            <Grid size={{xs: 12, md: 6}}>
               <DatePicker
                  label="Date Registered"
                  value={formData?.dateRegistered ? dayjs(formData.dateRegistered) : null}
                  onChange={handleDateChange('dateRegistered')}
                  slotProps={{
                     textField: {
                        fullWidth: true,
                        margin: 'normal',
                        error: !!errors?.dateRegistered,
                        helperText: errors?.dateRegistered
                     }
                  }}
               />
            </Grid>
            <Grid size={{xs: 12, md: 6}}>
               <DatePicker
                  label="Expiry Date"
                  value={formData?.expiryDate ? dayjs(formData.expiryDate) : null}
                  onChange={handleDateChange('expiryDate')}
                  slotProps={{
                     textField: {
                        fullWidth: true,
                        margin: 'normal',
                        error: !!errors?.expiryDate,
                        helperText: errors?.expiryDate
                     }
                  }}
               />
            </Grid>

            {/* Row 4 */}
            <Grid size={{xs: 12, md: 6}}>
               <CategoriesPicker
                  error={errors?.category}
                  value={formData?.categoryId}
                  onChange={(category) => {
                     // In the real component, this would update formData and track modifications
                     updateModifiedFields('categoryId', category?.id, originalData?.categoryId);
                  }}
               />
            </Grid>
            <Grid size={{xs: 12, md: 6}}>
               <FormsPicker
                  value={formData?.forms}
                  error={errors?.forms}
                  onChange={(forms) => {
                     // In the real component, this would update formData and track modifications
                     updateModifiedFields('forms', forms, originalData?.forms);
                  }}
               />
            </Grid>

            {/* Row 5 */}
            <Grid size={{xs: 12, md: 6}}>
               <TextField
                  fullWidth
                  label="Applicant Name"
                  name="applicantName"
                  error={!!errors?.applicantName}
                  value={formData?.applicantName ?? ''}
                  onChange={handleChange}
                  margin="normal"
                  helperText={errors?.applicantName}
               />
            </Grid>
            <Grid size={{xs: 12, md: 6}}>
               <TextField
                  fullWidth
                  label="Principal Name"
                  name="principalName"
                  error={!!errors?.principalName}
                  value={formData?.principalName ?? ''}
                  onChange={handleChange}
                  margin="normal"
                  helperText={errors?.principalName}
               />
            </Grid>

            {/* Row 6 */}
            <Grid size={{xs: 12}}>
               <ManufacturerPicker
                  value={formData?.manufacturers}
                  error={errors?.manufacturers}
                  onChange={(manufacturers) => {
                     // In the real component, this would update formData and track modifications
                     updateModifiedFields('manufacturers', manufacturers, originalData?.manufacturers);
                  }}
               />
            </Grid>
         </Grid>
      </Paper>
   );
};

export default BasicInfoForm;