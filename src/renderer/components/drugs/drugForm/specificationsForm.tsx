import {ChangeEvent, Dispatch, SetStateAction} from 'react';
import {FormControl, FormControlLabel, FormGroup, FormLabel, Paper, Switch} from '@mui/material';
import {IDrug} from '@src/types';

interface Props {
   formData: IDrug | null;
   originalData: IDrug | null;
   setFormData: Dispatch<SetStateAction<IDrug | null>>;
   setModifiedFields: Dispatch<SetStateAction<Set<string>>>;
}

export default function SpecificationsForm(
   {
      formData,
      originalData,
      setFormData,
      setModifiedFields,
   }: Props) {
   const handleCheckboxChange = (event: ChangeEvent<HTMLInputElement>) => {
      const {name, checked} = event.target;

      setFormData((prev) => prev && ({...prev, [name]: checked}));

      if (originalData && originalData[name as keyof IDrug] !== checked) {
         setModifiedFields((prev) => new Set(prev).add(name));
      } else {
         setModifiedFields((prev) => {
            const updated = new Set(prev);
            updated.delete(name);
            return updated;
         });
      }
   };

   return (
      <Paper elevation={1} sx={{p: 2}}>
         <FormControl component="fieldset" variant="outlined">
            <FormLabel component="legend">Specifications</FormLabel>
            <FormGroup>
               <FormControlLabel
                  control={
                     <Switch
                        name="negativeDispense"
                        checked={formData?.negativeDispense ?? false}
                        onChange={handleCheckboxChange}
                     />
                  }
                  label="Negative dispense"
               />
               <FormControlLabel
                  control={
                     <Switch
                        name="hasPrePacks"
                        checked={formData?.hasPrePacks ?? false}
                        onChange={handleCheckboxChange}
                     />
                  }
                  label="Has pre-packs"
               />
               <FormControlLabel
                  control={
                     <Switch name="isActive" checked={formData?.isActive ?? false} onChange={handleCheckboxChange}/>
                  }
                  label="Deactivate"
               />
            </FormGroup>
         </FormControl>
      </Paper>
   );
}