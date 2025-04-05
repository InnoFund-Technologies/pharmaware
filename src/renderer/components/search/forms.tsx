import * as React from 'react';
import TextField from '@mui/material/TextField';
import Autocomplete, {createFilterOptions} from '@mui/material/Autocomplete';
import {useAppSelector} from "@lib/redux-hooks";
import {IDrugForm} from "@src/types";

const filter = createFilterOptions<Partial<IDrugForm>>();

export default function FormsSearch() {
   const {forms} = useAppSelector((state) => state.forms);
   const [value, setValue] = React.useState<Partial<IDrugForm> | null>(null);

   return (
      <Autocomplete
         value={value}
         onChange={(_, newValue) => {
            if (typeof newValue === 'string') {
               setValue({
                  name: newValue,
               });
            } else if (newValue && newValue.name) {
               // Create a new value from the user input
               setValue({
                  name: newValue.name,
               });
            } else {
               setValue(newValue);
            }
         }}
         filterOptions={(options, params) => {
            const filtered = filter(options, params);

            const {inputValue} = params;
            // Suggest the creation of a new value
            const isExisting = options.some((option) => inputValue === option.name);
            if (inputValue !== '' && !isExisting) {
               filtered.push({
                  inputValue,
                  name: `Add "${inputValue}"`,
               });
            }

            return filtered;
         }}
         selectOnFocus
         clearOnBlur
         handleHomeEndKeys
         id="form-search"
         options={forms}
         getOptionLabel={(option) => {
            // Value selected with enter, right from the input
            if (typeof option === 'string') {
               return option;
            }
            // Add "xxx" option created dynamically
            if (option.name) {
               return option.name;
            }
            // Regular option
            return option.name as string;
         }}
         renderOption={(props, option) => {
            const {key, ...optionProps} = props;
            return (
               <li key={key} {...optionProps}>
                  {option.name}
               </li>
            );
         }}
         sx={{width: 300}}
         freeSolo
         renderInput={(params) => (
            <TextField {...params} label="Forms"/>
         )}
      />
   );
}
