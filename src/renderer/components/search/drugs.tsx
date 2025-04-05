import * as React from "react";
import TextField from "@mui/material/TextField";
import Autocomplete from "@mui/material/Autocomplete";
import CircularProgress from "@mui/material/CircularProgress";
import Box from "@mui/material/Box";
import ListItem from "@mui/material/ListItem";
import ListItemText from "@mui/material/ListItemText";
import Chip from "@mui/material/Chip";
import HistoryIcon from "@mui/icons-material/History";
import MedicationIcon from "@mui/icons-material/Medication";
import PersonIcon from "@mui/icons-material/Person";
import {IDrug, IPatient} from "@src/types";
import {useAppSelector} from "@lib/redux-hooks";
import Fuse from "fuse.js";

// Interface for combined search results
type SearchResult = {
   id: number;
   label: string;
   type: 'drug' | 'patient' | 'history';
   data: IDrug | IPatient | string;
};

// Max number of history items to store
const MAX_HISTORY_ITEMS = 5;

export default function DrugSearch() {
   // Get data from Redux
   const {drugs, status: drugsStatus} = useAppSelector((state) => state.drugs);

   const [value, setValue] = React.useState<SearchResult | null>(null);
   const [inputValue, setInputValue] = React.useState('');
   const [options, setOptions] = React.useState<SearchResult[]>([]);
   const [open, setOpen] = React.useState(false);
   const [searchHistory, setSearchHistory] = React.useState<string[]>([]);

   const loading = drugsStatus === 'loading';

   // Initialize search history from localStorage
   React.useEffect(() => {
      const savedHistory = localStorage.getItem('searchHistory');
      if (savedHistory) {
         try {
            setSearchHistory(JSON.parse(savedHistory));
         } catch (e) {
            console.error('Failed to parse search history');
         }
      }
   }, []);

   // Create Fuse instances for fuzzy search
   const drugFuse = React.useMemo(
      () => new Fuse(drugs as IDrug[], {
         keys: ['tradeName', 'genericName', 'registrationNo'],
         threshold: 0.4,
         includeScore: true,
      }),
      [drugs]
   );

   // Add item to search history
   const addToHistory = (query: string) => {
      if (!query.trim() || query.length < 3) return;

      // Update history - remove duplicate if exists
      const newHistory = [
         query,
         ...searchHistory.filter(item => item !== query)
      ].slice(0, MAX_HISTORY_ITEMS);

      setSearchHistory(newHistory);
      localStorage.setItem('searchHistory', JSON.stringify(newHistory));
   };

   // Handle search with debounce
   React.useEffect(() => {
      if (!inputValue.trim()) {
         // Show history items when input is empty
         const historyOptions = searchHistory.map((item, index) => ({
            id: -1 - index, // Negative IDs for history items
            label: item,
            type: 'history' as const,
            data: item
         }));
         setOptions(historyOptions);
         return undefined;
      }

      let active = true;
      const timer = setTimeout(() => {
         if (active) {
            let newOptions: SearchResult[] = [];

            const drugResults = drugFuse.search(inputValue, {limit: 30});
            const mappedDrugResults = drugResults.map((result) => ({
               id: (result.item as IDrug).id,
               label: `${(result.item as IDrug).tradeName} (${(result.item as IDrug).genericName})`,
               type: 'drug' as const,
               data: result.item
            }));
            newOptions = [...newOptions, ...mappedDrugResults];

            // Limit combined results to improve performance
            setOptions(newOptions.slice(0, 60));
         }
      }, 300);

      return () => {
         active = false;
         clearTimeout(timer);
      };
   }, [inputValue, drugFuse, searchHistory]);


   // Render option with type indicator
   const renderOption = (props: React.HTMLAttributes<HTMLLIElement>, option: SearchResult) => {
      if (option.type === 'history') {
         return (
            <ListItem {...props} key={`history-${option.id}`} dense>
               <HistoryIcon fontSize="small" sx={{mr: 1, color: 'text.secondary'}}/>
               <ListItemText primary={option.label}/>
            </ListItem>
         );
      } else if (option.type === 'drug') {
         const drug = option.data as IDrug;
         return (
            <ListItem {...props} key={`drug-${drug.id}`} dense>
               <MedicationIcon fontSize="small" sx={{mr: 1, color: 'primary.main'}}/>
               <ListItemText
                  primary={drug.tradeName}
                  secondary={
                     <>
                        Generic: {drug.genericName}
                        <Chip
                           label={`Qty: ${drug.quantity?.toString()}`}
                           size="small"
                           variant="outlined"
                           sx={{ml: 1}}
                        />
                     </>
                  }
               />
            </ListItem>
         );
      } else {
         const patient = option.data as IPatient;
         return (
            <ListItem {...props} key={`patient-${patient.id}`} dense>
               <PersonIcon fontSize="small" sx={{mr: 1, color: 'secondary.main'}}/>
               <ListItemText
                  primary={`${patient.prefix} ${patient.name}`}
                  secondary={`${patient.email} • ${patient.mobile}`}
               />
            </ListItem>
         );
      }
   };



   // Handle selection
   const handleSelectionChange = (event: React.SyntheticEvent, newValue: SearchResult | null) => {
      setValue(newValue);
      if (newValue) {
         if (newValue.type === 'history') {
            // For history items, set the input value to the history item
            setInputValue(newValue.label);
         } else {
            // For drugs and patients, add the label to history
            addToHistory(newValue.label);
            console.log(`Selected ${newValue.type}:`, newValue.data);
            // Here you can navigate or perform actions based on the selection
         }
      }
   };

   return (
      <Box sx={{width: '100%'}}>
         <Autocomplete
            id="advanced-search"
            sx={{width: '100%'}}
            open={open}
            onOpen={() => setOpen(true)}
            onClose={() => setOpen(false)}
            value={value}
            onChange={handleSelectionChange}
            inputValue={inputValue}
            onInputChange={(event, newInputValue) => {
               setInputValue(newInputValue);
            }}
            isOptionEqualToValue={(option, value) =>
               option.id === value.id && option.type === value.type
            }
            getOptionLabel={(option) => option.label}
            renderOption={renderOption}
            groupBy={(option) => option.type}
            options={options}
            loading={loading}
            filterOptions={(x) => x} // Disable built-in filtering - we're using Fuse.js
            noOptionsText={loading ? "Loading..." : "No results found"}
            renderInput={(params) => (
               <TextField
                  {...params}
                  label={`Search drugs`}
                  onFocus={(e) => e.currentTarget.select()}
                  InputProps={{
                     ...params.InputProps,
                     endAdornment: (
                        <React.Fragment>
                           {loading ? <CircularProgress color="inherit" size={20}/> : null}
                           {params.InputProps.endAdornment}
                        </React.Fragment>
                     ),
                  }}
               />
            )}
         />
      </Box>
   );
}