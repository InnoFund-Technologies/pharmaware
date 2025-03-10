import React, {useEffect, useState} from 'react';
import {
   Box,
   Button,
   Card,
   CardContent,
   Checkbox,
   Chip,
   Divider,
   FormControl,
   FormControlLabel,
   Grid2,
   IconButton,
   InputLabel,
   MenuItem,
   OutlinedInput,
   Paper,
   Select,
   SelectChangeEvent,
   Stack,
   Switch,
   TextField,
   Typography
} from '@mui/material';
import {DatePicker} from '@mui/x-date-pickers/DatePicker';
import {LocalizationProvider} from '@mui/x-date-pickers/LocalizationProvider';
import {AdapterDateFns} from '@mui/x-date-pickers/AdapterDateFns';
import {Add, DeleteOutline} from '@mui/icons-material';
import {IDrug, IDrugCategory, IDrugForm, IDrugStrength, IManufacturer, IUnit} from "@src/types";

interface DrugEditFormProps {
   drug?: IDrug;
   categories: IDrugCategory[];
   forms: IDrugForm[];
   manufacturers: IManufacturer[];
   units: IUnit[];
   onSubmit: (drug: Partial<IDrug>) => void;
   onCancel: () => void;
}

interface IFormData extends Partial<IDrug> {
   categoryIds: number[];
   manufacturerIds: number[];
   formIds: number[];
}

