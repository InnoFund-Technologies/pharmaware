import * as React from 'react';
import TextField, {TextFieldProps} from '@mui/material/TextField';
import Autocomplete from '@mui/material/Autocomplete';

export default function ListPicker(props: TextFieldProps & { options: string[] }) {
   const {options, label, ...other} = props;
   return (
      <Autocomplete
         disablePortal
         options={options}
         renderInput={(params) => <TextField {...params} {...other} label={label}/>}
      />
   );
}