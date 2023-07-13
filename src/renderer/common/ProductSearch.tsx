import * as React from 'react';
import Autocomplete, { createFilterOptions } from '@mui/material/Autocomplete';
import { IconButton, TextField, Typography, Box, styled } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import Drug from "@renderer/redux/drugSlice";

interface Props {
  options: IDrug[];
  handleSelected: (drug: string | IDrug) => void;
  value: string | IDrug;
  setValue: React.Dispatch<React.SetStateAction<IDrug | string>>;
}

interface WithRefProps {
  options: IDrug[];
  handleSelected: (drug: string | IDrug) => void;
  value: IDrug;
  setValue: React.Dispatch<React.SetStateAction<IDrug | string>>;
}

const DataList = styled(Autocomplete)(() => ({
  '&.MuiAutocomplete-root': {
    padding: '0 !important',
    border: '0 !important',
  },
  '& .MuiAutocomplete-inputRoot': {
    padding: '0.375rem 0.75rem !important',
    border: '0 !important',
    height: '48 !important',
  },
  '& .MuiAutocomplete-input': {
    padding: '0 !important',
    height: '48 !important',
  },
  '& .MuiAutocomplete-clearIndicator': {
    display: 'none',
  },
}));

const withRef = (props: WithRefProps, ref: React.Ref<HTMLElement>) => {
  const { options, handleSelected, value, setValue } = props;
  const filter = createFilterOptions({
    matchFrom: 'any',
    stringify: (option) => JSON.stringify(option),
    limit: 4,
    ignoreAccents: true,
    ignoreCase: true,
  });

  return (
    <Box position="relative">
      <DataList
        value={value}
        options={options}
        onChange={(_event, newValue) => {
          if (typeof newValue === 'string') {
            setValue(newValue);
            handleSelected(newValue);
          } else {
            setValue(newValue);
            handleSelected(newValue);
          }
        }}
        filterOptions={(opts, params) => {
          const filtered = filter(opts, params);
          if (params.inputValue !== '') {
            filtered.push({
              tradeName: `Add "${params.inputValue}"`,
              str: '',
            });
          }
          return filtered;
        }}
        autoHighlight
        clearOnEscape
        getOptionLabel={(params) => `${params.tradeName} ${params.strength} `}
        renderOption={(renderProps, params) => (
          <Box
            component="li"
            display="flex"
            {...renderProps}
            key={renderProps.id}
          >
            <Box mr={2}>
              <Typography
                color="text.secondary"
                sx={{ textTransform: 'uppercase' }}
              >
                {`${params.strength} `}
              </Typography>
            </Box>
            <Box>
              <Typography noWrap>{params.tradeName}</Typography>
            </Box>
          </Box>
        )}
        forcePopupIcon={false}
        renderInput={(params) => {
          const newParams = {
            ...params,
            inputProps: {
              ...params.inputProps,
              placeholder: 'Search Product',
              style: { height: 37 },
            },
          };
          return (
            <TextField
              {...newParams}
              inputRef={ref}
              type="text"
              id="product_search"
              variant="outlined"
            />
          );
        }}
      />
      <IconButton
        sx={{ position: 'absolute', top: 4, right: 3 }}
        onClick={(e) => e.preventDefault()}
        aria-label="search"
      >
        <SearchIcon />
      </IconButton>
    </Box>
  );
};
const ProductSearch = React.forwardRef<HTMLElement, Props>(withRef);

export default ProductSearch;
