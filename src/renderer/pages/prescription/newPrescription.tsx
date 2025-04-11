import React, {useState} from 'react';
import {
   Alert,
   Autocomplete,
   Box,
   Button,
   Checkbox,
   Chip,
   Dialog,
   DialogActions,
   DialogContent,
   DialogTitle,
   Divider,
   FormControl,
   FormControlLabel,
   FormLabel,
   Grid,
   List,
   ListItem,
   ListItemText,
   Paper,
   Tab,
   Tabs,
   TextField,
   Typography
} from '@mui/material';
import {
   CheckCircleOutlined,
   HistoryOutlined,
   InfoOutlined,
   LocalPharmacyOutlined,
   MedicationOutlined,
   PrintOutlined,
   SaveOutlined,
   WarningAmber
} from '@mui/icons-material';

const DispensePrescription = () => {
   // Mock data for prescription search
   const mockPrescriptions = [
      {
         id: 'RX-12345',
         patientName: 'John Doe',
         patientId: 'PT-12345',
         dob: '01/15/1980',
         medications: [
            {
               name: 'Lisinopril',
               strength: '10mg',
               form: 'Tablet',
               quantity: 30,
               sig: 'Take one tablet by mouth once daily'
            },
            {
               name: 'Atorvastatin',
               strength: '20mg',
               form: 'Tablet',
               quantity: 30,
               sig: 'Take one tablet by mouth at bedtime'
            }
         ],
         prescriber: 'Dr. Sarah Johnson',
         date: '2025-04-05',
         status: 'Ready to Fill'
      },
      {
         id: 'RX-23456',
         patientName: 'Jane Smith',
         patientId: 'PT-23456',
         dob: '05/22/1975',
         medications: [
            {
               name: 'Amoxicillin',
               strength: '500mg',
               form: 'Capsule',
               quantity: 21,
               sig: 'Take one capsule by mouth three times daily for 7 days'
            }
         ],
         prescriber: 'Dr. Michael Chen',
         date: '2025-04-07',
         status: 'Ready to Fill'
      },
      {
         id: 'RX-34567',
         patientName: 'Robert Johnson',
         patientId: 'PT-34567',
         dob: '11/30/1992',
         medications: [
            {
               name: 'Metformin',
               strength: '500mg',
               form: 'Tablet',
               quantity: 60,
               sig: 'Take one tablet by mouth twice daily with meals'
            },
            {
               name: 'Glipizide',
               strength: '5mg',
               form: 'Tablet',
               quantity: 30,
               sig: 'Take one tablet by mouth once daily before breakfast'
            }
         ],
         prescriber: 'Dr. Emily Wilson',
         date: '2025-04-06',
         status: 'Ready to Fill'
      }
   ];

   // Mock data for patient allergies and insurance
   const mockPatientInfo = {
      'PT-12345': {
         allergies: 'Penicillin, Sulfa',
         insurance: 'BlueCross BlueShield',
         policyNumber: 'BCBS-123456789',
         copay: '$15.00'
      },
      'PT-23456': {
         allergies: 'Latex, Aspirin',
         insurance: 'Aetna',
         policyNumber: 'AET-987654321',
         copay: '$10.00'
      },
      'PT-34567': {
         allergies: 'None',
         insurance: 'Medicare Part D',
         policyNumber: 'MED-246813579',
         copay: '$3.50'
      }
   };

   // Mock inventory data
   const mockInventory = {
      'Lisinopril 10mg Tablet': {stock: 150, location: 'B-12', expires: '2026-05'},
      'Atorvastatin 20mg Tablet': {stock: 90, location: 'C-05', expires: '2026-03'},
      'Amoxicillin 500mg Capsule': {stock: 120, location: 'A-08', expires: '2025-12'},
      'Metformin 500mg Tablet': {stock: 200, location: 'B-03', expires: '2026-06'},
      'Glipizide 5mg Tablet': {stock: 75, location: 'C-11', expires: '2026-01'}
   };

   // States
   const [selectedPrescription, setSelectedPrescription] = useState(null);
   const [medicationsToDispense, setMedicationsToDispense] = useState([]);
   const [dispensingNotes, setDispensingNotes] = useState('');
   const [patientCounseling, setPatientCounseling] = useState(false);
   const [counselingDeclined, setCounselingDeclined] = useState(false);
   const [verificationDialogOpen, setVerificationDialogOpen] = useState(false);
   const [historyDialogOpen, setHistoryDialogOpen] = useState(false);
   const [dispensingDialogOpen, setDispensingDialogOpen] = useState(false);
   const [tabValue, setTabValue] = useState(0);

   // Handle prescription selection
   const handlePrescriptionSelect = (_, newValue) => {
      setSelectedPrescription(newValue);
      if (newValue) {
         // Initialize medications to dispense
         setMedicationsToDispense(newValue.medications.map(med => ({
            ...med,
            dispense: true,
            lotNumber: '',
            expirationDate: mockInventory[`${med.name} ${med.strength} ${med.form}`]?.expires || '',
            pharmacistInitials: '',
            verified: false
         })));
      } else {
         setMedicationsToDispense([]);
      }
   };

   // Toggle medication dispensing
   const toggleMedicationDispense = (index) => {
      const updatedMeds = [...medicationsToDispense];
      updatedMeds[index].dispense = !updatedMeds[index].dispense;
      setMedicationsToDispense(updatedMeds);
   };

   // Update medication info
   const updateMedicationInfo = (index, field, value) => {
      const updatedMeds = [...medicationsToDispense];
      updatedMeds[index][field] = value;
      setMedicationsToDispense(updatedMeds);
   };

   // Handle tab change
   const handleTabChange = (event, newValue) => {
      setTabValue(newValue);
   };

   // Verify medications
   const verifyMedications = () => {
      const updatedMeds = medicationsToDispense.map(med => ({
         ...med,
         verified: med.dispense ? true : med.verified
      }));
      setMedicationsToDispense(updatedMeds);
      setVerificationDialogOpen(false);
   };

   // Complete dispensing
   const completeDispensing = () => {
      console.log("Completing prescription dispensing:", {
         prescription: selectedPrescription,
         medicationsDispensed: medicationsToDispense.filter(med => med.dispense),
         dispensingNotes,
         patientCounseling,
         counselingDeclined
      });

      setDispensingDialogOpen(true);
      // In a real app, you would send this data to your API
   };

   // Get inventory status
   const getInventoryStatus = (medication) => {
      const key = `${medication.name} ${medication.strength} ${medication.form}`;
      const inventory = mockInventory[key];

      if (!inventory) return {status: 'unknown', color: 'warning'};
      if (inventory.stock >= medication.quantity) return {status: 'In Stock', color: 'success'};
      if (inventory.stock > 0) return {status: 'Low Stock', color: 'warning'};
      return {status: 'Out of Stock', color: 'error'};
   };

   // Check if all required fields are filled
   const isFormComplete = () => {
      if (!selectedPrescription) return false;

      const atLeastOneMedicationSelected = medicationsToDispense.some(med => med.dispense);
      if (!atLeastOneMedicationSelected) return false;

      const allSelectedMedicationsComplete = medicationsToDispense
         .filter(med => med.dispense)
         .every(med => med.lotNumber && med.expirationDate && med.pharmacistInitials);

      return allSelectedMedicationsComplete && (patientCounseling || counselingDeclined);
   };

   return (
      <Box sx={{maxWidth: 1200, mx: 'auto', p: 3}}>
         <Paper elevation={3} sx={{p: 4}}>
            <Typography variant="h4" gutterBottom sx={{display: 'flex', alignItems: 'center'}}>
               <LocalPharmacyOutlined sx={{mr: 2}}/>
               Dispense Prescription
            </Typography>

            {/* Prescription Search Section */}
            <Box sx={{mb: 4}}>
               <Typography variant="h6" gutterBottom>
                  Search Prescription
               </Typography>
               <Autocomplete
                  options={mockPrescriptions}
                  getOptionLabel={(option) => `${option.id} - ${option.patientName} (DOB: ${option.dob})`}
                  value={selectedPrescription}
                  onChange={handlePrescriptionSelect}
                  renderInput={(params) => (
                     <TextField
                        {...params}
                        label="Search by Prescription ID or Patient Name"
                        variant="outlined"
                        fullWidth
                     />
                  )}
               />
            </Box>

            {/* Selected Prescription Details */}
            {selectedPrescription && (
               <>
                  <Box sx={{mb: 4}}>
                     <Paper variant="outlined" sx={{p: 3}}>
                        <Grid container spacing={3}>
                           <Grid size={{xs: 12, md: 6}}>
                              <Typography variant="subtitle2" color="text.secondary">Patient</Typography>
                              <Typography variant="body1" gutterBottom>
                                 {selectedPrescription.patientName} (ID: {selectedPrescription.patientId})
                              </Typography>
                              <Typography variant="subtitle2" color="text.secondary">Date of Birth</Typography>
                              <Typography variant="body1" gutterBottom>{selectedPrescription.dob}</Typography>
                           </Grid>
                           <Grid size={{xs: 12, md: 6}}>
                              <Typography variant="subtitle2" color="text.secondary">Prescriber</Typography>
                              <Typography variant="body1" gutterBottom>{selectedPrescription.prescriber}</Typography>
                              <Typography variant="subtitle2" color="text.secondary">Prescription Date</Typography>
                              <Typography variant="body1" gutterBottom>{selectedPrescription.date}</Typography>
                           </Grid>
                        </Grid>
                     </Paper>
                  </Box>

                  {/* Allergies and Insurance Info */}
                  {mockPatientInfo[selectedPrescription.patientId] && (
                     <Box sx={{mb: 4}}>
                        <Grid container spacing={2}>
                           <Grid size={{xs: 12, md: 6}}>
                              {mockPatientInfo[selectedPrescription.patientId].allergies &&
                                 mockPatientInfo[selectedPrescription.patientId].allergies !== 'None' && (
                                    <Alert
                                       severity="error"
                                       icon={<WarningAmber/>}
                                       sx={{mb: {xs: 2, md: 0}}}
                                    >
                                       <Typography variant="subtitle2" component="div">
                                          <strong>ALLERGIES:</strong> {mockPatientInfo[selectedPrescription.patientId].allergies}
                                       </Typography>
                                    </Alert>
                                 )}
                           </Grid>
                           <Grid size={{xs: 12, md: 6}}>
                              <Alert
                                 severity="info"
                                 icon={<InfoOutlined/>}
                              >
                                 <Typography variant="subtitle2" component="div">
                                    <strong>INSURANCE:</strong> {mockPatientInfo[selectedPrescription.patientId].insurance}
                                 </Typography>
                                 <Typography variant="body2">
                                    Policy: {mockPatientInfo[selectedPrescription.patientId].policyNumber}
                                 </Typography>
                                 <Typography variant="body2">
                                    Est. Copay: {mockPatientInfo[selectedPrescription.patientId].copay}
                                 </Typography>
                              </Alert>
                           </Grid>
                        </Grid>
                     </Box>
                  )}

                  {/* Medications Tabs */}
                  <Box sx={{mb: 4}}>
                     <Box sx={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
                        <Typography variant="h6">Medications to Dispense</Typography>
                        <Button
                           variant="outlined"
                           startIcon={<HistoryOutlined/>}
                           onClick={() => setHistoryDialogOpen(true)}
                           size="small"
                        >
                           View Patient History
                        </Button>
                     </Box>

                     <Box sx={{borderBottom: 1, borderColor: 'divider', mt: 2}}>
                        <Tabs value={tabValue} onChange={handleTabChange} aria-label="medication tabs">
                           <Tab label="Medications"/>
                           <Tab label="Dispensing Details"/>
                        </Tabs>
                     </Box>

                     {/* Medications Tab */}
                     <Box role="tabpanel" hidden={tabValue !== 0} sx={{py: 2}}>
                        {medicationsToDispense.map((medication, index) => {
                           const inventoryStatus = getInventoryStatus(medication);

                           return (
                              <Box
                                 key={index}
                                 sx={{
                                    mb: 3,
                                    p: 2,
                                    border: '1px solid #e0e0e0',
                                    borderRadius: 1,
                                    // backgroundColor: medication.dispense ? 'white' : '#f5f5f5'
                                 }}
                              >
                                 <Grid container spacing={2} alignItems="center">
                                    <Grid size={{xs: 12, sm: 1}}>
                                       <Checkbox
                                          checked={medication.dispense}
                                          onChange={() => toggleMedicationDispense(index)}
                                       />
                                    </Grid>
                                    <Grid size={{xs: 12, sm: 1}}>
                                       <Typography variant="subtitle1">
                                          {medication.name} {medication.strength} {medication.form}
                                       </Typography>
                                       <Typography variant="body2" color="text.secondary">
                                          Quantity: {medication.quantity}
                                       </Typography>
                                    </Grid>
                                    <Grid size={{xs: 12, sm: 4}}>
                                       <Typography variant="body2">
                                          <strong>Directions:</strong> {medication.sig}
                                       </Typography>
                                    </Grid>
                                    <Grid size={{xs: 12, sm: 2}}>
                                       <Chip
                                          label={inventoryStatus.status}
                                          color={inventoryStatus.color}
                                          size="small"
                                       />
                                       {medication.verified && (
                                          <Chip
                                             label="Verified"
                                             color="success"
                                             size="small"
                                             sx={{mt: 1}}
                                             icon={<CheckCircleOutlined/>}
                                          />
                                       )}
                                    </Grid>
                                 </Grid>

                                 {medication.dispense && (
                                    <Box sx={{mt: 2, pl: {sm: 7}}}>
                                       <Grid container spacing={2}>
                                          <Grid size={{xs: 12, sm: 4}}>
                                             <TextField
                                                label="Lot Number"
                                                value={medication.lotNumber}
                                                onChange={(e) => updateMedicationInfo(index, 'lotNumber', e.target.value)}
                                                fullWidth
                                                variant="outlined"
                                                size="small"
                                                required
                                             />
                                          </Grid>
                                          <Grid size={{xs: 12, sm: 4}}>
                                             <TextField
                                                label="Expiration Date"
                                                value={medication.expirationDate}
                                                onChange={(e) => updateMedicationInfo(index, 'expirationDate', e.target.value)}
                                                fullWidth
                                                variant="outlined"
                                                size="small"
                                                required
                                                placeholder="YYYY-MM"
                                             />
                                          </Grid>
                                          <Grid size={{xs: 12, sm: 4}}>
                                             <TextField
                                                label="Pharmacist Initials"
                                                value={medication.pharmacistInitials}
                                                onChange={(e) => updateMedicationInfo(index, 'pharmacistInitials', e.target.value)}
                                                fullWidth
                                                variant="outlined"
                                                size="small"
                                                required
                                             />
                                          </Grid>
                                          {inventoryStatus.status === 'In Stock' && (
                                             <Grid size={{xs: 12,}}>
                                                <Typography variant="body2" color="text.secondary">
                                                   Location: {mockInventory[`${medication.name} ${medication.strength} ${medication.form}`]?.location || 'Unknown'}
                                                </Typography>
                                             </Grid>
                                          )}
                                       </Grid>
                                    </Box>
                                 )}
                              </Box>
                           );
                        })}
                     </Box>

                     {/* Dispensing Details Tab */}
                     <Box role="tabpanel" hidden={tabValue !== 1} sx={{py: 2}}>
                        <Grid container spacing={3}>
                           <Grid size={{xs: 12}}>
                              <TextField
                                 label="Dispensing Notes"
                                 value={dispensingNotes}
                                 onChange={(e) => setDispensingNotes(e.target.value)}
                                 fullWidth
                                 variant="outlined"
                                 multiline
                                 rows={4}
                                 placeholder="Enter any special notes about this dispensing..."
                              />
                           </Grid>

                           <Grid size={{xs: 12}}>
                              <FormControl component="fieldset">
                                 <FormLabel component="legend">Patient Counseling</FormLabel>
                                 <Grid container>
                                     <Grid size={{xs: 12, md: 6}}>
                                       <FormControlLabel
                                          control={
                                             <Checkbox
                                                checked={patientCounseling}
                                                onChange={(e) => {
                                                   setPatientCounseling(e.target.checked);
                                                   if (e.target.checked) setCounselingDeclined(false);
                                                }}
                                             />
                                          }
                                          label="Patient counseling provided"
                                       />
                                    </Grid>
                                     <Grid size={{xs: 12, md: 6}}>
                                       <FormControlLabel
                                          control={
                                             <Checkbox
                                                checked={counselingDeclined}
                                                onChange={(e) => {
                                                   setCounselingDeclined(e.target.checked);
                                                   if (e.target.checked) setPatientCounseling(false);
                                                }}
                                             />
                                          }
                                          label="Patient declined counseling"
                                       />
                                    </Grid>
                                 </Grid>
                              </FormControl>
                           </Grid>
                        </Grid>
                     </Box>
                  </Box>

                  <Divider sx={{mb: 4}}/>

                  {/* Action Buttons */}
                  <Box sx={{display: 'flex', justifyContent: 'space-between'}}>
                     <Button variant="outlined">
                        Cancel
                     </Button>
                     <Box>
                        <Button
                           variant="outlined"
                           startIcon={<MedicationOutlined/>}
                           onClick={() => setVerificationDialogOpen(true)}
                           sx={{mr: 2}}
                        >
                           Verify Medications
                        </Button>
                        <Button
                           variant="contained"
                           color="primary"
                           startIcon={<SaveOutlined/>}
                           onClick={completeDispensing}
                           disabled={!isFormComplete()}
                        >
                           Complete Dispensing
                        </Button>
                     </Box>
                  </Box>
               </>
            )}

            {/* Verification Dialog */}
            <Dialog
               open={verificationDialogOpen}
               onClose={() => setVerificationDialogOpen(false)}
               maxWidth="md"
               fullWidth
            >
               <DialogTitle>Verify Medications</DialogTitle>
               <DialogContent>
                  <Typography variant="body2" paragraph>
                     Please verify that each medication is correct before dispensing.
                  </Typography>

                  <List>
                     {medicationsToDispense
                        .filter(med => med.dispense)
                        .map((med, index) => (
                           <ListItem key={index} divider>
                              <ListItemText
                                 primary={`${med.name} ${med.strength} ${med.form}`}
                                 secondary={
                                    <>
                                       <Typography variant="body2">Quantity: {med.quantity}</Typography>
                                       <Typography variant="body2">Directions: {med.sig}</Typography>
                                       <Typography variant="body2">Lot #: {med.lotNumber}</Typography>
                                       <Typography variant="body2">Expires: {med.expirationDate}</Typography>
                                    </>
                                 }
                              />
                           </ListItem>
                        ))}
                  </List>

                  <FormControlLabel
                     control={<Checkbox required/>}
                     label="I have verified all medications are correct and ready for dispensing."
                     sx={{mt: 2}}
                  />
               </DialogContent>
               <DialogActions>
                  <Button onClick={() => setVerificationDialogOpen(false)}>Cancel</Button>
                  <Button
                     onClick={verifyMedications}
                     variant="contained"
                     color="primary"
                  >
                     Confirm Verification
                  </Button>
               </DialogActions>
            </Dialog>

            {/* Patient History Dialog */}
            <Dialog
               open={historyDialogOpen}
               onClose={() => setHistoryDialogOpen(false)}
               maxWidth="md"
               fullWidth
            >
               <DialogTitle>Patient Medication History</DialogTitle>
               <DialogContent>
                  {selectedPrescription && (
                     <>
                        <Typography variant="h6" gutterBottom>
                           {selectedPrescription.patientName} (ID: {selectedPrescription.patientId})
                        </Typography>

                        <Typography variant="subtitle1" sx={{mt: 2, mb: 1}}>Recent Prescriptions</Typography>
                        <List>
                           {/* Mock history data - in a real app this would come from an API */}
                           <ListItem divider>
                              <ListItemText
                                 primary="RX-10987 (2025-03-10)"
                                 secondary={
                                    <>
                                       <Typography variant="body2">Lisinopril 10mg Tablet - 30 count</Typography>
                                       <Typography variant="body2">Atorvastatin 20mg Tablet - 30 count</Typography>
                                    </>
                                 }
                              />
                           </ListItem>
                           <ListItem divider>
                              <ListItemText
                                 primary="RX-09876 (2025-02-05)"
                                 secondary={
                                    <>
                                       <Typography variant="body2">Lisinopril 10mg Tablet - 30 count</Typography>
                                       <Typography variant="body2">Atorvastatin 20mg Tablet - 30 count</Typography>
                                       <Typography variant="body2">Aspirin 81mg Tablet - 90 count</Typography>
                                    </>
                                 }
                              />
                           </ListItem>
                           <ListItem divider>
                              <ListItemText
                                 primary="RX-08765 (2025-01-08)"
                                 secondary={
                                    <>
                                       <Typography variant="body2">Amoxicillin 500mg Capsule - 21 count</Typography>
                                       <Typography variant="body2">Benzonatate 100mg Capsule - 20 count</Typography>
                                    </>
                                 }
                              />
                           </ListItem>
                        </List>
                     </>
                  )}
               </DialogContent>
               <DialogActions>
                  <Button onClick={() => setHistoryDialogOpen(false)}>Close</Button>
                  <Button
                     variant="outlined"
                     startIcon={<PrintOutlined/>}
                  >
                     Print History
                  </Button>
               </DialogActions>
            </Dialog>

            {/* Success Dialog */}
            <Dialog
               open={dispensingDialogOpen}
               onClose={() => setDispensingDialogOpen(false)}
            >
               <DialogTitle>Dispensing Completed</DialogTitle>
               <DialogContent>
                  <Box sx={{display: 'flex', flexDirection: 'column', alignItems: 'center', py: 2}}>
                     <CheckCircleOutlined color="success" sx={{fontSize: 60, mb: 2}}/>
                     <Typography variant="h6" gutterBottom align="center">
                        Prescription successfully dispensed
                     </Typography>
                     <Typography variant="body1" align="center">
                        Prescription ID: {selectedPrescription?.id}
                     </Typography>
                     <Typography variant="body2" align="center" color="text.secondary" sx={{mt: 1}}>
                        {new Date().toLocaleString()}
                     </Typography>
                  </Box>
               </DialogContent>
               <DialogActions>
                  <Button onClick={() => setDispensingDialogOpen(false)}>Close</Button>
                  <Button
                     variant="outlined"
                     startIcon={<PrintOutlined/>}
                  >
                     Print Receipt
                  </Button>
               </DialogActions>
            </Dialog>
         </Paper>
      </Box>
   );
};

export default DispensePrescription;