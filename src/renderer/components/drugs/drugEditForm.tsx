import React, {useEffect, useState} from 'react';
import {
   Alert,
   Autocomplete,
   Box,
   Button,
   Card,
   CardContent,
   Checkbox,
   Chip,
   Collapse,
   Divider,
   FormControlLabel,
   Grid2,
   IconButton,
   Paper,
   Stack,
   Switch,
   TextField,
   Typography
} from '@mui/material';
import {DatePicker} from '@mui/x-date-pickers/DatePicker';
import {Add, DeleteOutline} from '@mui/icons-material';
import {IDrug, IDrugCategory, IDrugForm, IDrugStrength, IManufacturer, IUnit} from "@src/types";
import dayjs from "dayjs";
import {IFormData} from "@components/drugs/types";

interface DrugEditFormProps {
   drug?: IDrug;
   categories: IDrugCategory[];
   forms: IDrugForm[];
   manufacturers: IManufacturer[];
   units: IUnit[];
   onSubmit: (drug: IFormData) => Promise<{ status: number }>;
   onCancel: () => void;
}

const initialFormData: IFormData = {
   strengths: [],
   tradeName: '',
   genericName: '',
   registrationNo: '',
   qrCode: '',
   dateRegistered: new Date(),
   expiryDate: new Date(new Date().setFullYear(new Date().getFullYear() + 2)), // Default 2 years from now
   quantity: 0,
   negativeDispense: false,
   hasPrePacks: false,
   applicantName: '',
   principalName: '',
   category: {
      name: '',
      code: '',
      description: '',
      id: -1,
      drugId: -1
   },
   formIds: [],
   manufacturerIds: [],
};

