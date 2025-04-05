import {
   alpha,
   Box,
   Button,
   Chip,
   Container,
   Dialog,
   DialogActions,
   DialogContent,
   DialogTitle,
   Divider,
   Grid2,
   IconButton,
   Paper,
   Stack,
   styled,
   Table,
   TableBody,
   TableCell,
   tableCellClasses,
   TableContainer,
   TableFooter,
   TableHead,
   TableRow,
   TextField,
   Typography
} from '@mui/material';
import * as React from "react";
import {useEffect, useState} from "react";
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';
import ReceiptIcon from '@mui/icons-material/Receipt';
import Modal from "@components/ui/modal";
import SearchDrug from "@components/quotation/searchDrug";
import {IDrug} from "@src/types";
import {useAppSelector, useDispatchAction} from "@lib/redux-hooks";

// Updated interfaces based on the Prisma schema
interface IUnit {
   id: number;
   name: string;
}

interface IDrugStrength {
   id: number;
   value: number;
   unitId: number;
   unit: IUnit;
   isPrimary: boolean;
   description?: string;
}


// Interface for quotation items with additional properties
interface IQuotationItem extends IDrug {
   quotationQuantity: number;
   lineTotal: number;
   sellingPrice: number;
   dosageCode: string;
}

// Interface for quotation
interface IQuotation {
   id?: string;
   patientName?: string;
   patientId?: string;
   doctorName?: string;
   doctorId?: string;
   date: Date;
   sellingPrice: number;
   items: IQuotationItem[];
   totalAmount: number;
   category: string;
   dosageCode: string;
   status: 'draft' | 'submitted' | 'approved' | 'rejected';
   notes?: string;
}

const StyledTableCell = styled(TableCell)(({theme}) => ({
   [`&.${tableCellClasses.head}`]: {
      backgroundColor: theme.palette.primary.main,
      color: theme.palette.common.white,
      fontWeight: 600,
   },
   [`&.${tableCellClasses.body}`]: {
      fontSize: 14,
      padding: '10px 16px'
   },
}));

const StyledTableRow = styled(TableRow)(({theme}) => ({
   '&:nth-of-type(odd)': {
      backgroundColor: theme.palette.action.hover,
   },
   '&:last-child td, &:last-child th': {
      border: 0,
   },
   '&:hover': {
      backgroundColor: alpha(theme.palette.primary.light, 0.1),
      cursor: 'pointer',
   },
}));

// Interface for table headers
interface HeadCell {
   id: string;
   numeric: boolean;
   disablePadding: boolean;
   headerName: string;
}

const headCells: readonly HeadCell[] = [
   {id: 'id', numeric: false, disablePadding: false, headerName: 'Code'},
   {id: 'tradeName', numeric: false, disablePadding: false, headerName: 'Description'},
   {id: 'registrationNo', numeric: false, disablePadding: false, headerName: 'Reg No.'},
   {id: 'strength', numeric: false, disablePadding: false, headerName: 'Strength'},
   {id: 'dosageInitials', numeric: false, disablePadding: false, headerName: 'Dosage'},
   {id: 'packSize', numeric: true, disablePadding: false, headerName: 'Pack Size'},
   {id: 'quotationQuantity', numeric: true, disablePadding: false, headerName: 'Quantity'},
   {id: 'sellingPrice', numeric: true, disablePadding: false, headerName: 'Unit Price'},
   {id: 'lineTotal', numeric: true, disablePadding: false, headerName: 'Line Total'},
   {id: 'actions', numeric: false, disablePadding: false, headerName: 'Actions'},
];

// Format currency values
const formatAsMoney = (value: number): string => {
   return value.toLocaleString('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
   });
};

// Helper function to format strength from the new data structure
const formatStrength = (strengthArr: IDrugStrength[]): string => {
   if (!strengthArr || strengthArr.length === 0) return '';

   // Sort by isPrimary first
   const sortedStrengths = [...strengthArr].sort((a, b) => {
      if (a.isPrimary && !b.isPrimary) return -1;
      if (!a.isPrimary && b.isPrimary) return 1;
      return 0;
   });

   return sortedStrengths.map(s => `${s.value}${s.unit.name}`).join(' / ');
};


