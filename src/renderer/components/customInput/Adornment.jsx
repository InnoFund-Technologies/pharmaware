import React from 'react';
import PropTypes from 'prop-types';
import { IconButton, InputAdornment, TextField } from '@mui/material';
import { Visibility, VisibilityOff } from '@mui/icons-material';

const withRef = (
   {
      variant,
      label,
      type = 'number',
      setShowPassword,
      adornment,
      showPassword,
      ...rest
   },
   ref
) => (
   <TextField
      {...rest}
      type={type}
      inputRef={ref}
      InputProps={{
         endAdornment:
            type === 'password' ? (
               <InputAdornment position="end">
                  <IconButton
                     tabIndex={-1}
                     onClick={() => !showPassword}
                     onMouseDown={(event) => event.preventDefault()}
                     edge="end"
                  >
                     {showPassword ? <Visibility /> : <VisibilityOff />}
                  </IconButton>
               </InputAdornment>
            ) : (
               <InputAdornment position="end">{adornment}</InputAdornment>
            ),
      }}
   />
);

const WithState = (props, ref) => {
   const [showPassword, setShowPassword] = React.useState(false);
   return withRef({ ...props, showPassword, setShowPassword }, ref);
};

const Adornment = React.forwardRef(WithState);
Adornment.propTypes = {
   variant: PropTypes.oneOf(['outlined', 'filled', 'standard']).isRequired,
   label: PropTypes.string.isRequired,
};

export default Adornment;
