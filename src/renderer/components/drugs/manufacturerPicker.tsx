import {Autocomplete, Chip, TextField} from "@mui/material";
import * as React from "react";
import {useEffect, useMemo} from "react";
import {useAppDispatch, useAppSelector} from "@lib/redux-hooks";
import CircularProgress from "@mui/material/CircularProgress";
import {loadingState} from "@redux/types";
import {fetchManufacturers} from "@redux/slices/drugs/manufacturersSlice";
import {IManufacturer} from "@src/types";

interface Props {
   error?: string;
   value?: IManufacturer[];
   onChange?: (value: IManufacturer[]) => void; // Changed to accept array of manufacturers
}

export default function ManufacturerPicker(props: Props) {
   const {error, value = [], onChange} = props;
   const [selected, setSelected] = React.useState<IManufacturer[]>([]);
   const dispatch = useAppDispatch();
   const {manufacturers, status} = useAppSelector((state) => state.manufacturers);

   const isLoading = useMemo(() => status === loadingState.loading, [status]);

   useEffect(() => {
      const normalizedValue = value.map(val =>
         manufacturers.find(m => m.id === val.id) || val
      );

      setSelected(normalizedValue);

   }, [value, manufacturers]);

   useEffect(() => {
      if (status !== loadingState.succeeded) {
         dispatch(fetchManufacturers());
      }
   }, []);

   return (
      <Autocomplete
         options={manufacturers}
         multiple
         limitTags={2}
         disableCloseOnSelect
         getOptionLabel={(option) => option.name}
         isOptionEqualToValue={(option, value) => option.id === value.id}
         value={selected}
         onChange={(_, newValue) => {
            onChange?.(newValue)
            setSelected(newValue)
         }}
         loading={isLoading}
         renderInput={(params) => (
            <TextField
               {...params}
               error={!!error}
               helperText={error}
               label="Manufacturers"
               fullWidth
               slotProps={{
                  input: {
                     ...params.InputProps,
                     endAdornment: (
                        <React.Fragment>
                           {isLoading ? <CircularProgress color="inherit" size={20}/> : null}
                           {params.InputProps.endAdornment}
                        </React.Fragment>
                     ),
                  }
               }}
            />
         )}
         renderTags={(value, getTagProps) =>
            value.map((manufacturer, index) => (
               <Chip
                  label={manufacturer.name}
                  {...getTagProps({index})}
                  key={manufacturer.id}
               />
            ))
         }
      />
   );
}