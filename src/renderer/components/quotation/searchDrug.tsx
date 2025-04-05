import {
   Alert,
   Autocomplete,
   Box,
   Button,
   Chip,
   DialogActions,
   DialogContent,
   DialogTitle,
   Divider,
   IconButton,
   InputAdornment,
   Paper,
   Stack,
   styled,
   Table,
   TableBody,
   TableCell,
   TableContainer,
   TableHead,
   TableRow,
   TextField,
   Typography
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import CloseIcon from "@mui/icons-material/Close";
import {grey} from "@mui/material/colors";
import * as React from "react";
import {IDrug} from "@src/types";
import {useAppSelector, useDispatchAction} from "@lib/redux-hooks";

// Extended IDrug interface to include quantity, dosage and price info
interface IDrugWithDetails extends IDrug {
   quantity: number;
   dosageType: string;
   dosageInitials: string;
   dosageStatement: string;
   unitPrice: number;
   totalPrice: number;
   repeats: number;
}

// Styled components
const Label = styled('label', {
   shouldForwardProp: (prop) => prop !== 'focus',
})<{ focus: boolean }>(({theme, focus}) => {
   const bgColor = () => {
      if (theme.palette.mode === 'light') {
         return grey[300];
      }
      return focus ? 'rgb(50 50 50)' : 'rgb(0 0 0 / 26%)';
   };
   return {
      margin: 0,
      backgroundColor: bgColor(),
      height: theme.spacing(4.5),
      whiteSpace: 'nowrap',
      padding: '0.375rem 0.75rem',
      borderRadius: '0.25rem 0 0 0.25rem',
      flex: 1,
      maxWidth: 80,
   };
});

interface Props {
   searchTerm: string;
   searchResults: IDrug[];
   setSearchTerm: (term: string) => void;
   handleSearch: () => void;
   addDrugToQuotation: (drug: IDrugWithDetails) => void;
}

export default function SearchDrug(props: Props) {
   const {searchTerm, searchResults, handleSearch, setSearchTerm, addDrugToQuotation} = props;
   const {closeModal} = useDispatchAction();

   // State for selected drug and quantity
   const [selectedDrugs, setSelectedDrugs] = React.useState<IDrugWithDetails[]>([]);
   const {dosages} = useAppSelector((state) => state.dosages);
   const [currentDrug, setCurrentDrug] = React.useState<IDrugWithDetails | null>(null);
   const searchInputRef = React.useRef<HTMLInputElement>(null);
   const quantityInputsRef = React.useRef<(HTMLInputElement | null)[]>([]);
   const dosageInitialsRef = React.useRef<HTMLInputElement | null>(null);
   const dosageTypeRef = React.useRef<HTMLInputElement | null>(null);

   // Calculate repeats based on dosage type and quantity
   const calculateRepeats = (dosageType: string, quantity: number): number => {
      switch (dosageType.toUpperCase()) {
         case 'D': // Daily
            return Math.ceil(quantity);
         case 'B': // Twice daily
            return Math.ceil(quantity / 2);
         case 'T': // Three times daily
            return Math.ceil(quantity / 3);
         case 'Q': // Four times daily
            return Math.ceil(quantity / 4);
         case 'W': // Weekly
            return Math.ceil(quantity / 7);
         default:
            return quantity;
      }
   };

   // Get dosage statement from initials
   const getDosageStatement = (dsgInitials: string): string => {
      const matchedDosage = dosages.find(d => d.code.toLowerCase() === dsgInitials.toLowerCase());
      return matchedDosage ? matchedDosage.instruction : "";
   };

   // Calculate or update price
   const calculatePrice = (drug: IDrugWithDetails): number => {
      // Simplified calculation - in real app would use actual price from API
      const basePrice = drug.unitPrice || 10.00; // Default price if not provided
      return parseFloat((basePrice * drug.quantity).toFixed(2));
   };

   // Add drug to selected drugs list
   const addDrugToSelection = (drug: IDrug) => {
      if (!drug) return;

      const enhancedDrug: IDrugWithDetails = {
         ...drug,
         quantity: 1,
         dosageType: "",
         dosageInitials: "",
         dosageStatement: "",
         unitPrice: 10.00, // Default price if not provided
         totalPrice: 10.00,
         repeats: 1
      };

      setCurrentDrug(enhancedDrug);

      // Focus on quantity input after selecting a drug
      setTimeout(() => {
         if (quantityInputsRef.current[0]) {
            quantityInputsRef.current[0]?.focus();
         }
      }, 0);
   };

   // Update quantity
   const updateQuantity = (_: number, newQuantity: number) => {
      if (!currentDrug) return;

      const updatedDrug = {
         ...currentDrug,
         quantity: newQuantity > 0 ? newQuantity : 1,
      };

      // Update repeats based on dosage type
      updatedDrug.repeats = calculateRepeats(updatedDrug.dosageType, updatedDrug.quantity);

      // Update price
      updatedDrug.totalPrice = calculatePrice(updatedDrug);

      setCurrentDrug(updatedDrug);
   };

   // Handle keyboard navigation
   const handleKeyDown = (e: React.KeyboardEvent, fieldType: string) => {
      if (e.key === "Backspace" && (e.target as HTMLInputElement).value === "") {
         e.preventDefault();

         if (fieldType === "search") {
            // Nothing to do, already at first field
         } else if (fieldType === "quantity") {
            searchInputRef.current?.focus();
         } else if (fieldType === "dosageType") {
            quantityInputsRef.current[0]?.focus();
         } else if (fieldType === "dosageInitials") {
            dosageTypeRef.current?.focus();
         }
      } else if (e.key === "Enter") {
         e.preventDefault();

         if (fieldType === "search") {
            handleSearch();
         } else if (fieldType === "quantity") {
            dosageTypeRef.current?.focus();
         } else if (fieldType === "dosageType") {
            dosageInitialsRef.current?.focus();
         } else if (fieldType === "dosageInitials") {
            if (currentDrug) {
               submitDrug();
            }
         }
      }
   };

   // Submit drug to quotation
   const submitDrug = () => {
      if (!currentDrug) return;

      // Final calculation of price and repeats
      const finalDrug = {
         ...currentDrug,
         repeats: calculateRepeats(currentDrug.dosageType, currentDrug.quantity),
         totalPrice: calculatePrice(currentDrug)
      };

      // Add to selected drugs
      setSelectedDrugs([...selectedDrugs, finalDrug]);

      // Add to quotation (parent component)
      addDrugToQuotation(finalDrug);

      // Reset current drug
      setCurrentDrug(null);

      // Focus back on search
      searchInputRef.current?.focus();
   };

   // Remove a drug from selection
   const removeDrug = (index: number) => {
      const newDrugs = [...selectedDrugs];
      newDrugs.splice(index, 1);
      setSelectedDrugs(newDrugs);
   };

   return (
      <>
         <DialogTitle>
            <Stack direction="row" justifyContent="space-between" alignItems="center">
               <Typography variant="h6">Search Medications</Typography>
               <IconButton onClick={closeModal} size="small">
                  <CloseIcon/>
               </IconButton>
            </Stack>
         </DialogTitle>

         <DialogContent>
            <Stack spacing={3}>
               {/* Search Section */}
               <Box sx={{display: 'flex', alignItems: 'center', mb: 2}}>
                  <TextField
                     fullWidth
                     label="Search Medication"
                     variant="outlined"
                     value={searchTerm}
                     onChange={(e) => setSearchTerm(e.target.value)}
                     onKeyDown={(e) => handleKeyDown(e, "search")}
                     slotProps={{
                        input: {
                           endAdornment: (
                              <InputAdornment position="end">
                                 <IconButton onClick={handleSearch} edge="end">
                                    <SearchIcon/>
                                 </IconButton>
                              </InputAdornment>
                           ),
                        }
                     }}
                     inputRef={searchInputRef}
                     autoFocus
                  />
               </Box>

               {/* Search Results */}
               {searchResults.length > 0 && (
                  <Paper elevation={0} sx={{py: 2}} variant="outlined">
                     <TableContainer sx={{maxHeight: 200}}>
                        <Table stickyHeader size="small">
                           <TableHead>
                              <TableRow>
                                 <TableCell>Name</TableCell>
                                 <TableCell>Form</TableCell>
                                 <TableCell>Strength</TableCell>
                                 <TableCell>Reg No.</TableCell>
                                 <TableCell>Price</TableCell>
                                 <TableCell align="center">Action</TableCell>
                              </TableRow>
                           </TableHead>
                           <TableBody>
                              {searchResults.map((drug) => (
                                 <TableRow key={drug.id} hover>
                                    <TableCell>
                                       <Typography variant="body2" fontWeight="medium">
                                          {drug.tradeName}
                                       </Typography>
                                       <Typography variant="caption" color="text.secondary">
                                          {drug.genericName}
                                       </Typography>
                                    </TableCell>
                                    <TableCell>
                                       {drug.forms && drug.forms.length > 0 ? drug.forms[0].name : 'N/A'}
                                    </TableCell>
                                    <TableCell>
                                       {drug.strength?.map((s) => `${s.value}${s.unit.name}`).join(' / ') || 'N/A'}
                                    </TableCell>
                                    <TableCell>{drug.registrationNo}</TableCell>
                                    <TableCell>${'0.00'}</TableCell>
                                    <TableCell align="center">
                                       <Button
                                          size="small"
                                          variant="contained"
                                          onClick={() => addDrugToSelection(drug)}
                                       >
                                          Add
                                       </Button>
                                    </TableCell>
                                 </TableRow>
                              ))}
                           </TableBody>
                        </Table>
                     </TableContainer>
                  </Paper>
               )}

               {searchResults.length === 0 && searchTerm && (
                  <Alert severity="info">No medications found. Try a different search term.</Alert>
               )}

               {/* Current Drug Selection */}
               {currentDrug && (
                  <Paper elevation={0} variant="outlined" sx={{p: 2}}>
                     <Stack spacing={2}>
                        <Typography variant="subtitle1" fontWeight="bold">
                           {currentDrug.tradeName} - {currentDrug.forms && currentDrug.forms.length > 0 ? currentDrug.forms[0].name : 'N/A'} {currentDrug.strength?.map((s) => `${s.value}${s.unit.name}`).join(' / ')}
                        </Typography>

                        {/* Quantity Input */}
                        <Box sx={{display: 'flex', alignItems: 'center', gap: 1}}>
                           <Label focus={false} htmlFor="quantity">
                              Quantity
                           </Label>
                           <TextField
                              id="quantity"
                              value={currentDrug.quantity}
                              onChange={(e) => {
                                 const val = parseInt(e.target.value);
                                 if (!isNaN(val)) updateQuantity(0, val);
                              }}
                              onKeyDown={(e) => handleKeyDown(e, "quantity")}
                              slotProps={{
                                 input: {
                                    style: {textAlign: 'center'},
                                 }
                              }}
                              type="number"
                              sx={{width: 100}}
                              variant="outlined"
                              size="small"
                              inputRef={(el) => (quantityInputsRef.current[0] = el)}
                           />
                           <IconButton
                              size="small"
                              onClick={() => updateQuantity(0, currentDrug.quantity - 1)}
                              disabled={currentDrug.quantity <= 1}
                           >
                              <RemoveIcon/>
                           </IconButton>
                           <IconButton
                              size="small"
                              onClick={() => updateQuantity(0, currentDrug.quantity + 1)}
                           >
                              <AddIcon/>
                           </IconButton>

                           <Typography variant="body2" sx={{ml: 2}}>
                              Unit Price: ${currentDrug.unitPrice.toFixed(2)} | Total:
                              ${currentDrug.totalPrice.toFixed(2)}
                           </Typography>
                        </Box>

                        {/* Dosage Input */}
                        <Box sx={{display: 'flex', alignItems: 'center'}}>
                           <Label focus={false} htmlFor="dosageType">
                              Dosage
                           </Label>
                           <Divider orientation="vertical" flexItem sx={{height: 0}}/>
                           <Box sx={{width: 50}}>
                              <TextField
                                 value={currentDrug.dosageType}
                                 id="dosageType"
                                 type="text"
                                 size="small"
                                 sx={{
                                    '& .MuiOutlinedInput-root': {
                                       borderRadius: 0,
                                    }
                                 }}
                                 slotProps={{
                                    input: {
                                       style: {
                                          textAlign: 'center',
                                          textTransform: 'uppercase',
                                       }
                                    }
                                 }}
                                 fullWidth
                                 onChange={(event) => {
                                    const updatedDrug = {
                                       ...currentDrug,
                                       dosageType: event.target.value,
                                       repeats: calculateRepeats(event.target.value, currentDrug.quantity)
                                    };
                                    setCurrentDrug(updatedDrug);
                                 }}
                                 onKeyDown={(e) => handleKeyDown(e, "dosageType")}
                                 onFocus={(e) => e.currentTarget.select()}
                                 inputRef={dosageTypeRef}
                              />
                           </Box>
                           <Divider orientation="vertical" flexItem sx={{height: 0}}/>
                           <Box sx={{width: '100%'}}>
                              <Autocomplete
                                 id="dosageInitials"
                                 freeSolo
                                 options={dosages.map(d => d.code)}
                                 value={currentDrug.dosageInitials}
                                 onChange={(_, newValue) => {
                                    setCurrentDrug({
                                       ...currentDrug,
                                       dosageInitials: newValue || "",
                                       dosageStatement: getDosageStatement(newValue || "")
                                    });
                                 }}
                                 onInputChange={(_, newValue) => {
                                    setCurrentDrug({
                                       ...currentDrug,
                                       dosageInitials: newValue,
                                       dosageStatement: getDosageStatement(newValue)
                                    });
                                 }}
                                 renderInput={(params) => (
                                    <TextField
                                       {...params}
                                       size="small"
                                       sx={{
                                          '& .MuiOutlinedInput-root': {
                                             borderRadius: '0 4px 4px 0',
                                          }
                                       }}
                                       onKeyDown={(e) => handleKeyDown(e, "dosageInitials")}
                                       inputRef={(el) => {
                                          dosageInitialsRef.current = el;
                                          // params.inputRef(el);
                                       }}
                                    />
                                 )}
                              />
                           </Box>
                           <Box sx={{width: 124, ml: 1}}>
                              <Button
                                 id="submitDrug"
                                 variant="contained"
                                 disableElevation
                                 color="primary"
                                 sx={{whiteSpace: 'nowrap'}}
                                 onClick={submitDrug}
                              >
                                 Add Drug
                              </Button>
                           </Box>
                        </Box>

                        {/* Dosage explanation and repeats */}
                        {currentDrug.dosageStatement && (
                           <Typography variant="body2" color="text.secondary" sx={{mt: 1}}>
                              <strong>Instructions:</strong> {currentDrug.dosageStatement}
                           </Typography>
                        )}

                        <Box sx={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                           <Typography variant="body2">
                              <strong>Dosage Type:</strong> {currentDrug.dosageType ?
                              (() => {
                                 switch (currentDrug.dosageType.toUpperCase()) {
                                    case 'D':
                                       return 'Daily';
                                    case 'B':
                                       return 'Twice Daily';
                                    case 'T':
                                       return 'Three Times Daily';
                                    case 'Q':
                                       return 'Four Times Daily';
                                    case 'W':
                                       return 'Weekly';
                                    default:
                                       return 'Custom';
                                 }
                              })() : 'Not specified'
                           }
                           </Typography>
                           <Chip
                              label={`Repeats: ${currentDrug.repeats} days`}
                              color="primary"
                              variant="outlined"
                              size="small"
                           />
                        </Box>
                     </Stack>
                  </Paper>
               )}

               {/* Selected Drugs List */}
               {selectedDrugs.length > 0 && (
                  <Paper elevation={0} variant="outlined">
                     <TableContainer>
                        <Table size="small">
                           <TableHead>
                              <TableRow>
                                 <TableCell>Medication</TableCell>
                                 <TableCell>Dosage</TableCell>
                                 <TableCell align="center">Quantity</TableCell>
                                 <TableCell align="center">Repeats</TableCell>
                                 <TableCell align="right">Price</TableCell>
                                 <TableCell align="center">Actions</TableCell>
                              </TableRow>
                           </TableHead>
                           <TableBody>
                              {selectedDrugs.map((drug, index) => (
                                 <TableRow key={`${drug.id}-${index}`}>
                                    <TableCell>
                                       <Typography variant="body2" fontWeight="medium">
                                          {drug.tradeName}
                                       </Typography>
                                       <Typography variant="caption" color="text.secondary">
                                          {drug.forms && drug.forms.length > 0 ? drug.forms[0].name : 'N/A'} {drug.strength?.map((s) => `${s.value}${s.unit.name}`).join(' / ')}
                                       </Typography>
                                    </TableCell>
                                    <TableCell>
                                       {drug.dosageType && drug.dosageInitials ? (
                                          <>
                                             <Typography variant="body2">
                                                {drug.dosageType.toUpperCase()} - {drug.dosageInitials}
                                             </Typography>
                                             <Typography variant="caption" color="text.secondary">
                                                {drug.dosageStatement}
                                             </Typography>
                                          </>
                                       ) : 'Not specified'}
                                    </TableCell>
                                    <TableCell align="center">{drug.quantity}</TableCell>
                                    <TableCell align="center">{drug.repeats}</TableCell>
                                    <TableCell align="right">${drug.totalPrice.toFixed(2)}</TableCell>
                                    <TableCell align="center">
                                       <IconButton size="small" onClick={() => removeDrug(index)}>
                                          <CloseIcon fontSize="small"/>
                                       </IconButton>
                                    </TableCell>
                                 </TableRow>
                              ))}
                              <TableRow>
                                 <TableCell colSpan={4} align="right">
                                    <Typography variant="subtitle2">Total:</Typography>
                                 </TableCell>
                                 <TableCell align="right">
                                    <Typography variant="subtitle2">
                                       ${selectedDrugs.reduce((sum, drug) => sum + drug.totalPrice, 0).toFixed(2)}
                                    </Typography>
                                 </TableCell>
                                 <TableCell/>
                              </TableRow>
                           </TableBody>
                        </Table>
                     </TableContainer>
                  </Paper>
               )}
            </Stack>
         </DialogContent>

         <DialogActions>
            <Button variant="outlined" onClick={closeModal}>Cancel</Button>
            <Button
               variant="contained"
               color="primary"
               onClick={() => {
                  // Add all selected drugs to quotation and close
                  closeModal();
               }}
               disabled={selectedDrugs.length === 0}
            >
               Complete
            </Button>
         </DialogActions>
      </>
   );
}