const initialFormData: IFormData = {
   tradeName: '',
   genericName: '',
   registrationNo: '',
   qrCode: '',
   dateRegistered: new Date(),
   expiryDate: new Date(new Date().setFullYear(new Date().getFullYear() + 2)), // Default 2 years from now
   quantity: 0.0,
   negativeDispense: false,
   hasPrePacks: false,
   applicantName: '',
   principalName: '',
   categoryIds: [],
   formIds: [],
   manufacturerIds: [],
   strength: [] // Ensure this matches the type expected in IDrug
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

   // Strength state
   const [strengthList, setStrengthList] = useState<Partial<IDrugStrength>[]>([]);

   // Load existing drug data if editing
   useEffect(() => {
      if (drug) {
         setFormData({
            ...drug,
            categoryIds: drug.categories?.map(c => c.id) || [],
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
   const handleDateChange = (name: string) => (date: Date | null) => {
      if (date) {
         setFormData(prev => ({...prev, [name]: date}));
      }
   };

   // Handle multi-select changes
   const handleMultiSelectChange = (event: SelectChangeEvent<number[]>) => {
      const {name, value} = event.target;
      setFormData(prev => ({...prev, [name]: typeof value === 'string' ? value.split(',').map(Number) : value}));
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
   const handleStrengthChange = (index: number, field: string, value: any) => {
      setStrengthList(prev => {
         const newList = [...prev];
         newList[index] = {...newList[index], [field]: field === 'value' ? parseFloat(value) : value};
         return newList;
      });
   };

   // Submit form
   const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      onSubmit({
         ...formData,
         strength: strengthList
      });
   };

   return (
      <form onSubmit={handleSubmit}>
         <Paper sx={{p: 3, bgcolor: '#1e2945', color: 'white', mb: 3}}>
            <Typography variant="h6">
               {isNewDrug ? 'Add New Drug' : `Edit Drug: ${drug?.tradeName}`}
            </Typography>
         </Paper>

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
                           label="Trade Name"
                           name="tradeName"
                           value={formData.tradeName || ''}
                           onChange={handleChange}
                        />

                        <TextField
                           required
                           fullWidth
                           label="Generic Name"
                           name="genericName"
                           value={formData.genericName || ''}
                           onChange={handleChange}
                        />

                        <TextField
                           required
                           fullWidth
                           label="Registration Number"
                           name="registrationNo"
                           value={formData.registrationNo || ''}
                           onChange={handleChange}
                        />

                        <TextField
                           fullWidth
                           label="QR Code"
                           name="qrCode"
                           value={formData.qrCode || ''}
                           onChange={handleChange}
                        />

                        <TextField
                           required
                           type="number"
                           fullWidth
                           label="Quantity"
                           name="quantity"
                           value={formData.quantity || ''}
                           onChange={handleNumberChange}
                           inputProps={{step: 'any'}}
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
                        <LocalizationProvider dateAdapter={AdapterDateFns}>
                           <DatePicker
                              label="Date Registered"
                              value={formData.dateRegistered || null}
                              onChange={handleDateChange('dateRegistered')}
                              slotProps={{textField: {fullWidth: true, required: true}}}
                           />

                           <DatePicker
                              label="Expiry Date"
                              value={formData.expiryDate || null}
                              onChange={handleDateChange('expiryDate')}
                              slotProps={{textField: {fullWidth: true, required: true}}}
                           />
                        </LocalizationProvider>

                        <TextField
                           fullWidth
                           label="Applicant Name"
                           name="applicantName"
                           value={formData.applicantName || ''}
                           onChange={handleChange}
                        />

                        <TextField
                           fullWidth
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
                        <FormControl fullWidth>
                           <InputLabel id="categories-label">Categories</InputLabel>
                           <Select
                              labelId="categories-label"
                              multiple
                              name="categoryIds"
                              value={formData.categoryIds || []}
                              onChange={handleMultiSelectChange}
                              input={<OutlinedInput label="Categories"/>}
                              renderValue={(selected) => (
                                 <Box sx={{display: 'flex', flexWrap: 'wrap', gap: 0.5}}>
                                    {selected.map((value) => {
                                       const category = categories.find(c => c.id === value);
                                       return category ? (
                                          <Chip key={value} label={category.name}/>
                                       ) : null;
                                    })}
                                 </Box>
                              )}
                           >
                              {categories.map((category) => (
                                 <MenuItem key={category.id} value={category.id}>
                                    {category.name}
                                 </MenuItem>
                              ))}
                           </Select>
                        </FormControl>

                        <FormControl fullWidth>
                           <InputLabel id="forms-label">Drug Forms</InputLabel>
                           <Select
                              labelId="forms-label"
                              multiple
                              name="formIds"
                              value={formData.formIds || []}
                              onChange={handleMultiSelectChange}
                              input={<OutlinedInput label="Drug Forms"/>}
                              renderValue={(selected) => (
                                 <Box sx={{display: 'flex', flexWrap: 'wrap', gap: 0.5}}>
                                    {selected.map((value) => {
                                       const form = forms.find(f => f.id === value);
                                       return form ? (
                                          <Chip key={value} label={form.name || form.name}/>
                                       ) : null;
                                    })}
                                 </Box>
                              )}
                           >
                              {forms.map((form) => (
                                 <MenuItem key={form.id} value={form.id}>
                                    {form.name}
                                 </MenuItem>
                              ))}
                           </Select>
                        </FormControl>

                        <FormControl fullWidth>
                           <InputLabel id="manufacturers-label">Manufacturers</InputLabel>
                           <Select
                              labelId="manufacturers-label"
                              multiple
                              name="manufacturerIds"
                              value={formData.manufacturerIds || []}
                              onChange={handleMultiSelectChange}
                              input={<OutlinedInput label="Manufacturers"/>}
                              renderValue={(selected) => (
                                 <Box sx={{display: 'flex', flexWrap: 'wrap', gap: 0.5}}>
                                    {selected.map((value) => {
                                       const manufacturer = manufacturers.find(m => m.id === value);
                                       return manufacturer ? (
                                          <Chip key={value} label={manufacturer.name}/>
                                       ) : null;
                                    })}
                                 </Box>
                              )}
                           >
                              {manufacturers.map((manufacturer) => (
                                 <MenuItem key={manufacturer.id} value={manufacturer.id}>
                                    {manufacturer.name}
                                 </MenuItem>
                              ))}
                           </Select>
                        </FormControl>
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
                              borderColor: strength.isPrimary ? 'primary.main' : 'divider'
                           }}
                        >
                           <Box sx={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1}}>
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
                                 size="small"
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
                                    inputProps={{step: 'any'}}
                                    size="small"
                                 />
                              </Grid2>
                              <Grid2 size={{xs: 6}}>
                                 <FormControl fullWidth size="small">
                                    <InputLabel>Unit</InputLabel>
                                    <Select
                                       value={strength.unitId || ''}
                                       onChange={(e) => handleStrengthChange(index, 'unitId', e.target.value)}
                                       label="Unit"
                                    >
                                       {units.map((unit) => (
                                          <MenuItem key={unit.id} value={unit.id}>
                                             {unit.name}
                                          </MenuItem>
                                       ))}
                                    </Select>
                                 </FormControl>
                              </Grid2>
                              <Grid2 size={{xs: 12}}>
                                 <TextField
                                    fullWidth
                                    label="Description"
                                    value={strength.description || ''}
                                    onChange={(e) => handleStrengthChange(index, 'description', e.target.value)}
                                    size="small"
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