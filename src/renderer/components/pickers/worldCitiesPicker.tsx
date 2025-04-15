import * as React from 'react';
import {SyntheticEvent, useEffect, useMemo, useState} from 'react';
import TextField, {TextFieldProps} from '@mui/material/TextField';
import Autocomplete from '@mui/material/Autocomplete';
import {useAppDispatch, useAppSelector} from "@lib/redux-hooks";
import {loadingState} from "@redux/types";
import {fetchCountries} from "@redux/slices/worldCities/countriesSlice";
import {Stack} from "@mui/material";
import {clearCities, searchCities} from "@redux/slices/worldCities/citiesSlice";
import {ICity, ICountry} from "@src/types";
import CircularProgress from "@mui/material/CircularProgress";

interface Selected {
   country: ICountry | null;
   city?: ICity | null;
}

interface Props {
   onChange?: (event: SyntheticEvent<Element, Event>, index: number, value: {
      countryIso2: string;
      cityId?: number;
   } | null) => void;
   index?: number;
   slotProps?: {
      country?: TextFieldProps & { onChange?: () => void };
      city?: TextFieldProps & { onChange?: () => void };
   };
}

export default function WorldCitiesPicker(props: Props) {
   const {onChange, index = 0, slotProps} = props;
   const [inputValue, setInputValue] = useState('');
   const [open, setOpen] = React.useState(false);
   const dispatch = useAppDispatch();
   const [selected, setSelected] = useState<Selected>({
      country: null,
      city: null
   });
   const {countries, countriesStatus} = useAppSelector((state) => state.countries);
   const {cities, status} = useAppSelector((state) => state.cities);
   const isLoading = useMemo(() => status === loadingState.loading, [status]);

   useEffect(() => {
      if (open && countriesStatus !== loadingState.succeeded) {
         dispatch(fetchCountries());
      }
   }, [open, countriesStatus]);

   useEffect(() => {
      const searchTimer = setTimeout(() => {
         if (inputValue.length >= 2) {
            dispatch(searchCities({
               query: inputValue,
               countryIso2: selected.country?.iso2,
               limit: 10
            }));
         }
      }, 400);

      return () => clearTimeout(searchTimer);
   }, [inputValue, selected.country]);

   return (
      <Stack direction="row" spacing={3} sx={{flexGrow: 1}}>
         <Autocomplete
            disablePortal
            open={open}
            onOpen={() => setOpen(true)}
            onClose={() => setOpen(false)}
            fullWidth
            value={selected.country}
            loading={countriesStatus === loadingState.loading}
            isOptionEqualToValue={(option, value) => option.iso2 === value?.iso2}
            onChange={(event, value) => {
               if (value) {
                  setSelected({country: value, city: null});
                  onChange?.(event, index, {countryIso2: value.iso2})
                  // Clear cities when country changes
                  dispatch(clearCities());
               } else {
                  setSelected({country: null, city: null});
                  onChange?.(event, index, null)
                  dispatch(clearCities());
               }
               slotProps?.country?.onChange?.()
            }}
            getOptionLabel={(option) => option?.name || ''}
            options={countries}
            renderInput={(params) => <TextField {...params} name="country" {...slotProps?.country} label="Country"/>}
         />
         <Autocomplete
            disablePortal
            fullWidth
            value={selected.city}
            inputValue={inputValue}
            onOpen={() => {
               dispatch(searchCities({countryIso2: selected.country?.iso2}))
            }}
            loading={isLoading}
            disabled={!selected.country}
            noOptionsText={!selected.country ? "Select a country" : cities.length === 0 && inputValue.length < 2 ? `Search cities in ${selected.country.name}` : "No cities found."}
            isOptionEqualToValue={(option, value) => option.countryIso2 === value?.countryIso2}
            onChange={(event, city) => {
               setSelected((prev) => {
                  onChange?.(event, index, selected.country ? {
                     countryIso2: selected.country?.iso2,
                     cityId: city?.id
                  } : null)
                  return ({...prev, city})
               });
               slotProps?.city?.onChange?.()
            }}
            onInputChange={(_, city) => {
               setInputValue(city)
            }}
            getOptionLabel={(option) => option?.name || ''}
            options={cities}
            renderInput={(params) => (
               <TextField
                  name="city"
                  {...slotProps?.city}
                  {...params}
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
                  label="City"/>
            )}
         />
      </Stack>
   );
}