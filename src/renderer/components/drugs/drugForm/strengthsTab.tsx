import {
   Box,
   Button,
   Card,
   CardContent,
   Checkbox,
   FormControl,
   FormControlLabel,
   Grid,
   InputLabel,
   MenuItem,
   Select,
   TextField,
   Typography
} from '@mui/material';
import {IDrugStrength, IUnit} from '@src/types';

interface Props {
   strengths: IDrugStrength[];
   setStrengths: (strengths: IDrugStrength[]) => void;
   units: IUnit[];
   isStrengthsModified: boolean;
}

export function StrengthsTab({strengths, setStrengths, units}: Props) {
   const addStrength = () => {
      const newStrength: IDrugStrength = {
         value: 0,
         id: -1,
         unitId: units.length > 0 ? units[0].id : 0,
         isPrimary: strengths.length === 0,
         description: '',
      };
      setStrengths([...strengths, newStrength]);
   };

   const removeStrength = (index: number) => {
      const newList = [...strengths];
      newList.splice(index, 1);
      if (strengths[index]?.isPrimary && newList.length > 0) {
         newList[0] = {...newList[0], isPrimary: true};
      }
      setStrengths(newList);
   };

   const handleStrengthChange = (index: number, field: string, value: string | number | boolean) => {
      const updatedStrengths = [...strengths];
      updatedStrengths[index] = {
         ...updatedStrengths[index],
         [field]: field === 'value' && typeof value === 'string' ? parseFloat(value) : value,
      };
      setStrengths(updatedStrengths);
   };

   return (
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
                     <Button variant="text" color="error" size="small" onClick={() => removeStrength(index)}>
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
                              value={strength.unitId ?? ''}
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
               No strength added yet. Click "Add Strength" to add one.
            </Typography>
         )}
      </Box>
   );
}