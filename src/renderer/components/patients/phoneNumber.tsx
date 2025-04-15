import * as React from 'react';
import {ChangeEvent, useCallback, useEffect, useMemo, useRef} from 'react';
import {styled} from '@mui/material/styles';
import Popper from '@mui/material/Popper';
import ClickAwayListener from '@mui/material/ClickAwayListener';
import Autocomplete, {autocompleteClasses,} from '@mui/material/Autocomplete';
import {TextFieldProps} from "@mui/material/TextField";
import {Button, IconButton, InputAdornment, InputBase} from "@mui/material";
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
import {useSearchHistory} from "@lib/hooks/useSearchHistory";
import CloseIcon from "@mui/icons-material/Close";
import FlagIcon from '@mui/icons-material/Flag';
import {useAppDispatch, useAppSelector} from "@lib/redux-hooks";
import phoneCodes from "@components/patients/phoneCodes";
import {ICountry} from "@src/types";
import MaskedInput from "@components/ui/maskedInput";
import {loadingState} from "@redux/types";
import {fetchCountries} from "@redux/slices/worldCities/countriesSlice";

interface PopperComponentProps {
   anchorEl?: unknown;
   disablePortal?: boolean;
   open: boolean;
}

const StyledAutocompletePopper = styled('div')(({theme}) => ({
   [`& .${autocompleteClasses.paper}`]: {
      boxShadow: 'none',
      border: 'none',
      borderRadius: 0,
      margin: 0,
      color: 'inherit',
   },
   [`& .${autocompleteClasses.listbox}`]: {
      padding: 0,
      backgroundColor: 'transparent',
      [`& .${autocompleteClasses.option}`]: {
         minHeight: 'auto',
         alignItems: 'flex-start',
         padding: 8,
         '&[aria-selected="true"]': {
            backgroundColor: 'transparent',
         },
         [`&.${autocompleteClasses.focused}, &.${autocompleteClasses.focused}[aria-selected="true"]`]:
            {
               backgroundColor: theme.palette.action.hover,
            },
      },
   },
   [`&.${autocompleteClasses.popperDisablePortal}`]: {
      position: 'relative',
   },
}));

const StyledInput = styled(InputBase)(({theme}) => ({
   padding: 10,
   width: '100%',
   borderBottom: `1px solid ${theme.palette.divider}`,
   '& input': {
      borderRadius: 8,
      padding: `8px 16px`,
      transition: theme.transitions.create(['border-color', 'box-shadow']),
      border: `1px solid ${theme.palette.divider}`,
      '&:focus': {
         borderColor: theme.palette.primary.main,
      },
   },
}));

function PopperComponent(props: PopperComponentProps) {
   const {disablePortal, anchorEl, open, ...other} = props;
   return <StyledAutocompletePopper {...other} />;
}

const StyledPopper = styled(Popper)(({theme}) => ({
   border: `1px solid ${theme.palette.divider}`,
   backgroundColor: theme.palette.background.default,
   boxShadow: theme.shadows[8],
   color: '#24292e',
   borderRadius: 8,
   zIndex: theme.zIndex.modal,
   ...theme.applyStyles('dark', {
      border: `1px solid ${theme.palette.divider}`,
      boxShadow: theme.shadows[8],
      color: '#c9d1d9',
   }),
}));

interface CountryCodePickerProps {
   anchorEl: HTMLDivElement | null;
   inputRef: HTMLInputElement | null;
   selectedCountry: ICountry | null
   setSelectedCountry: (country: ICountry) => void;
}

