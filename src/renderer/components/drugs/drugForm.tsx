import * as React from 'react';
import {FormEvent, useEffect, useState} from 'react';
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
   FormControl,
   FormControlLabel,
   Grid,
   InputLabel,
   MenuItem,
   Paper,
   Select,
   Stack,
   Tab,
   Tabs,
   TextField,
   Typography
} from '@mui/material';
import {DatePicker} from '@mui/x-date-pickers/DatePicker';
import {IDrug, IDrugCategory, IDrugForm, IDrugStrength, IManufacturer, IUnit} from "@src/types";
import dayjs, {Dayjs} from "dayjs";
import {IFormData} from "@components/drugs/types";
import {LocalizationProvider} from "@mui/x-date-pickers";
import {AdapterDayjs} from "@mui/x-date-pickers/AdapterDayjs";
import {blue} from "@mui/material/colors";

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
   const [tabValue, setTabValue] = useState(0);
   // Form state
   const [formData, setFormData] = useState<IFormData>(initialFormData);
   const [errors, setErrors] = useState<Record<keyof IDrug, string>>()
   const [submitError, setSubmitError] = useState('');

   // Strength state
   const [strengthList, setStrengthList] = useState<Partial<IDrugStrength>[]>([]);

   // Strength state for the Strengths tab
   const [strengths, setStrengths] = useState<Array<{
      id?: number;
      value: number;
      unitId: number;
      isPrimary: boolean;
      description: string;
   }>>([]);

   // Price state for the Prices tab
   const [prices, setPrices] = useState<Array<{
      id?: number;
      costPrice: number;
      sellingPrice: number;
      strengthId: number | null;
      formId: number | null;
      effectiveDate: Dayjs | null;
      manufacturerId: number | null;
   }>>([]);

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

   const handleTabChange = (_: unknown, newValue: React.SetStateAction<number>) => {
      setTabValue(newValue);
   };

   // Handle text field changes
   const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const {name, value} = e.target;
      setFormData(prev => ({...prev, [name]: value}));
      setErrors(prevState => prevState && ({...prevState, [name]: ''}));
      submitError && setSubmitError('')
   };

   // Handle number field changes
   const handleCheckboxChange = (event: React.ChangeEvent<HTMLInputElement>) => {
      const {name, checked} = event.target;
      setFormData((prevState) => ({...prevState, [name]: checked}));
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

   const handleStrengthChange = (index: number, field: string, value: any) => {
      const updatedStrengths = [...strengths];
      updatedStrengths[index] = {
         ...updatedStrengths[index],
         [field]: field === 'value' ? parseFloat(value) : value,
      };
      setStrengths(updatedStrengths);
   };

   // Price handlers
   const addPrice = () => {
      setPrices([
         ...prices,
         {
            costPrice: 0,
            sellingPrice: 0,
            strengthId: null,
            formId: null,
            effectiveDate: dayjs(),
            manufacturerId: null,
         }
      ]);
   };

   const removePrice = (index: number) => {
      setPrices(prices.filter((_, i) => i !== index));
   };

   const handlePriceChange = (index: number, field: string, value: any) => {
      const updatedPrices = [...prices];
      updatedPrices[index] = {
         ...updatedPrices[index],
         [field]: ['costPrice', 'sellingPrice'].includes(field) ? parseFloat(value) : value,
      };
      setPrices(updatedPrices);
   };


   const clearForm = () => {
      setFormData(initialFormData);
      setStrengthList([])
   }

   // Submit form
   const handleSubmit = (e: FormEvent) => {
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
            acc[error.field] = error.message;
            return acc;
         }, {}));
      })
   };

   return (
      <Box component="form" onSubmit={handleSubmit}>
         {/* Drug Header with Action Buttons */}
         <Box sx={{display: 'flex', alignItems: 'flex-start', mb: 2}}>
            <Box sx={{borderLeft: `4px solid ${blue[600]}`, pl: 2, flexGrow: 1}}>
               <Typography variant="h5" sx={{fontWeight: 500}}>
                  {isNewDrug ? 'Add New Drug' : `Edit Drug: ${drug?.tradeName}`}
               </Typography>
            </Box>
            <Box sx={{textAlign: 'right'}}>
               <Box sx={{display: 'flex', gap: 2, mb: 2}}>
                  <Button variant="outlined" color="inherit" onClick={onCancel}>
                     Cancel
                  </Button>
                  <Button
                     variant="contained"
                     color="primary"
                     // onClick={handleDeactivate}
                  >
                     Create drug
                  </Button>
               </Box>
            </Box>
         </Box>
         {
            submitError &&
            (
               <Collapse in={Boolean(submitError)}>
                  <Alert sx={{mb: 2}} severity="error">{submitError}.</Alert>
               </Collapse>
            )
         }

         <Grid container spacing={4}>
            {/* Basic Information */}
            <Grid size={{xs: 12, md: 9}}>
               <Paper elevation={1} sx={{p: 2, mb: 3}}>
                  <Grid container spacing={3}>
                     {/* Row 1 */}
                     <Grid size={{xs: 12, md: 6}}>
                        <TextField
                           required
                           fullWidth
                           label="Trade Name"
                           name="tradeName"
                           value={formData.tradeName}
                           onChange={handleChange}
                           margin="normal"
                        />
                     </Grid>
                     <Grid size={{xs: 12, md: 6}}>
                        <TextField
                           required
                           fullWidth
                           label="Generic Name"
                           name="genericName"
                           value={formData.genericName}
                           onChange={handleChange}
                           margin="normal"
                        />
                     </Grid>

                     {/* Row 2 */}
                     <Grid size={{xs: 12, md: 6}}>
                        <TextField
                           fullWidth
                           slotProps={{
                              input: {
                                 readOnly: true
                              }
                           }}
                           label="Registration Number"
                           name="registrationNo"
                           value={formData.registrationNo}
                           margin="normal"
                        />
                     </Grid>
                     <Grid size={{xs: 12, md: 6}}>
                        <TextField
                           fullWidth
                           label="QR Code"
                           name="qrCode"
                           value={formData.qrCode}
                           onChange={handleChange}
                           margin="normal"
                        />
                     </Grid>

                     {/* Row 3 */}
                     <Grid size={{xs: 12, md: 6}}>
                        <LocalizationProvider dateAdapter={AdapterDayjs}>
                           <DatePicker
                              label="Date Registered"
                              value={dayjs(formData.dateRegistered)}
                              onChange={handleDateChange('dateRegistered')}
                              slotProps={{textField: {fullWidth: true, margin: 'normal'}}}
                           />
                        </LocalizationProvider>
                     </Grid>
                     <Grid size={{xs: 12, md: 6}}>
                        <LocalizationProvider dateAdapter={AdapterDayjs}>
                           <DatePicker
                              label="Expiry Date"
                              value={dayjs(formData.expiryDate)}
                              onChange={handleDateChange('expiryDate')}
                              slotProps={{textField: {fullWidth: true, margin: 'normal'}}}
                           />
                        </LocalizationProvider>
                     </Grid>

                     {/* Row 4 */}
                     <Grid size={{xs: 12, md: 6}}>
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
                     </Grid>
                     <Grid size={{xs: 12, md: 6}}>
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
                     </Grid>

                     {/* Row 5 */}
                     <Grid size={{xs: 12, md: 6}}>
                        <TextField
                           fullWidth
                           label="Applicant Name"
                           name="applicantName"
                           value={formData.applicantName}
                           onChange={handleChange}
                           margin="normal"
                        />
                     </Grid>
                     <Grid size={{xs: 12, md: 6}}>
                        <TextField
                           fullWidth
                           label="Principal Name"
                           name="principalName"
                           value={formData.principalName}
                           onChange={handleChange}
                           margin="normal"
                        />
                     </Grid>

                     {/* Row 6 */}
                     <Grid size={{xs: 12}}>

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
                     </Grid>
                  </Grid>
               </Paper>
            </Grid>
            {/* Right Column */}
            <Grid size={{xs: 12, md: 3}}>
               <Paper elevation={1} sx={{p: 3}}>
                  <Typography variant="subtitle2" sx={{mb: 2}}>
                     SPECIFICATIONS
                  </Typography>
                  <Stack direction="column" spacing={2}>
                     <FormControlLabel
                        control={
                           <Checkbox
                              name="negativeDispense"
                              checked={formData.negativeDispense}
                              onChange={handleCheckboxChange}
                           />
                        }
                        label="Negative Dispense"
                     />
                     <FormControlLabel
                        control={
                           <Checkbox
                              name="hasPrePacks"
                              checked={formData.hasPrePacks}
                              onChange={handleCheckboxChange}
                           />
                        }
                        label="Dispense as Pack"
                     />
                     <FormControlLabel
                        control={
                           <Checkbox
                              name="isActive"
                              checked={formData.isActive}
                              onChange={handleCheckboxChange}
                           />
                        }
                        label="Active"
                     />
                  </Stack>
               </Paper>
            </Grid>
            {/* Tabs Section */}
            <Paper elevation={1} sx={{mt: 3}}>
               <Tabs
                  value={tabValue}
                  onChange={handleTabChange}
                  sx={{
                     borderBottom: 1,
                     borderColor: 'divider',
                     '& .MuiTab-root': {
                        minWidth: 'auto',
                        px: 3
                     }
                  }}
               >
                  <Tab label="Strengths"/>
                  <Tab label="Prices"/>
               </Tabs>

               {/* Tab Content */}
               <Box sx={{p: 3}}>
                  {/* Strengths Tab */}
                  {tabValue === 0 && (
                     <Box>
                        <Box sx={{display: 'flex', justifyContent: 'space-between', mb: 2}}>
                           <Typography variant="subtitle2">STRENGTH INFORMATION</Typography>
                           <Button variant="outlined" size="small" onClick={addStrength}>
                              Add Strength
                           </Button>
                        </Box>

                        {strengths.map((strength, index) => (
                           <Card variant="outlined" sx={{mb: 2}} key={index}>
                              <CardContent>
                                 <Box sx={{display: 'flex', justifyContent: 'flex-end', mb: 1}}>
                                    <Button
                                       variant="text"
                                       color="error"
                                       size="small"
                                       onClick={() => removeStrength(index)}
                                    >
                                       Remove
                                    </Button>
                                 </Box>
                                 <Grid container spacing={2}>
                                    <Grid size={{xs: 6}}>
                                       <TextField
                                          fullWidth
                                          type="number"
                                          label="Value"
                                          value={strength.value}
                                          onChange={(e) => handleStrengthChange(index, 'value', e.target.value)}
                                       />
                                    </Grid>
                                    <Grid size={{xs: 6}}>
                                       <FormControl fullWidth>
                                          <InputLabel>Unit</InputLabel>
                                          <Select
                                             value={strength.unitId}
                                             onChange={(e) => handleStrengthChange(index, 'unitId', e.target.value)}
                                             label="Unit"
                                          >
                                             {units?.map((unit) => (
                                                <MenuItem key={unit.id} value={unit.id}>
                                                   {unit.name}
                                                </MenuItem>
                                             ))}
                                          </Select>
                                       </FormControl>
                                    </Grid>
                                    <Grid size={{xs: 12}}>
                                       <FormControlLabel
                                          control={
                                             <Checkbox
                                                checked={strength.isPrimary}
                                                onChange={(e) => handleStrengthChange(index, 'isPrimary', e.target.checked)}
                                             />
                                          }
                                          label="Primary Strength"
                                       />
                                    </Grid>
                                    <Grid size={{xs: 12}}>
                                       <TextField
                                          fullWidth
                                          label="Description"
                                          value={strength.description}
                                          onChange={(e) => handleStrengthChange(index, 'description', e.target.value)}
                                          multiline
                                          rows={2}
                                       />
                                    </Grid>
                                 </Grid>
                              </CardContent>
                           </Card>
                        ))}

                        {strengths.length === 0 && (
                           <Typography variant="body2" color="text.secondary">
                              No strengths added yet. Click "Add Strength" to add one.
                           </Typography>
                        )}
                     </Box>
                  )}

                  {/* Prices Tab */}
                  {tabValue === 1 && (
                     <Box>
                        <Box sx={{display: 'flex', justifyContent: 'space-between', mb: 2}}>
                           <Typography variant="subtitle2">PRICE INFORMATION</Typography>
                           <Button variant="outlined" size="small" onClick={addPrice}>
                              Add Price
                           </Button>
                        </Box>

                        {prices.map((price, index) => (
                           <Card variant="outlined" sx={{mb: 2}} key={index}>
                              <CardContent>
                                 <Box sx={{display: 'flex', justifyContent: 'flex-end', mb: 1}}>
                                    <Button
                                       variant="text"
                                       color="error"
                                       size="small"
                                       onClick={() => removePrice(index)}
                                    >
                                       Remove
                                    </Button>
                                 </Box>
                                 <Grid container spacing={2}>
                                    <Grid size={{xs: 6}}>
                                       <TextField
                                          fullWidth
                                          type="number"
                                          label="Cost Price"
                                          value={price.costPrice}
                                          onChange={(e) => handlePriceChange(index, 'costPrice', e.target.value)}
                                       />
                                    </Grid>
                                    <Grid size={{xs: 6}}>
                                       <TextField
                                          fullWidth
                                          type="number"
                                          label="Selling Price"
                                          value={price.sellingPrice}
                                          onChange={(e) => handlePriceChange(index, 'sellingPrice', e.target.value)}
                                       />
                                    </Grid>
                                    <Grid size={{xs: 6}}>
                                       <FormControl fullWidth>
                                          <InputLabel>Strength</InputLabel>
                                          <Select
                                             value={price.strengthId || ''}
                                             onChange={(e) => handlePriceChange(index, 'strengthId', e.target.value || null)}
                                             label="Strength"
                                          >
                                             <MenuItem value="">
                                                <em>All Strengths</em>
                                             </MenuItem>
                                             {strengths.map((strength, idx) => (
                                                <MenuItem key={idx} value={strength.id || idx}>
                                                   {strength.value} {units?.find(u => u.id === strength.unitId)?.name}
                                                </MenuItem>
                                             ))}
                                          </Select>
                                       </FormControl>
                                    </Grid>
                                    <Grid size={{xs: 6}}>
                                       <FormControl fullWidth>
                                          <InputLabel>Form</InputLabel>
                                          <Select
                                             value={price.formId || ''}
                                             onChange={(e) => handlePriceChange(index, 'formId', e.target.value || null)}
                                             label="Form"
                                          >
                                             <MenuItem value="">
                                                <em>All Forms</em>
                                             </MenuItem>
                                             {forms?.map((form) => (
                                                <MenuItem key={form.id} value={form.id}>
                                                   {form.name}
                                                </MenuItem>
                                             ))}
                                          </Select>
                                       </FormControl>
                                    </Grid>
                                    <Grid size={{xs: 6}}>
                                       <LocalizationProvider dateAdapter={AdapterDayjs}>
                                          <DatePicker
                                             label="Effective Date"
                                             value={price.effectiveDate}
                                             onChange={(date) => handlePriceChange(index, 'effectiveDate', date)}
                                             slotProps={{textField: {fullWidth: true}}}
                                          />
                                       </LocalizationProvider>
                                    </Grid>
                                    <Grid size={{xs: 6}}>
                                       <FormControl fullWidth>
                                          <InputLabel>Manufacturer</InputLabel>
                                          <Select
                                             value={price.manufacturerId || ''}
                                             onChange={(e) => handlePriceChange(index, 'manufacturerId', e.target.value || null)}
                                             label="Manufacturer"
                                          >
                                             <MenuItem value="">
                                                <em>Not Specified</em>
                                             </MenuItem>
                                             {manufacturers?.map((manufacturer) => (
                                                <MenuItem key={manufacturer.id} value={manufacturer.id}>
                                                   {manufacturer.name}
                                                </MenuItem>
                                             ))}
                                          </Select>
                                       </FormControl>
                                    </Grid>
                                 </Grid>
                              </CardContent>
                           </Card>
                        ))}

                        {prices.length === 0 && (
                           <Typography variant="body2" color="text.secondary">
                              No prices added yet. Click "Add Price" to add one.
                           </Typography>
                        )}
                     </Box>
                  )}
               </Box>
            </Paper>
            {/*/!* Drug Strengths *!/*/}
            {/*<Grid size={{xs: 6, md: 6}}>*/}
            {/*   <Card variant="outlined">*/}
            {/*      <CardContent>*/}
            {/*         <Box sx={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2}}>*/}
            {/*            <Typography variant="h6">*/}
            {/*               Drug Strengths*/}
            {/*            </Typography>*/}
            {/*            <Button*/}
            {/*               variant="outlined"*/}
            {/*               startIcon={<Add/>}*/}
            {/*               onClick={addStrength}*/}
            {/*            >*/}
            {/*               Add Strength*/}
            {/*            </Button>*/}
            {/*         </Box>*/}
            {/*         <Divider sx={{my: 2}}/>*/}

            {/*         {strengthList.length === 0 && (*/}
            {/*            <Typography variant="body2" color="text.secondary" sx={{textAlign: 'center', py: 2}}>*/}
            {/*               No strengths added. Click "Add Strength" to add one.*/}
            {/*            </Typography>*/}
            {/*         )}*/}

            {/*         {strengthList.map((strength, index) => (*/}
            {/*            <Paper*/}
            {/*               key={index}*/}
            {/*               variant="outlined"*/}
            {/*               sx={{*/}
            {/*                  p: 2,*/}
            {/*                  mb: 2,*/}
            {/*                  bgcolor: strength.isPrimary ? 'rgba(25, 118, 210, 0.08)' : 'transparent',*/}
            {/*                  borderColor: strength.isPrimary ? 'primary.dashboard' : 'divider'*/}
            {/*               }}*/}
            {/*            >*/}
            {/*               <Box sx={{*/}
            {/*                  display: 'flex',*/}
            {/*                  justifyContent: 'space-between',*/}
            {/*                  alignItems: 'center',*/}
            {/*                  mb: 1*/}
            {/*               }}>*/}
            {/*                  <Typography variant="subtitle1">*/}
            {/*                     Strength #{index + 1}*/}
            {/*                     {strength.isPrimary && (*/}
            {/*                        <Chip*/}
            {/*                           label="Primary"*/}
            {/*                           color="primary"*/}
            {/*                           size="small"*/}
            {/*                           sx={{ml: 1}}*/}
            {/*                        />*/}
            {/*                     )}*/}
            {/*                  </Typography>*/}
            {/*                  <IconButton*/}
            {/*                     color="error"*/}
            {/*                     onClick={() => removeStrength(index)}*/}
            {/*                  >*/}
            {/*                     <DeleteOutline/>*/}
            {/*                  </IconButton>*/}
            {/*               </Box>*/}

            {/*               <Grid container spacing={2}>*/}
            {/*                  <Grid size={{xs: 6}}>*/}
            {/*                     <TextField*/}
            {/*                        required*/}
            {/*                        fullWidth*/}
            {/*                        label="Value"*/}
            {/*                        type="number"*/}
            {/*                        value={strength.value || ''}*/}
            {/*                        onChange={(e) => handleStrengthChange(index, 'value', e.target.value)}*/}
            {/*                     />*/}
            {/*                  </Grid>*/}
            {/*                  <Grid size={{xs: 6}}>*/}
            {/*                     <Autocomplete*/}
            {/*                        options={units}*/}
            {/*                        autoSelect*/}
            {/*                        autoHighlight*/}
            {/*                        getOptionLabel={(option) => option.name}*/}
            {/*                        onChange={(_, value) => value && handleStrengthChange(index, 'unitId', value.id)}*/}
            {/*                        fullWidth*/}
            {/*                        renderInput={(params) => <TextField {...params} label="Unit"/>}*/}
            {/*                     />*/}
            {/*                  </Grid>*/}
            {/*                  <Grid size={{xs: 12}}>*/}
            {/*                     <TextField*/}
            {/*                        fullWidth*/}
            {/*                        label="Description"*/}
            {/*                        value={strength.description || ''}*/}
            {/*                        onChange={(e) => handleStrengthChange(index, 'description', e.target.value)}*/}
            {/*                     />*/}
            {/*                  </Grid>*/}
            {/*                  <Grid size={{xs: 12}}>*/}
            {/*                     <FormControlLabel*/}
            {/*                        control={*/}
            {/*                           <Checkbox*/}
            {/*                              checked={strength.isPrimary}*/}
            {/*                              onChange={() => handlePrimaryChange(index)}*/}
            {/*                              color="primary"*/}
            {/*                           />*/}
            {/*                        }*/}
            {/*                        label="Set as Primary Strength"*/}
            {/*                     />*/}
            {/*                  </Grid>*/}
            {/*               </Grid>*/}
            {/*            </Paper>*/}
            {/*         ))}*/}
            {/*      </CardContent>*/}
            {/*   </Card>*/}
            {/*</Grid>*/}
         </Grid>
      </Box>
   );
}