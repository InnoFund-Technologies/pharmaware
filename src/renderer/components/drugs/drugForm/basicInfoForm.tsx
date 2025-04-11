import {ChangeEvent, Dispatch, SetStateAction} from 'react';
import {Grid, Paper, TextField} from '@mui/material';
import {DatePicker} from '@mui/x-date-pickers/DatePicker';
import {IDrug} from '@src/types';
import CategoriesPicker from '@components/drugs/categoriesPicker';
import ManufacturerPicker from '@components/drugs/manufacturerPicker';
import FormsPicker from '@components/drugs/formsPicker';
import dayjs from 'dayjs';

interface Props {
   formData: IDrug | null;
   errors: Record<keyof IDrug, string> | null;
   isNewDrug: boolean;
   originalData: IDrug | null;
   setFormData: Dispatch<SetStateAction<IDrug | null>>;
   setErrors: Dispatch<SetStateAction<Record<keyof IDrug, string> | null>>;
   setModifiedFields: Dispatch<SetStateAction<Set<string>>>;
   setSubmitError: (error: string) => void;
}

export default function BasicInfoForm(
   {
      formData,
      errors,
      isNewDrug,
      originalData,
      setFormData,
      setErrors,
      setModifiedFields,
      setSubmitError,
   }: Props) {
   const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const {name, value} = e.target;
      setFormData(formData && {...formData, [name]: value});
      if (originalData && originalData[name as keyof IDrug] !== value) {
         setModifiedFields((prev) => new Set(prev).add(name));
      } else {
         setModifiedFields((prev) => {
            const updated = new Set(prev);
            updated.delete(name);
            return updated;
         });
      }
      setErrors((prev) => prev && {...prev, [name]: ''});
      setSubmitError('');
   };

   const handleDateChange = (name: string) => (date: dayjs.Dayjs | null) => {
      if (date) {
         setFormData((prev) => prev && ({...prev, [name]: date}));
         const originalDate = originalData && originalData[name as keyof IDrug] as string;
         const originalIsoDate = originalDate ? dayjs(originalDate).format('YYYY-MM-DD') : null;
         const newIsoDate = date.format('YYYY-MM-DD');
         if (originalIsoDate !== newIsoDate) {
            setModifiedFields((prev) => new Set(prev).add(name));
         } else {
            setModifiedFields((prev) => {
               const updated = new Set(prev);
               updated.delete(name);
               return updated;
            });
         }
      }
   };

   return (
      <Paper elevation={1} sx={{p: 2, mb: 3}}>
         <Grid container spacing={3}>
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
            <Grid size={{xs: 12, md: 6}}>
               <TextField
                  fullWidth
                  slotProps={{input: {readOnly: !isNewDrug}}}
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
                  value={formData?.qrCode ?? ''}
                  onChange={handleChange}
                  margin="normal"
                  error={!!errors?.qrCode}
                  helperText={errors?.qrCode}
               />
            </Grid>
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
                        helperText: errors?.dateRegistered,
                     },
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
                        helperText: errors?.expiryDate,
                     },
                  }}
               />
            </Grid>
            <Grid size={{xs: 12, md: 6}}>
               <CategoriesPicker
                  error={errors?.category}
                  value={formData?.categoryId}
                  onChange={(category) => {
                     setFormData((prev) => prev && {...prev, categoryId: category?.id})
                     if (originalData && originalData.categoryId !== category?.id) {
                        setModifiedFields((prev) => new Set(prev).add('categoryId'));
                     } else {
                        setModifiedFields((prev) => {
                           const updated = new Set(prev);
                           updated.delete('categoryId');
                           return updated;
                        });
                     }
                  }}
               />
            </Grid>
            <Grid size={{xs: 12, md: 6}}>
               <FormsPicker
                  value={formData?.forms}
                  error={errors?.forms}
                  onChange={(forms) => {
                     setFormData((prev) => prev && {...prev, forms})

                     const originalForms = originalData?.forms || [];
                     const formsChanged =
                        forms.length !== originalForms.length ||
                        forms.some((form) => !originalForms.find((of) => of.id === form.id));
                     if (formsChanged) {
                        setModifiedFields((prev) => new Set(prev).add('forms'));
                     } else {
                        setModifiedFields((prev) => {
                           const updated = new Set(prev);
                           updated.delete('forms');
                           return updated;
                        });
                     }
                  }}
               />
            </Grid>
            <Grid size={{xs: 12, md: 6}}>
               <TextField
                  fullWidth
                  label="Applicant Name"
                  name="applicantName"
                  value={formData?.applicantName ?? ''}
                  onChange={handleChange}
                  margin="normal"
                  error={!!errors?.applicantName}
                  helperText={errors?.applicantName}
               />
            </Grid>
            <Grid size={{xs: 12, md: 6}}>
               <TextField
                  fullWidth
                  label="Principal Name"
                  name="principalName"
                  value={formData?.principalName ?? ''}
                  onChange={handleChange}
                  margin="normal"
                  error={!!errors?.principalName}
                  helperText={errors?.principalName}
               />
            </Grid>
            <Grid size={{xs: 12}}>
               <ManufacturerPicker
                  value={formData?.manufacturers}
                  error={errors?.manufacturers}
                  onChange={(manufacturers) => {
                     setFormData((prev) => prev && {...prev, manufacturers})
                     const originalManufacturers = originalData?.manufacturers || [];
                     const manufacturersChanged =
                        manufacturers.length !== originalManufacturers.length ||
                        manufacturers.some((m) => !originalManufacturers.find((om) => om.id === m.id));
                     if (manufacturersChanged) {
                        setModifiedFields((prev) => new Set(prev).add('manufacturers'));
                     } else {
                        setModifiedFields((prev) => {
                           const updated = new Set(prev);
                           updated.delete('manufacturers');
                           return updated;
                        });
                     }
                  }}
               />
            </Grid>
         </Grid>
      </Paper>
   );
}