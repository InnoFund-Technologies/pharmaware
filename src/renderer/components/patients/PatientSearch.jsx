/* eslint-disable react/jsx-props-no-spreading */
import * as React from 'react';
import PropTypes from 'prop-types';
import Autocomplete, { createFilterOptions } from '@mui/material/Autocomplete';
import { Divider, TextField, Typography } from '@mui/material';
import { useSelector } from 'react-redux';
import { Box } from '@mui/system';

const PatientSearch = (props) => {
  const { handleSelected, datalistProps, noAddNew, ...other } = props;
  const patients = useSelector((state) => state.patients);
  const [value, setValue] = React.useState(null);

  const filter = createFilterOptions({
    matchFrom: 'any',
    stringify: (option) => JSON.stringify(option),
    limit: 4,
    ignoreAccents: true,
    ignoreCase: true,
  });
  const renderOption = (renderProps, { id, name, gender, address }) => (
    <Box {...renderProps} component="li" key={id}>
      <Box>
        <Box sx={{ display: 'flex', textTransform: 'capitalize' }}>
          <Typography component="div" sx={{ minWidth: { xs: 200 } }}>
            {name}
          </Typography>
          <Divider
            flexItem
            orientation="vertical"
            sx={{
              margin: '0 16px',
              height: 26,
              display: name === '' ? 'none' : 'flex',
            }}
          />
          <Typography color="text.secondary">{gender}</Typography>
        </Box>
        <Typography component="address" color="text.secondary" variant="body2">
          {`${address.house} ${address.city}`}
        </Typography>
      </Box>
    </Box>
  );
  return (
    <Box sx={{ position: 'relative', width: '100%' }}>
      <Autocomplete
        value={value}
        options={patients}
        {...datalistProps}
        onChange={(_event, newValue) => {
          if (typeof newValue === 'string') {
            setValue({ name: newValue });
            handleSelected(newValue);
          } else if (newValue && newValue.inputValue) {
            // Create a new value from the user input
            setValue({
              name: newValue.inputValue,
            });
          } else {
            setValue(newValue);
            handleSelected(newValue);
          }
        }}
        filterOptions={(options, params) => {
          const filtered = filter(options, params);
          if (params.inputValue !== '' && !noAddNew) {
            filtered.push({
              id: params.inputValue,
              name: `Add "${params.inputValue}"`,
              address: {
                house: '',
                state: '',
                city: '',
              },
            });
          }
          return filtered;
        }}
        autoHighlight
        clearOnEscape
        getOptionLabel={(n) => n.name}
        renderOption={renderOption}
        forcePopupIcon={false}
        renderInput={(params) => {
          const newParams = {
            ...params,
            inputProps: {
              ...params.inputProps,
              style: { textTransform: 'capitalize' },
              placeholder: 'Search New Patient',
              ...other,
            },
          };
          return <TextField {...newParams} variant="outlined" />;
        }}
      />
    </Box>
  );
};

PatientSearch.defaultProps = {
  datalistProps: {},
  noAddNew: false,
};

PatientSearch.propTypes = {
  noAddNew: PropTypes.bool,
  datalistProps: PropTypes.shape({}),
  handleSelected: PropTypes.func.isRequired,
};
export default PatientSearch;
