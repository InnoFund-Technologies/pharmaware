import * as React from "react";
import TextField from "@mui/material/TextField";
import Autocomplete, { createFilterOptions } from "@mui/material/Autocomplete";
import { IDrug } from "@src/types";
import { useAppSelector } from "@renderer/lib/redux-hooks";

const filter = createFilterOptions<IDrug>();

export default function MainSearch() {
  const { patients, status, error } = useAppSelector((state) => state.patients);
  const [value, setValue] = React.useState<IDrug | null>(null);
  const [open, toggleOpen] = React.useState(false);

  const [dialogValue, setDialogValue] = React.useState({
    title: "",
    year: "",
  });

  return (
    <>
      <Autocomplete
        value={value}
        fullWidth
        onChange={(event, newValue) => {
          if (typeof newValue === "string") {
            // timeout to avoid instant validation of the dialog's form.
            setTimeout(() => {
              toggleOpen(true);
              setDialogValue({
                title: newValue,
                year: "",
              });
            });
          } else if (newValue && newValue.tradeName) {
            toggleOpen(true);
            setDialogValue({
              title: newValue.tradeName,
              year: "",
            });
          } else {
            setValue(newValue);
          }
        }}
        filterOptions={(options, params) => {
          const filtered = filter(options, params);

          // if (params.inputValue !== "") {
          //   filtered.push({
          //     tradeName: params.inputValue,

          //   });
          // }

          return filtered;
        }}
        options={[]}
        getOptionLabel={(option) => {
          // e.g value selected with enter, right from the input
          if (typeof option === "string") {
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
          <li {...props} key={option.id}>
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
