import {ChangeEvent, Dispatch, SetStateAction} from 'react';
import {Button, Checkbox, FormControl, FormControlLabel, FormGroup, FormLabel, Paper} from '@mui/material';
import {IDrug} from '@src/types';

interface Props {
   formData: IDrug | null;
   originalData: IDrug | null;
   setFormData: Dispatch<SetStateAction<IDrug | null>>;
   setModifiedFields: Dispatch<SetStateAction<Set<string>>>;
}

export default function SpecificationsForm(props: Props) {
   const {formData, originalData, setFormData, setModifiedFields} = props;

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
                     <Checkbox
                        name="negativeDispense"
                        checked={!!formData?.negativeDispense}
                        onChange={handleCheckboxChange}
                     />
                  }
                  label="Negative dispense"
               />
               <FormControlLabel
                  control={
                     <Checkbox
                        name="hasPrePacks"
                        checked={!!formData?.hasPrePacks}
                        onChange={handleCheckboxChange}
                     />
                  }
                  label="Has pre-packs"
               />
            </FormGroup>
         </FormControl>
         <Button
            variant="outlined"
            onClick={() => handleCheckboxChange({
               target: {
                  name: 'isActive',
                  checked: !formData?.isActive,
               }
            } as ChangeEvent<HTMLInputElement>)}>{formData?.isActive ? 'Deactivate drug' : 'Activate drug'}</Button>
      </Paper>
   );
}