import * as React from 'react';
import {forwardRef} from 'react';
import TextField, {TextFieldProps} from '@mui/material/TextField';
import {PatternFormat, PatternFormatProps} from 'react-number-format';

interface MaskedInputProps {
   format: string;
   type?: PatternFormatProps['type'];
   allowEmptyFormatting?: boolean;
}

const MaskedInput = forwardRef<HTMLInputElement, TextFieldProps & MaskedInputProps>(
   ({format, slotProps, onChange, type = 'text', value, allowEmptyFormatting = false, ...other}, ref) => {
      return (
         <TextField
            {...other}
            value={value}
            onChange={onChange}
            slotProps={{
               ...slotProps,
               input: {
                  ...slotProps?.input,
                  inputComponent: PatternFormat as any,
                  inputProps: {
                     format,
                     value,
                     onChange,
                     getInputRef: ref,
                     type,
                     allowEmptyFormatting,
                  },
               },
            }}
         />
      );
   }
);

MaskedInput.displayName = 'MaskedInput';

export default MaskedInput;
