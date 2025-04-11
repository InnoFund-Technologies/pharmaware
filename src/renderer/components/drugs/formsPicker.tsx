import {Autocomplete, Chip, TextField} from "@mui/material";
import * as React from "react";
import {useEffect, useMemo} from "react";
import {useAppDispatch, useAppSelector} from "@lib/redux-hooks";
import CircularProgress from "@mui/material/CircularProgress";
import {loadingState} from "@redux/types";
import {fetchForms} from "@redux/slices/drugs/formsSlice";
import {IDrugForm} from "@src/types";

interface Props {
   error?: string;
   value?: IDrugForm[];
   onChange?: (value: IDrugForm[]) => void;
}

export default function FormsPicker(props: Props) {
   const {error, value = [], onChange} = props;
   const [selected, setSelected] = React.useState<IDrugForm[]>(value);
   const dispatch = useAppDispatch();
   const {forms, status} = useAppSelector((state) => state.forms);

   const isLoading = useMemo(() => status === loadingState.loading, [status]);

   useEffect(() => {
      if (status !== loadingState.succeeded) {
         dispatch(fetchForms());
      }
   }, []);

   return (
      <Autocomplete
         options={forms}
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
               label="Form"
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
                  label={manufacturer.code}
                  {...getTagProps({index})}
                  key={manufacturer.id}
               />
            ))
         }
      />
   );
}