export default function DrugEditForm(
   {
      drug,
      categories,
      forms,
      manufacturers,
      units,
      onSubmit,
      onCancel
   }: DrugEditFormProps) {
   const isNewDrug = !drug;

   // Form state
   const [formData, setFormData] = useState<IFormData>(initialFormData);
   const [errors, setErrors] = useState<Record<keyof IDrug, string>>()
   const [submitError, setSubmitError] = useState('');

   // Strength state
   const [strengthList, setStrengthList] = useState<Partial<IDrugStrength>[]>([]);

   // Load existing drug data if editing
   useEffect(() => {
      if (drug) {
         setFormData({
            ...drug,
            category: drug.category,
            formIds: drug.forms?.map(f => f.id) || [],
            manufacturerIds: drug.manufacturers?.map(m => m.id) || []
         });

         if (drug.strength) {
            setStrengthList(drug.strength);
         }
      }
   }, [drug]);

   // Handle text field changes
   const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const {name, value} = e.target;
      setFormData(prev => ({...prev, [name]: value}));
      setErrors(prevState => prevState && ({...prevState, [name]: ''}));
      submitError && setSubmitError('')
   };

   // Handle number field changes
   const handleNumberChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const {name, value} = e.target;
      setFormData(prev => ({...prev, [name]: parseFloat(value)}));
   };

   // Handle switch/checkbox changes
   const handleSwitchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const {name, checked} = e.target;
      setFormData(prev => ({...prev, [name]: checked}));
   };

   // Handle date changes
   const handleDateChange = (name: string) => (date: dayjs.Dayjs | null) => {
      if (date) {
         setFormData(prev => ({...prev, [name]: date}));
      }
   };

   // Handle adding a new strength
   const addStrength = () => {
      setStrengthList(prev => [
         ...prev,
         {
            value: 0,
            unitId: units.length > 0 ? units[0].id : 0,
            isPrimary: prev.length === 0, // First one is primary by default
            description: ''
         }
      ]);
   };

   // Handle removing a strength
   const removeStrength = (index: number) => {
      setStrengthList(prev => {
         const newList = [...prev];
         newList.splice(index, 1);

         // If we removed the primary strength, make the first one primary (if any remain)
         if (prev[index]?.isPrimary && newList.length > 0) {
            newList[0] = {...newList[0], isPrimary: true};
         }

         return newList;
      });
   };

   // Handle changing a strength's primary status
   const handlePrimaryChange = (index: number) => {
      setStrengthList(prev => {
         return prev.map((strength, i) => ({
            ...strength,
            isPrimary: i === index
         }));
      });
   };

   // Handle updating a strength field
   const handleStrengthChange = (index: number, field: string, value: string | number) => {
      setStrengthList(prev => {
         const newList = [...prev];
         newList[index] = {...newList[index], [field]: field === 'value' ? parseFloat(value as string) : value};
         return newList;
      });
   };

   const clearForm = () => {
      setFormData(initialFormData);
      setStrengthList([])
   }

   // Submit form
   const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      onSubmit({
         ...formData,
         strengths: strengthList as IDrugStrength[]
      }).then(res => {
         if (res.status === 200) {
            clearForm()
         }
      }).catch((error) => {
         if (error.message) {
            setSubmitError(error.message);
         }
         setErrors(error.details?.reduce((acc: { [x: string]: string; }, error: {
            message: string;
            field: string
         }) => {
            acc[error.field] = error.message; // Map field to message
            return acc;
         }, {}));
      })
   };

   return (
      <form onSubmit={handleSubmit}>
         {
            submitError ?
               (
                  <Collapse in={Boolean(submitError)}>
                     <Alert sx={{mb: 2}} severity="error">{submitError}.</Alert>
                  </Collapse>
               ) : (
                  <Paper sx={{p: 3, bgcolor: '#1e2945', color: 'white', mb: 3}}>
                     <Typography variant="h6">
                        {isNewDrug ? 'Add New Drug' : `Edit Drug: ${drug?.tradeName}`}
                     </Typography>
                  </Paper>
               )
         }

         <Grid2 container spacing={3}>
            {/* Basic Information */}
            <Grid2 size={{xs: 6, md: 6}}>
               <Card variant="outlined" sx={{height: '100%'}}>
                  <CardContent>
                     <Typography variant="h6" gutterBottom>
                        Basic Information
                     </Typography>
                     <Divider sx={{my: 2}}/>

                     <Stack spacing={3}>
                        <TextField
                           required
                           fullWidth
                           error={!!errors?.tradeName}
                           helperText={errors?.tradeName}
                           label="Trade Name"
                           name="tradeName"
                           value={formData.tradeName || ''}
                           onChange={handleChange}
                        />

                        <TextField
                           required
                           fullWidth
                           error={!!errors?.genericName}
                           helperText={errors?.genericName}
                           label="Generic Name"
                           name="genericName"
                           value={formData.genericName || ''}
                           onChange={handleChange}
                        />

                        <TextField
                           required
                           fullWidth
                           error={!!errors?.registrationNo}
                           helperText={errors?.registrationNo}
                           label="Registration Number"
                           name="registrationNo"
                           value={formData.registrationNo || ''}
                           onChange={handleChange}
                        />

                        <TextField
                           fullWidth
                           error={!!errors?.qrCode}
                           helperText={errors?.qrCode}
                           label="QR Code"
                           name="qrCode"
                           value={formData.qrCode || ''}
                           onChange={handleChange}
                        />

                        <TextField
                           required
                           type="number"
                           fullWidth
                           error={!!errors?.quantity}
                           helperText={errors?.quantity}
                           label="Quantity"
                           name="quantity"
                           value={formData.quantity || ''}
                           onChange={handleNumberChange}
                        />

                        <Box>
                           <FormControlLabel
                              control={
                                 <Switch
                                    checked={formData.negativeDispense || false}
                                    onChange={handleSwitchChange}
                                    name="negativeDispense"
                                 />
                              }
                              label="Negative Dispense"
                           />
                        </Box>

                        <Box>
                           <FormControlLabel
                              control={
                                 <Switch
                                    checked={formData.hasPrePacks || false}
                                    onChange={handleSwitchChange}
                                    name="hasPrePacks"
                                 />
                              }
                              label="Has Pre-Packs"
                           />
                        </Box>
                     </Stack>
                  </CardContent>
               </Card>
            </Grid2>

            {/* Dates and Additional Info */}
            <Grid2 size={{xs: 6, md: 6}}>
               <Card variant="outlined" sx={{height: '100%'}}>
                  <CardContent>
                     <Typography variant="h6" gutterBottom>
                        Dates & Additional Information
                     </Typography>
                     <Divider sx={{my: 2}}/>

                     <Stack spacing={3}>
                        <DatePicker
                           label="Date Registered"
                           value={dayjs(formData.dateRegistered) || null}
                           onChange={handleDateChange('dateRegistered')}
                           slotProps={{textField: {fullWidth: true, required: true}}}
                        />

                        <DatePicker
                           label="Expiry Date"
                           value={dayjs(formData.expiryDate) || null}
                           onChange={handleDateChange('expiryDate')}
                           slotProps={{textField: {fullWidth: true, required: true}}}
                        />

                        <TextField
                           fullWidth
                           error={!!errors?.applicantName}
                           label="Applicant Name"
                           name="applicantName"
                           helperText={errors?.applicantName}
                           value={formData.applicantName || ''}
                           onChange={handleChange}
                        />

                        <TextField
                           fullWidth
                           error={!!errors?.principalName}
                           helperText={errors?.principalName}
                           label="Principal Name"
                           name="principalName"
                           value={formData.principalName || ''}
                           onChange={handleChange}
                        />
                     </Stack>
                  </CardContent>
               </Card>
            </Grid2>

            {/* Drug Categories & Forms */}
            <Grid2 size={{xs: 6, md: 6}}>
               <Card variant="outlined">
                  <CardContent>
                     <Typography variant="h6" gutterBottom>
                        Categories & Forms
                     </Typography>
                     <Divider sx={{my: 2}}/>

                     <Stack spacing={3}>
                        {/* Categories Autocomplete */}
                        <Autocomplete
                           options={categories}
                           autoHighlight
                           autoSelect
                           getOptionLabel={(option) => option.code}
                           value={drug?.category}
                           onChange={(_, newValue) => {
                              if (newValue) {
                                 setFormData(prev => ({
                                    ...prev,
                                    category: newValue,
                                 }));
                              }
                           }}
                           renderInput={(params) => (
                              <TextField
                                 {...params}
                                 error={!!errors?.category}
                                 label="Category"
                                 fullWidth
                              />
                           )}
                           renderTags={(value, getTagProps) =>
                              value.map((category, index) => (
                                 <Chip
                                    label={category.code}
                                    {...getTagProps({index})}
                                    key={category.id}
                                 />
                              ))
                           }
                        />

                        {/* Drug Forms Autocomplete */}
                        <Autocomplete
                           multiple
                           options={forms}
                           disableCloseOnSelect
                           getOptionLabel={(option) => option.name}
                           value={forms.filter(form => formData.formIds.includes(form.id))}
                           onChange={(_, newValue) => {
                              setFormData(prev => ({
                                 ...prev,
                                 formIds: newValue.map(form => form.id),
                              }));
                           }}
                           renderInput={(params) => (
                              <TextField
                                 {...params}
                                 error={!!errors?.forms}
                                 label="Drug Forms"
                                 fullWidth
                              />
                           )}
                           renderTags={(value, getTagProps) =>
                              value.map((form, index) => (
                                 <Chip
                                    label={form.code}
                                    {...getTagProps({index})}
                                    key={form.id}
                                 />
                              ))
                           }
                        />

                        {/* Manufacturers Autocomplete */}
                        <Autocomplete
                           multiple
                           options={manufacturers}
                           disableCloseOnSelect
                           getOptionLabel={(option) => option.name}
                           value={manufacturers.filter(manufacturer => formData.manufacturerIds.includes(manufacturer.id))}
                           onChange={(_, newValue) => {
                              setFormData(prev => ({
                                 ...prev,
                                 manufacturerIds: newValue.map(manufacturer => manufacturer.id),
                              }));
                           }}
                           renderInput={(params) => (
                              <TextField
                                 {...params}
                                 error={!!errors?.manufacturers}
                                 label="Manufacturers"
                                 fullWidth
                              />
                           )}
                           renderTags={(value, getTagProps) =>
                              value.map((manufacturer, index) => (
                                 <Chip
                                    label={manufacturer.name}
                                    {...getTagProps({index})}
                                    key={manufacturer.id}
                                 />
                              ))
                           }
                        />
                     </Stack>
                  </CardContent>
               </Card>
            </Grid2>

            {/* Drug Strengths */}
            <Grid2 size={{xs: 6, md: 6}}>
               <Card variant="outlined">
                  <CardContent>
                     <Box sx={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2}}>
                        <Typography variant="h6">
                           Drug Strengths
                        </Typography>
                        <Button
                           variant="outlined"
                           startIcon={<Add/>}
                           onClick={addStrength}
                        >
                           Add Strength
                        </Button>
                     </Box>
                     <Divider sx={{my: 2}}/>

                     {strengthList.length === 0 && (
                        <Typography variant="body2" color="text.secondary" sx={{textAlign: 'center', py: 2}}>
                           No strengths added. Click "Add Strength" to add one.
                        </Typography>
                     )}

                     {strengthList.map((strength, index) => (
                        <Paper
                           key={index}
                           variant="outlined"
                           sx={{
                              p: 2,
                              mb: 2,
                              bgcolor: strength.isPrimary ? 'rgba(25, 118, 210, 0.08)' : 'transparent',
                              borderColor: strength.isPrimary ? 'primary.dashboard' : 'divider'
                           }}
                        >
                           <Box sx={{
                              display: 'flex',
                              justifyContent: 'space-between',
                              alignItems: 'center',
                              mb: 1
                           }}>
                              <Typography variant="subtitle1">
                                 Strength #{index + 1}
                                 {strength.isPrimary && (
                                    <Chip
                                       label="Primary"
                                       color="primary"
                                       size="small"
                                       sx={{ml: 1}}
                                    />
                                 )}
                              </Typography>
                              <IconButton
                                 color="error"
                                 onClick={() => removeStrength(index)}
                              >
                                 <DeleteOutline/>
                              </IconButton>
                           </Box>

                           <Grid2 container spacing={2}>
                              <Grid2 size={{xs: 6}}>
                                 <TextField
                                    required
                                    fullWidth
                                    label="Value"
                                    type="number"
                                    value={strength.value || ''}
                                    onChange={(e) => handleStrengthChange(index, 'value', e.target.value)}
                                 />
                              </Grid2>
                              <Grid2 size={{xs: 6}}>
                                 <Autocomplete
                                    options={units}
                                    autoSelect
                                    autoHighlight
                                    getOptionLabel={(option) => option.name}
                                    onChange={(_, value) => value && handleStrengthChange(index, 'unitId', value.id)}
                                    fullWidth
                                    renderInput={(params) => <TextField {...params} label="Unit"/>}
                                 />
                              </Grid2>
                              <Grid2 size={{xs: 12}}>
                                 <TextField
                                    fullWidth
                                    label="Description"
                                    value={strength.description || ''}
                                    onChange={(e) => handleStrengthChange(index, 'description', e.target.value)}
                                 />
                              </Grid2>
                              <Grid2 size={{xs: 12}}>
                                 <FormControlLabel
                                    control={
                                       <Checkbox
                                          checked={strength.isPrimary}
                                          onChange={() => handlePrimaryChange(index)}
                                          color="primary"
                                       />
                                    }
                                    label="Set as Primary Strength"
                                 />
                              </Grid2>
                           </Grid2>
                        </Paper>
                     ))}
                  </CardContent>
               </Card>
            </Grid2>
         </Grid2>

         <Box sx={{mt: 3, display: 'flex', justifyContent: 'flex-end'}}>
            <Button variant="outlined" color="inherit" onClick={onCancel} sx={{mr: 2}}>
               Cancel
            </Button>
            <Button type="submit" variant="contained" color="primary">
               {isNewDrug ? 'Create Drug' : 'Update Drug'}
            </Button>
         </Box>
      </form>
   );
}