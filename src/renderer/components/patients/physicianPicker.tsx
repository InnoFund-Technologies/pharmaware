import {Autocomplete, Chip, TextField} from "@mui/material";
import * as React from "react";
import {useEffect, useMemo, useState} from "react";
import {useAppDispatch, useAppSelector} from "@lib/redux-hooks";
import CircularProgress from "@mui/material/CircularProgress";
import {loadingState} from "@redux/types";
import {IPhysician} from "@src/types";
import {fetchPhysicians} from "@redux/slices/patients/physiciansSlice";

interface Props {
   error?: string;
   value?: IPhysician | number;
   onChange?: (value: IPhysician) => void;
}

export default function PhysicianPicker(props: Props) {
   const {error, value, onChange} = props;
   const [open, setOpen] = React.useState(false);
   const dispatch = useAppDispatch();
   const [newPhysician, setNewPhysician] = useState<IPhysician | null>(null)
   const {physicians, status} = useAppSelector((state) => state.physicians)

   const isLoading = useMemo(() => status === loadingState.loading, [status]);

   useEffect(() => {
      if (value) {
         if (typeof value === "number") {
            const physician = physicians.find((category) => category.id === value) ?? null
            return setNewPhysician(physician)
         }
         setNewPhysician(value)
      }

   }, [value]);

   useEffect(() => {
      if (open && status !== loadingState.succeeded) {
         dispatch(fetchPhysicians());
      }
   }, [open, dispatch]);

   return (
      <Autocomplete
         options={physicians}
         autoHighlight
         autoSelect
         open={open}
         onOpen={() => setOpen(true)}
         onClose={() => setOpen(false)}
         getOptionLabel={(option) => option.name}
         value={newPhysician}
         onChange={(event, newValue) => {
            if (event) {
               event.preventDefault();
               event.stopPropagation();
            }
            setNewPhysician(newValue)
            if (newValue) {
               onChange?.(newValue);
            }
         }}
         loading={isLoading}
         renderInput={(params) => (
            <TextField
               {...params}
               error={!!error}
               label="Physician"
               name="physician"
               fullWidth
               helperText={error}
               slotProps={{
                  input: {
                     ...params.InputProps,
                     endAdornment: (
                        <React.Fragment>
                           {isLoading ? <CircularProgress color="inherit" size={20}/> : null}
                           {params.InputProps.endAdornment}
                        </React.Fragment>
                     ),
                  },
               }}
            />
         )}
         renderTags={(value, getTagProps) =>
            value.map((category, index) => (
               <Chip
                  label={category.name}
                  {...getTagProps({index})}
                  key={category.id}
               />
            ))
         }
      />
   )
}