import {
  Autocomplete,
  AutocompleteChangeDetails,
  AutocompleteChangeReason,
  TextField,
} from '@mui/material';
import { SyntheticEvent } from 'react';

interface Props {
  options: string[];
  variant: 'standard' | 'filled' | 'outlined';
  label: string;
  name: string;
  size: 'small' | 'medium';
  value: string;
  onChange: (
    event: SyntheticEvent<Element, Event>,
    value: string,
    reason: AutocompleteChangeReason,
    details?: AutocompleteChangeDetails<string> | undefined
  ) => void;
  disabled: boolean;
  autoSelect: boolean;
}

const Datalist = (props: Props) => {
  const { options, variant, label, ...rest } = props;

  return (
    <Autocomplete
      options={options}
      // eslint-disable-next-line react/jsx-props-no-spreading
      {...rest}
      disableClearable
      autoHighlight
      openOnFocus
      renderInput={(p) => (
        // eslint-disable-next-line react/jsx-props-no-spreading
        <TextField {...p} variant={variant} label={label} />
      )}
    />
  );
};

export default Datalist;
