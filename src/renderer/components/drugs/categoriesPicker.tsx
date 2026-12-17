import {Autocomplete, Chip, TextField} from "@mui/material";
import * as React from "react";
import {useEffect, useMemo} from "react";
import {useAppDispatch, useAppSelector} from "@lib/redux-hooks";
import CircularProgress from "@mui/material/CircularProgress";
import {loadingState} from "@redux/types";
import {IDrugCategory} from "@src/types";
import {fetchCategories} from "@redux/slices/drugs/categoriesSlice";

interface Props {
   error?: string;
   value?: number;
   onChange?: (value: IDrugCategory) => void;
}

export default function CategoriesPicker(props: Props) {
   const {error, value = -1, onChange} = props;
   const dispatch = useAppDispatch();
   const {categories, status} = useAppSelector((state) => state.categories)

   const isLoading = useMemo(() => status === loadingState.loading, [status]);

   useEffect(() => {
      if (status !== loadingState.succeeded) {
         dispatch(fetchCategories());
      }
   }, []);


   const category = useMemo(() => categories.find((category) => category.id === value) ?? null, [categories, value]);

   return (
      <Autocomplete
         options={categories}
         autoHighlight
         autoSelect
         getOptionLabel={(option) => option.code}
         value={category}
         onChange={(_, newValue) => {
            if (newValue) {
               if (onChange) {
                  onChange(newValue);
               }
            }
         }}
         loading={isLoading}
         renderInput={(params) => (
            <TextField
               {...params}
               error={!!error}
               label="Category"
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
                  label={category.code}
                  {...getTagProps({index})}
                  key={category.id}
               />
            ))
         }
      />
   )
}