function CountryCodePicker(props: CountryCodePickerProps) {
   const {anchorEl, inputRef, selectedCountry, setSelectedCountry} = props;
   const dispatch = useAppDispatch();
   const {addToHistory, searchHistory,} = useSearchHistory(['countryCode'], 1);
   const [open, setOpen] = React.useState(false);
   const {countries, countriesStatus} = useAppSelector((state) => state.countries)
   const [inputValue, setInputValue] = React.useState('');

   useEffect(() => {
      const history = searchHistory['countryCode'][0]
      if (history) {
         setSelectedCountry(JSON.parse(history.term));
      }
   }, [searchHistory]);

   useEffect(() => {
      if (anchorEl && countriesStatus !== loadingState.succeeded) {
         dispatch(fetchCountries());
      }
   }, [anchorEl, countriesStatus]);

   const getFlagEmoji = (iso2: string): string => {
      if (!iso2 || iso2.length !== 2) return '🏳️'; // Fallback flag
      const codePoints = iso2
         .toUpperCase()
         .split('')
         .map((char) => 0x1f1e6 + char.charCodeAt(0) - 65);
      return String.fromCodePoint(...codePoints);
   };


   const handleClick = useCallback(() => {
      setOpen(true);
   }, [])

   const handleClose = () => {
      if (inputRef) {
         inputRef.focus();
      }
      setInputValue('')
      setOpen(false);
   };

   const handleSelect = (country: ICountry) => {
      setSelectedCountry(country);
      handleClose();
   };

   const id = open ? 'country-code-selector' : undefined;

   return (
      <React.Fragment>
         <Button
            disableRipple
            type="button"
            loading={countriesStatus === loadingState.loading}
            aria-describedby={id}
            onClick={handleClick} sx={{fontSize: 20}}
            endIcon={<ArrowDropDownIcon/>}>
            {selectedCountry ? getFlagEmoji(selectedCountry.iso2) : <FlagIcon color="disabled"/>}
         </Button>
         <StyledPopper
            id={id} open={open} anchorEl={anchorEl} placement="bottom"
            sx={{width: anchorEl?.clientWidth}}>
            <ClickAwayListener onClickAway={handleClose}>
               <div>
                  <Autocomplete
                     open
                     value={selectedCountry}
                     onChange={(_, newValue) => {
                        if (newValue) {
                           addToHistory(JSON.stringify(newValue), "countryCode")
                           handleSelect(newValue);
                        }
                     }}
                     onClose={(_, reason) => {
                        if (['escape', 'blur', 'selectOption'].includes(reason)) {
                           handleClose();
                        }
                     }}
                     onInputChange={(_, value) => {
                        setInputValue(value);
                     }}
                     inputValue={inputValue}
                     noOptionsText="No country codes found"
                     isOptionEqualToValue={(option, value) => option.name === value.name}
                     options={countries}
                     getOptionLabel={(option) => `${getFlagEmoji(option.iso2)}  ${option.name} ${phoneCodes[option.iso2]}`}
                     renderInput={(params) => {
                        const {value, ...inputProps} = params.inputProps
                        return (
                           <StyledInput
                              tabIndex={0}
                              ref={params.InputProps.ref}
                              autoFocus
                              type="text"
                              inputProps={inputProps}
                              placeholder="Search here"
                           />
                        )
                     }}
                     slots={{
                        popper: PopperComponent,
                     }}
                  />
               </div>
            </ClickAwayListener>
         </StyledPopper>
      </React.Fragment>
   );
}

interface Props {
   onChange?: (event: ChangeEvent<HTMLInputElement>, phoneNumber: string) => void;
}

export default function PhoneNumber(props: Omit<TextFieldProps, 'type'> & Props) {
   const {onChange, ...other} = props;
   const [anchorEl, setAnchorEl] = React.useState<null | HTMLDivElement>(null);
   const inputRef = useRef<HTMLInputElement | null>(null);
   const [selectedCountry, setSelectedCountry] = React.useState<ICountry | null>(null);
   const [value, setValue] = React.useState('');
   const phoneCode = useMemo(() => phoneCodes[selectedCountry?.iso2 ?? 'ZW'], [selectedCountry]);

   const getFormat = (countryCode: string | undefined): string => {
      switch (countryCode) {
         case '+1': // US, Canada, etc.
            return '(###) ###-####';
         case '+91': // India
            return '##### #####';
         case '+86': // China
            return '### #### ####';
         case '+81': // Japan
            return '###-####-####';
         case '+55': // Brazil
            return '(##) #####-####';
         case '+33': // France
            return '## ## ## ## ##';
         case '+49': // Germany
         case '+44': // UK
            return '#### ######';
         default:
            return '### ### ####';
      }
   };

   const format = useMemo(() => getFormat(phoneCode), [phoneCode]);

   const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
      const phoneNumber = event.target.value;
      setValue(phoneNumber);
      onChange?.(event, `${phoneCode}.${phoneNumber}`);
   }

   const handleClear = () => {
      setValue('')
      setSelectedCountry(null);
      inputRef.current?.focus();
   }

   return (
      <>
         <input hidden value={phoneCode} onChange={() => null} tabIndex={-1} name="phoneCode"/>
         <MaskedInput
            {...other}
            format={format}
            value={value}
            ref={inputRef}
            tabIndex={1}
            onChange={handleChange}
            fullWidth
            slotProps={{
               input: {
                  ref: setAnchorEl,
                  startAdornment: (
                     <InputAdornment position="start">
                        <CountryCodePicker
                           anchorEl={anchorEl}
                           inputRef={inputRef.current}
                           selectedCountry={selectedCountry}
                           setSelectedCountry={setSelectedCountry}
                        />
                     </InputAdornment>
                  ),
                  endAdornment: (value || selectedCountry) && (
                     <InputAdornment position="end">
                        <IconButton onClick={handleClear} tabIndex={-1} size="small" edge="end">
                           <CloseIcon fontSize="small"/>
                        </IconButton>
                     </InputAdornment>
                  )
               }
            }}
         />
      </>
   )
}