import * as React from 'react';
import {SyntheticEvent, useCallback, useEffect, useMemo, useState} from 'react';
import TextField from '@mui/material/TextField';
import Autocomplete from '@mui/material/Autocomplete';
import {useAppDispatch, useAppSelector} from '@lib/redux-hooks';
import {loadingState} from '@redux/types';
import {IPatient} from '@src/types';
import CircularProgress from '@mui/material/CircularProgress';
import Fuse from 'fuse.js';
import {addPatients, fetchPatients} from '@redux/slices/patients/patientsSlice';
import {debounce} from '@mui/material';
import api from '@lib/api';
import {useSnackbar} from "@components/ui/snackbar";

interface Props {
   onChange?: (event: SyntheticEvent<Element, Event>, value: IPatient[]) => void;
   label?: string;
}

export default function PatientPicker(props: Props) {
   const {onChange, label} = props;
   const snackbar = useSnackbar();
   const [inputValue, setInputValue] = useState('');
   const [open, setOpen] = useState(false);
   const [options, setOptions] = useState<IPatient[]>([]);
   const dispatch = useAppDispatch();
   const {patients, status} = useAppSelector((state) => state.patients);
   const isLoading = useMemo(() => status === loadingState.loading, [status]);

   const patientFuse = useMemo(
      () =>
         new Fuse(patients as IPatient[], {
            keys: ['name', 'email', 'mobile'],
            threshold: 0.4,
         }),
      [patients]
   );

   // Load initial patients when component mounts
   useEffect(() => {
      if (patients.length === 0) {
         dispatch(fetchPatients({limit: 2}));
      }
   }, [dispatch]);

   // Sync options with patients only when search term is empty
   useEffect(() => {
      if (inputValue === '') {
         setOptions(patients);
      }
   }, [patients, inputValue]);

   // Handle search with debounce
   const debouncedSearch = useMemo(
      () =>
         debounce(async (searchTerm: string) => {
            if (searchTerm.length >= 1) {
               const fuseResults = patientFuse.search(searchTerm).map((result) => result.item);

               if (fuseResults.length > 0) {
                  setOptions(fuseResults);
               } else {
                  try {
                     const searchParams = new URLSearchParams({
                        query: searchTerm,
                        limit: '10',
                     });
                     const response = await api.get(`patients?${searchParams.toString()}`);
                     if (!response.ok) {
                        return snackbar.error('Failed to fetch patients');
                     }
                     const {data} = await response.json();
                     // Deduplicate options against existing patients
                     const uniquePatients = data?.filter(
                        (p: IPatient) => !patients.some((existing) => existing.id === p.id)
                     );
                     setOptions(uniquePatients);
                     if (uniquePatients.length > 0) {
                        dispatch(addPatients(uniquePatients));
                     }
                  } catch (error) {
                     console.error('Search failed:', error);
                     setOptions([]);
                  }
               }
            } else {
               setOptions(patients);
            }
         }, 400),
      [patientFuse, patients, dispatch]
   );

   const handleInputChange = useCallback(
      async (searchTerm: string) => {
         setInputValue(searchTerm);
         await debouncedSearch(searchTerm);
      },
      [debouncedSearch]
   );

   return (
      <Autocomplete
         disablePortal
         fullWidth
         multiple
         open={open}
         options={options}
         onOpen={() => setOpen(true)}
         onClose={() => setOpen(false)}
         inputValue={inputValue}
         loading={isLoading}
         filterSelectedOptions
         noOptionsText={patients.length > 0 ? "Search patients" : 'No patients found.'}
         isOptionEqualToValue={(option, value) => option.id === value?.id}
         onChange={(event, newValue) => {
            onChange?.(event, newValue);
         }}
         onInputChange={(_, newValue) => {
            handleInputChange(newValue).then();
         }}
         getOptionLabel={(option) => (option?.name || '')}
         renderInput={(params) => (
            <TextField
               {...params}
               slotProps={{
                  input: {
                     ...params.InputProps,
                     endAdornment: (
                        <React.Fragment>
                           {isLoading ? <CircularProgress color='inherit' size={20}/> : null}
                           {params.InputProps.endAdornment}
                        </React.Fragment>
                     ),
                  },
               }}
               label={label ?? 'Patients'}
            />
         )}
      />
   );
}