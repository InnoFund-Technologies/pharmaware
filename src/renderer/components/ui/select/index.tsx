import {FormControl, FormHelperText, InputLabel, MenuItem, Select as MuiSelect, SelectProps} from "@mui/material";
import React from "react";

interface Props {
   options: { label: string; value: string }[];
   helperText?: string;
}

export default function Select(props: Props & SelectProps) {
   const {options, label, helperText, error, ...other} = props;
   return (
      <FormControl fullWidth margin="dense" error={error}>
         <InputLabel>{label}</InputLabel>
         <MuiSelect
            label={label}
            {...other}
            fullWidth
         >
            {
               options.map((option) => (
                  <MenuItem value={option.value} key={option.value}>{option.label}</MenuItem>
               ))
            }
         </MuiSelect>
         <FormHelperText>{helperText}</FormHelperText>
      </FormControl>
   )
}