const Quotation = () => {
   const {drugs} = useAppSelector((state) => state.drugs)
   const [quotation, setQuotation] = useState<IQuotation>({
      date: new Date(),
      sellingPrice: 0,
      items: [],
      category: '',
      dosageCode: '',
      totalAmount: 0,
      status: 'draft'
   });
   const [searchTerm, setSearchTerm] = useState('');
   const [availableDrugs, setAvailableDrugs] = useState<IDrug[]>(drugs);
   const [searchResults, setSearchResults] = useState<IDrug[]>([]);
   const {openModal, closeModal} = useDispatchAction();
   const [editingItem, setEditingItem] = useState<IQuotationItem | null>(null);
   const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);

   // Calculate total amount whenever items change
   useEffect(() => {
      const newTotal = quotation.items.reduce((sum, item) => sum + (item.lineTotal || 0), 0);
      setQuotation(prev => ({...prev, totalAmount: newTotal}));
   }, [quotation.items]);

   // Handle searching drugs
   const handleSearch = () => {
      if (!searchTerm.trim()) {
         setSearchResults(availableDrugs);
         return;
      }

      const results = availableDrugs.filter(drug =>
         (drug.tradeName && drug.tradeName.toLowerCase().includes(searchTerm.toLowerCase())) ||
         (drug.genericName && drug.genericName.toLowerCase().includes(searchTerm.toLowerCase())) ||
         (drug.registrationNo && drug.registrationNo.toLowerCase().includes(searchTerm.toLowerCase()))
      );
      setSearchResults(results);
   };

   // Open search dialog
   const openSearchDialog = () => {
      setSearchTerm('');
      setSearchResults(availableDrugs);
      openModal('QUOTATION');
   };

   // Add drug to quotation
   const addDrugToQuotation = (drug: IDrug) => {
      // Check if drug already exists in quotation
      const existingItemIndex = quotation.items.findIndex(item => item.id === drug.id);

      if (existingItemIndex >= 0) {
         // Update existing item
         const updatedItems = [...quotation.items];
         const newQuantity = (updatedItems[existingItemIndex].quotationQuantity || 0) + 1;
         updatedItems[existingItemIndex] = {
            ...updatedItems[existingItemIndex],
            quotationQuantity: newQuantity,
            lineTotal: newQuantity * (drug.sellingPrice || 0)
         };
         setQuotation({...quotation, items: updatedItems});
      } else {
         // Add new item
         const newItem: IQuotationItem = {
            ...drug,
            quotationQuantity: 1,
            lineTotal: (drug.sellingPrice || 0)
         };
         setQuotation({...quotation, items: [...quotation.items, newItem]});
      }

      closeModal();
   };

   // Remove drug from quotation
   const removeDrugFromQuotation = (drugId: number | undefined) => {
      if (!drugId) return;

      const updatedItems = quotation.items.filter(item => item.id !== drugId);
      setQuotation({...quotation, items: updatedItems});
   };

   // Open edit dialog for a quotation item
   const openEditDialog = (item: IQuotationItem) => {
      setEditingItem({...item});
      setIsEditDialogOpen(true);
   };

   // Save edited item
   const saveEditedItem = () => {
      if (!editingItem) return;

      const updatedItems = quotation.items.map(item =>
         item.id === editingItem.id ?
            {
               ...editingItem,
               lineTotal: editingItem.quotationQuantity * (editingItem.sellingPrice || 0)
            } : item
      );

      setQuotation({...quotation, items: updatedItems});
      setIsEditDialogOpen(false);
      setEditingItem(null);
   };

   // Update quotation details
   const handleQuotationDetailChange = (field: keyof IQuotation, value: any) => {
      setQuotation({...quotation, [field]: value});
   };

   // Submit quotation
   const submitQuotation = () => {
      // Here you would typically make an API call to save the quotation
      setQuotation({...quotation, status: 'submitted'});
      alert('Quotation submitted successfully!');
   };

   return (
      <Container component={Stack} spacing={3} sx={{overflow: 'hidden', py: 3}}>
         {/* Quotation Header */}
         <Paper elevation={2} sx={{p: 2, borderRadius: 2}}>
            <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
               <Typography variant="h5" fontWeight="bold" color="primary">
                  Prescription Quotation
               </Typography>
               <Chip
                  label={quotation.status.toUpperCase()}
                  color={quotation.status === 'draft' ? 'warning' : 'success'}
               />
            </Stack>

            <Grid2 container spacing={2} mb={2}>
               <Grid2 size={{xs: 12, md: 6}}>
                  <TextField
                     fullWidth
                     label="Patient Name"
                     value={quotation.patientName || ''}
                     onChange={(e) => handleQuotationDetailChange('patientName', e.target.value)}
                     size="small"
                     margin="dense"
                  />
                  <TextField
                     fullWidth
                     label="Patient ID"
                     value={quotation.patientId || ''}
                     onChange={(e) => handleQuotationDetailChange('patientId', e.target.value)}
                     size="small"
                     margin="dense"
                  />
               </Grid2>
               <Grid2 size={{xs: 12, md: 6}}>
                  <TextField
                     fullWidth
                     label="Doctor Name"
                     value={quotation.doctorName || ''}
                     onChange={(e) => handleQuotationDetailChange('doctorName', e.target.value)}
                     size="small"
                     margin="dense"
                  />
                  <TextField
                     fullWidth
                     label="Doctor ID"
                     value={quotation.doctorId || ''}
                     onChange={(e) => handleQuotationDetailChange('doctorId', e.target.value)}
                     size="small"
                     margin="dense"
                  />
               </Grid2>
            </Grid2>
         </Paper>

         {/* Quotation Items */}
         <Paper elevation={2} sx={{p: 2, borderRadius: 2}}>
            <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
               <Typography variant="h6" fontWeight="bold" color="primary">
                  Prescription Items
               </Typography>
               <Button
                  variant="contained"
                  startIcon={<AddIcon/>}
                  onClick={openSearchDialog}
               >
                  Add Medication
               </Button>
            </Stack>

            <TableContainer sx={{maxHeight: 370, mb: 3}}>
               <Table stickyHeader size={'small'}>
                  <TableHead>
                     <TableRow>
                        {headCells.map((headerCell) => (
                           <StyledTableCell key={headerCell.id} align={headerCell.numeric ? 'right' : 'left'}>
                              {headerCell.headerName}
                           </StyledTableCell>
                        ))}
                     </TableRow>
                  </TableHead>
                  <TableBody>
                     {quotation.items.length === 0 ? (
                        <TableRow>
                           <TableCell colSpan={headCells.length} align="center" sx={{py: 4}}>
                              <Typography variant="body1" color="text.secondary">
                                 No items in the quotation yet. Click "Add Medication" to add items.
                              </Typography>
                           </TableCell>
                        </TableRow>
                     ) : (
                        quotation.items.map((row, index) => (
                           <StyledTableRow key={`${row.id}-${index}`}>
                              <StyledTableCell>
                                 {row.id}
                              </StyledTableCell>
                              <StyledTableCell component="th" scope="row">
                                 <Stack direction={'row'} alignItems={'center'}>
                                    <Chip
                                       label={row.category}
                                       color="primary"
                                       variant="outlined"
                                       size="small"
                                    />
                                    {console.log(row)}
                                    <Divider flexItem orientation={'vertical'} sx={{mx: 2}}/>
                                    <Stack>
                                       <Typography variant="body2">{row.tradeName}</Typography>
                                       <Typography variant="caption"
                                                   color="text.secondary">{row.genericName}</Typography>
                                    </Stack>
                                 </Stack>
                              </StyledTableCell>
                              <StyledTableCell>
                                 {row.registrationNo}
                              </StyledTableCell>
                              <StyledTableCell>
                                 {formatStrength(row.strength)}
                              </StyledTableCell>
                              <StyledTableCell>
                                 {row.dosageCode}
                              </StyledTableCell>
                              <StyledTableCell align="right">
                                 {row.packSize}
                              </StyledTableCell>
                              <StyledTableCell align="right">
                                 {row.quotationQuantity}
                              </StyledTableCell>
                              <StyledTableCell align="right">
                                 {row.sellingPrice ? `$${formatAsMoney(row.sellingPrice)}` : ''}
                              </StyledTableCell>
                              <StyledTableCell align="right">
                                 {row.lineTotal ? `$${formatAsMoney(row.lineTotal)}` : ''}
                              </StyledTableCell>
                              <StyledTableCell align="center">
                                 <Stack direction="row" spacing={1} justifyContent="center">
                                    <IconButton
                                       size="small"
                                       color="primary"
                                       onClick={() => openEditDialog(row)}
                                    >
                                       <EditIcon fontSize="small"/>
                                    </IconButton>
                                    <IconButton
                                       size="small"
                                       color="error"
                                       onClick={() => removeDrugFromQuotation(row.id)}
                                    >
                                       <DeleteIcon fontSize="small"/>
                                    </IconButton>
                                 </Stack>
                              </StyledTableCell>
                           </StyledTableRow>
                        ))
                     )}
                  </TableBody>
                  {quotation.items.length > 0 && (
                     <TableFooter>
                        <TableRow>
                           <TableCell colSpan={7} align="right">
                              <Typography variant="subtitle1" fontWeight="bold">Total Amount:</Typography>
                           </TableCell>
                           <TableCell align="right">
                              <Typography variant="subtitle1" fontWeight="bold">
                                 ${formatAsMoney(quotation.totalAmount)}
                              </Typography>
                           </TableCell>
                           <TableCell/>
                        </TableRow>
                     </TableFooter>
                  )}
               </Table>
            </TableContainer>
         </Paper>

         {/* Notes and Actions */}
         <Paper elevation={2} sx={{p: 2, borderRadius: 2}}>
            <Grid2 container spacing={2}>
               <Grid2 size={{xs: 12, md: 8}}>
                  <TextField
                     fullWidth
                     label="Notes"
                     multiline
                     rows={3}
                     value={quotation.notes || ''}
                     onChange={(e) => handleQuotationDetailChange('notes', e.target.value)}
                  />
               </Grid2>
               <Grid2 size={{xs: 12, md: 4}}>
                  <Stack spacing={2} height="100%" alignItems="stretch" justifyContent="flex-end">
                     <Button
                        variant="outlined"
                        fullWidth
                     >
                        Save as Draft
                     </Button>
                     <Button
                        variant="contained"
                        fullWidth
                        startIcon={<ReceiptIcon/>}
                        onClick={submitQuotation}
                        disabled={quotation.items.length === 0}
                     >
                        Generate Quotation
                     </Button>
                  </Stack>
               </Grid2>
            </Grid2>
         </Paper>

         {/* Search Drug Dialog */}
         <Modal open={"QUOTATION"} maxWidth={"lg"}>
            <SearchDrug
               searchTerm={searchTerm}
               searchResults={searchResults}
               setSearchTerm={setSearchTerm}
               handleSearch={handleSearch}
               addDrugToQuotation={addDrugToQuotation}/>
         </Modal>

         {/* Edit Item Dialog */}
         <Dialog
            open={isEditDialogOpen}
            onClose={() => setIsEditDialogOpen(false)}
            maxWidth="sm"
            fullWidth
         >
            <DialogTitle>Edit Medication</DialogTitle>
            <DialogContent>
               {editingItem && (
                  <Box pt={1}>
                     <Typography variant="subtitle1" gutterBottom>
                        {editingItem.tradeName} {formatStrength(editingItem.strength)}
                     </Typography>

                     <Grid2 container spacing={2} mt={1}>
                        <Grid2 size={{xs: 6}}>
                           <TextField
                              fullWidth
                              label="Quantity"
                              type="number"
                              value={editingItem.quotationQuantity}
                              onChange={(e) => setEditingItem({
                                 ...editingItem,
                                 quotationQuantity: Math.max(1, parseInt(e.target.value) || 1)
                              })}
                              slotProps={{
                                 input: {inputProps: {min: 1}}
                              }}
                           />
                        </Grid2>
                        <Grid2 size={{xs: 6}}>
                           <TextField
                              fullWidth
                              label="Price"
                              type="number"
                              value={editingItem.sellingPrice || 0}
                              onChange={(e) => setEditingItem({
                                 ...editingItem,
                                 sellingPrice: parseFloat(e.target.value) || 0
                              })}
                              slotProps={{
                                 input: {
                                    startAdornment: <Box component="span" mr={0.5}>$</Box>,
                                    inputProps: {min: 0, step: 0.01}
                                 }
                              }}
                           />
                        </Grid2>
                        <Grid2 size={{xs: 12}}>
                           <TextField
                              fullWidth
                              label="Dosage"
                              value={editingItem.dosageCode || ''}
                              onChange={(e) => setEditingItem({
                                 ...editingItem,
                                 dosageCode: e.target.value
                              })}
                           />
                        </Grid2>
                     </Grid2>
                  </Box>
               )}
            </DialogContent>
            <DialogActions>
               <Button onClick={() => setIsEditDialogOpen(false)}>Cancel</Button>
               <Button onClick={saveEditedItem} variant="contained">Save</Button>
            </DialogActions>
         </Dialog>
      </Container>
   );
};

export default Quotation;