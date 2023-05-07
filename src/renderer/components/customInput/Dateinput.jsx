import React from 'react';
import PropTypes from 'prop-types';
import { TextField } from '@mui/material';
import { DesktopDatePicker } from '@mui/x-date-pickers'
import DateProvider from '../../containers/DateProvider';

const withRef = (
  { label, selectedDate, onChange, inputProps, ...rest },
  ref
) => (
  <DateProvider>
    <DesktopDatePicker
      {...rest}
      value={selectedDate}
      onChange={onChange}
      views={['day', 'month', 'year']}
      variant
      renderInput={(params) => (
        <TextField
          {...params}
          inputRef={ref}
          {...inputProps}
          label={label}
          helperText={null}
        />
      )}
    />
  </DateProvider>
);

const WithState = (props, ref) => {
  const { value, onChange } = props;
  const [selectedDate, setSelectedDate] = React.useState(value || new Date());

  const handleChange = (newStateValue) => {
    setSelectedDate(newStateValue);
    return onChange(newStateValue);
  };
  return withRef(
    { ...props, value: selectedDate, onChange: handleChange },
    ref
  );
};

const Dateinput = React.forwardRef(WithState);
Dateinput.propTypes = {
  label: PropTypes.string.isRequired,
};

export default Dateinput;
