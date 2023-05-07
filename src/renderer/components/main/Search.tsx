import * as React from 'react';
import TextField from '@mui/material/TextField';
import Autocomplete, { createFilterOptions } from '@mui/material/Autocomplete';
import { useAppSelector } from '../../util/reduxHooks';
import { IDrug } from '../../redux/drugsReducer';

const filter = createFilterOptions<Drug>();

export default function MainSearch() {
  const { drugs, patients } = useAppSelector((state) => state);
  const [value, setValue] = React.useState<Drug | null>(null);
  const [open, toggleOpen] = React.useState(false);

  const [dialogValue, setDialogValue] = React.useState({
    title: '',
    year: '',
  });

  return (
    <>
      <Autocomplete
        value={value}
        fullWidth
        onChange={(event, newValue) => {
          if (typeof newValue === 'string') {
            // timeout to avoid instant validation of the dialog's form.
            setTimeout(() => {
              toggleOpen(true);
              setDialogValue({
                title: newValue,
                year: '',
              });
            });
          } else if (newValue && newValue.tradeName) {
            toggleOpen(true);
            setDialogValue({
              title: newValue.tradeName,
              year: '',
            });
          } else {
            setValue(newValue);
          }
        }}
        filterOptions={(options, params) => {
          const filtered = filter(options, params);

          if (params.inputValue !== '') {
            filtered.push({
              tradeName: params.inputValue,
              code: 55,
              id: 0,
              genericName: '',
              forms: '',
              form: '',
              str: '',
              cat: '',
              rpts: 0,
              shortfall: 0,
              dsgInitials: '',
              dsgType: '',
              regNum: '',
              supplier: '',
              suppAddr: '',
              negDispense: false,
              batNum: '',
              expDt: '',
              suppTel: '',
              mfr: '',
              orderDt: '',
              qty: 0,
              suppQty: 0,
              costPrice: 0,
              sellPrice: 0,
            });
          }

          return filtered;
        }}
        options={drugs}
        getOptionLabel={(option) => {
          // e.g value selected with enter, right from the input
          if (typeof option === 'string') {
            return option;
          }
          if (option.tradeName) {
            return option.tradeName;
          }
          return option.tradeName;
        }}
        selectOnFocus
        clearOnBlur
        handleHomeEndKeys
        renderOption={(props, option) => (
          <li {...props} key={option.code}>
            {option.tradeName}
          </li>
        )}
        freeSolo
        renderInput={(params) => (
          <TextField
            {...params}
            onFocus={(e) => e.currentTarget.select()}
            label="Search here..."
          />
        )}
      />
    </>
  );
}
