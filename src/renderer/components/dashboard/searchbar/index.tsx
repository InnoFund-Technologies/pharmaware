import * as React from "react";
import {KeyboardEvent} from "react";
import TextField from "@mui/material/TextField";
import Autocomplete, {AutocompleteRenderGroupParams} from "@mui/material/Autocomplete";
import CircularProgress from "@mui/material/CircularProgress";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import ListItem from "@mui/material/ListItem";
import ListItemText from "@mui/material/ListItemText";
import Chip from "@mui/material/Chip";
import Divider from "@mui/material/Divider";
import MedicationIcon from "@mui/icons-material/Medication";
import PersonIcon from "@mui/icons-material/Person";
import {IDrug, IPatient} from "@src/types";
import {useAppSelector} from "@renderer/lib/redux-hooks";
import Fuse from "fuse.js";
import {PersonOutlineOutlined as PatientIcon, Search as SearchIcon} from "@mui/icons-material";
import {useSearchHistory} from "@lib/hooks/useSearchHistory";
import {Stack} from "@mui/material";

// Interface for combined search results
type SearchResult = {
   id: number;
   label: string;
   type: "drug" | "patient" | "history";
   data: IDrug | IPatient | string;
};

export default function MainSearch() {
   const {addToHistory} = useSearchHistory(['drugs', 'patients', 'pages'], 3);
   const {drugs, status: drugsStatus} = useAppSelector((state) => state.drugs);
   const {patients, status: patientsStatus} = useAppSelector((state) => state.patients);

   const [value, setValue] = React.useState<SearchResult | null>(null);
   const [inputValue, setInputValue] = React.useState("");
   const [options, setOptions] = React.useState<SearchResult[]>([]);
   const [searchType, setSearchType] = React.useState<"drug" | "patient" | "all">("all");
   const [open, setOpen] = React.useState(false);

   const loading = drugsStatus === "loading" || patientsStatus === "loading";

   // Create Fuse instances for fuzzy search
   const drugFuse = React.useMemo(
      () =>
         new Fuse(drugs as IDrug[], {
            keys: ["tradeName", "genericName", "registrationNo"],
            threshold: 0.4,
            includeScore: true,
         }),
      [drugs]
   );

   const patientFuse = React.useMemo(
      () =>
         new Fuse(patients as IPatient[], {
            keys: ["name", "email", "mobile"],
            threshold: 0.4,
            includeScore: true,
         }),
      [patients]
   );

   // Function to get default options when input is empty
   const getDefaultOptions = React.useCallback(() => {
      let defaultOptions: SearchResult[] = [];

      if (searchType === "drug" || searchType === "all") {
         const defaultDrugs = drugs.slice(0, 5).map((drug) => ({
            id: drug.id,
            label: `${drug.tradeName} (${drug.genericName})`,
            type: "drug" as const,
            data: drug,
         }));
         defaultOptions = [...defaultOptions, ...defaultDrugs];
      }

      if (searchType === "patient" || searchType === "all") {
         const defaultPatients = patients.slice(0, 5).map((patient) => ({
            id: patient.id,
            label: `${patient.prefix} ${patient.name}`,
            type: "patient" as const,
            data: patient,
         }));
         defaultOptions = [...defaultOptions, ...defaultPatients];
      }

      return defaultOptions;
   }, [drugs, patients, searchType]);

   // Handle search with debounce and default options
   React.useEffect(() => {
      if (!open) {
         setOptions([]);
         return undefined;
      }

      if (!inputValue.trim()) {
         // Show default options when input is empty and dropdown is open
         setOptions(getDefaultOptions());
         return undefined;
      }

      let active = true;
      const timer = setTimeout(() => {
         if (active) {
            let newOptions: SearchResult[] = [];

            // Search drugs if needed
            if (searchType === "drug" || searchType === "all") {
               const drugResults = drugFuse.search(inputValue, {limit: 30});
               const mappedDrugResults = drugResults.map((result) => ({
                  id: (result.item as IDrug).id,
                  label: `${(result.item as IDrug).tradeName} (${(result.item as IDrug).genericName})`,
                  type: "drug" as const,
                  data: result.item,
               }));
               newOptions = [...newOptions, ...mappedDrugResults];
            }

            // Search patients if needed
            if (searchType === "patient" || searchType === "all") {
               const patientResults = patientFuse.search(inputValue, {limit: 30});
               const mappedPatientResults = patientResults.map((result) => ({
                  id: (result.item as IPatient).id,
                  label: `${(result.item as IPatient).prefix} ${(result.item as IPatient).name}`,
                  type: "patient" as const,
                  data: result.item,
               }));
               newOptions = [...newOptions, ...mappedPatientResults];
            }

            // Limit combined results to improve performance
            setOptions(newOptions.slice(0, 60));
         }
      }, 300);

      return () => {
         active = false;
         clearTimeout(timer);
      };
   }, [inputValue, searchType, drugFuse, patientFuse, open, getDefaultOptions]);

   // Handle search type change
   const handleTabChange = (_: unknown, newValue: "drug" | "patient" | "all") => {
      setSearchType(newValue);
      setInputValue(""); // Clear search when changing tabs
      setOptions([]);
   };

   // Render option with type indicator
   const renderOption = (props: React.HTMLAttributes<HTMLLIElement>, option: SearchResult) => {
      if (option.type === "drug") {
         const drug = option.data as IDrug;
         return (
            <ListItem {...props} key={`drug-${drug.id}`} dense>
               <MedicationIcon fontSize="small" sx={{mr: 1, color: "primary.main"}}/>
               <ListItemText
                  primary={drug.tradeName}
                  secondary={
                     <>
                        Generic: {drug.genericName}
                        <Chip
                           label={`Qty: ${drug.quantity?.toString()}`}
                           size="small"
                           component="span"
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
               <PersonIcon fontSize="small" sx={{mr: 1, color: "secondary.main"}}/>
               <ListItemText
                  primary={`${patient.prefix} ${patient.name}`}
                  secondary={`${patient.email} • ${patient.mobile}`}
               />
            </ListItem>
         );
      }
   };

   // Group header rendering
   const renderGroup = (params: AutocompleteRenderGroupParams) => {
      const {group} = params;

      const icon = group === "drug" ? (
         <MedicationIcon fontSize="small"/>
      ) : (
         <PersonIcon fontSize="small"/>
      );

      return (
         <React.Fragment key={group}>
            {
               searchType === "all" && (
                  <>
                     <Box sx={{p: 1, backgroundColor: "background.default"}}>
                        <Typography variant="overline" display="flex" alignItems="center">
                           {icon}
                           <Box component="span" sx={{ml: 1}}>
                              {group === "drug" ? "Drugs" : "Patients"}
                           </Box>
                        </Typography>
                     </Box>
                     <Divider/>
                  </>
               )
            }
            {params.children}
         </React.Fragment>
      );
   };

   // Handle selection
   const handleSelectionChange = (_: unknown, newValue: SearchResult | null) => {
      setValue(newValue);
      if (newValue) {
         // Add the selection to appropriate history based on type
         addToHistory(newValue.label, newValue.type === "drug" ? "drugs" : "patients");
         console.log(`Selected ${newValue.type}:`, newValue.data);
         // Here you can navigate or perform actions based on the selection
      }
   };


   const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
      // Filter by type shortcuts
      if (event.ctrlKey || event.metaKey) {
         if (event.key === 'a') {
            event.preventDefault();
            setSearchType('all');
         } else if (event.key === 'd') {
            event.preventDefault();
            setSearchType('drug');
         } else if (event.key === 'p') {
            event.preventDefault();
            setSearchType('patient');
         }
      }

      // Handle Tab key for navigating between filter chips when dropdown is open
      if (event.key === 'Tab' && open) {
         event.preventDefault();
         if (event.shiftKey) {
            // Shift+Tab navigates backwards through filter options
            if (searchType === 'all') {
               setSearchType('patient');
            } else if (searchType === 'drug') {
               setSearchType('all');
            } else if (searchType === 'patient') {
               setSearchType('drug');
            }
         } else {
            // Tab navigates forward through filter options
            if (searchType === 'all') {
               setSearchType('drug');
            } else if (searchType === 'drug') {
               setSearchType('patient');
            } else if (searchType === 'patient') {
               setSearchType('all');
            }
         }
      }
   };

   return (
      <Box sx={{width: "100%"}}>
         <Stack sx={{mb: 2}} spacing={2} direction="row">
            <Chip
               label="All (Ctrl+A)"
               icon={<SearchIcon/>}
               onClick={() => handleTabChange(null, "all")}
               color={searchType === "all" ? "primary" : "default"}
               clickable
               sx={{borderRadius: 2}}
            />
            <Chip
               label="Drugs (Ctrl+D)"
               icon={<MedicationIcon/>}
               onClick={() => handleTabChange(null, "drug")}
               color={searchType === "drug" ? "primary" : "default"}
               clickable
               sx={{borderRadius: 2}}
            />
            <Chip
               label="Patients (Ctrl+P)"
               icon={<PatientIcon/>}
               onClick={() => handleTabChange(null, "patient")}
               color={searchType === "patient" ? "primary" : "default"}
               clickable
               sx={{borderRadius: 2}}
            />
         </Stack>

         <Autocomplete
            id="main-search"
            sx={{width: "100%"}}
            slotProps={{
               paper: {
                  elevation: 2,
               },
               listbox: {
                  sx: {
                     maxHeight: 400,
                  }
               }
            }}
            open={open}
            onOpen={() => setOpen(true)}
            onClose={() => setOpen(false)}
            value={value}
            onChange={handleSelectionChange}
            onKeyDown={handleKeyDown}
            inputValue={inputValue}
            onInputChange={(_, newInputValue) => {
               setInputValue(newInputValue);
            }}
            isOptionEqualToValue={(option, value) =>
               option.id === value.id && option.type === value.type
            }
            getOptionLabel={(option) => option.label}
            renderOption={renderOption}
            groupBy={(option) => option.type}
            renderGroup={renderGroup}
            options={options}
            loading={loading}
            filterOptions={(x) => x} // Disable built-in filtering - we're using Fuse.js
            noOptionsText={loading ? "Loading..." : "No results found"}
            renderInput={(params) => (
               <TextField
                  {...params}
                  label={`Search ${searchType === "all" ? "drugs and patients" : searchType}`}
                  onFocus={(e) => e.currentTarget.select()}
                  slotProps={{
                     input: {
                        ...params.InputProps,
                        endAdornment: (
                           <React.Fragment>
                              {loading ? <CircularProgress color="inherit" size={20}/> : null}
                              {params.InputProps.endAdornment}
                           </React.Fragment>
                        ),
                     },
                  }}
               />
            )}
         />
      </Box>
   );
}