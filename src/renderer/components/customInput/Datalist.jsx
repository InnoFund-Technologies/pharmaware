import React from 'react';
import {
  oneOf,
  string,
  bool,
  func,
  arrayOf,
  shape,
  oneOfType,
} from 'prop-types';
import { Autocomplete, capitalize, TextField } from '@mui/material';

const withRef = (params, ref) => {
  const {
    name,
    value,
    label,
    autoFocus,
    variant,
    onChange,
    disabled,
    options,
    size,
    fullWidth,
  } = params;

  return (
    <Autocomplete
      name={name}
      size={size}
      autoFocus={autoFocus}
      variant={variant}
      disabled={disabled}
      fullWidth={fullWidth}
      options={options}
      value={value}
      onChange={onChange}
      isOptionEqualToValue={(n, v) => capitalize(n) === capitalize(v)}
      disableClearable
      autoHighlight
      openOnFocus
      renderInput={(p) => (
        <TextField {...p} variant={variant} label={label} inputRef={ref} />
      )}
    />
  );
};

const WithState = (props, ref) => {
  const { value, onChange } = props;
  const [stateValue, setStateValue] = React.useState(() => value);
  const [inputValue, setInputValue] = React.useState('');

  const handleChange = (_event, newStateValue) => {
    setStateValue(newStateValue);
    return onChange(_event, newStateValue);
  };
  const onInputChange = (_event, newInputValue) => {
    setInputValue(newInputValue);
  };

  const newProps = {
    ...props,
    onChange: handleChange,
    onInputChange,
    value: stateValue,
    inputValue,
  };

  return withRef(newProps, ref);
};

const Datalist = React.forwardRef(WithState);

WithState.defaultProps = {
  autoSelect: false,
  autoFocus: false,
  fullWidth: true,
  name: '',
};

WithState.propTypes = {
  variant: oneOf(['outlined', 'filled', 'standard']).isRequired,
  label: string.isRequired,
  name: string,
  autoFocus: bool,
  onChange: func.isRequired,
  disabled: bool.isRequired,
  fullWidth: bool,
  value: oneOfType([string]),
  options: arrayOf(
    oneOfType([
      shape({
        label: string,
      }),
      shape({}),
    ])
  ).isRequired,
  autoSelect: bool,
};

export default Datalist;
