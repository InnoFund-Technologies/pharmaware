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
   List,
   ListItem,
   ListItemText,
   MenuItem,
   Paper,
   Radio,
   RadioGroup,
   Tab,
   Tabs,
   TextField,
   Typography,
} from '@mui/material';
import {
   AddCircleOutline,
   DeleteOutline,
   HistoryOutlined,
   InfoOutlined,
   PrintOutlined,
   SaveOutlined,
   WarningAmber,
} from '@mui/icons-material';
import Grid from '@mui/material/Grid2';
import Container from "@components/ui/container";
import DrugSearch from "@components/search/drugs";
import FormsSearch from "@components/search/forms";

const NewPrescription = () => {
   // Mock data for patient search
   const mockPatients = [
      {id: 'PT-12345', name: 'John Doe', dob: '01/15/1980', allergies: 'Penicillin, Sulfa'},
      {id: 'PT-23456', name: 'Jane Smith', dob: '05/22/1975', allergies: 'Latex, Aspirin'},
      {id: 'PT-34567', name: 'Robert Johnson', dob: '11/30/1992', allergies: 'None'},
   ];

   // Mock medication history data
   const mockMedicationHistory = [
      {
         id: 1,
         patientId: 'PT-12345',
         medication: 'Lisinopril',
         strength: '10mg',
         form: 'Tablet',
         date: '2025-03-01',
         active: true
      },
      {
         id: 2,
         patientId: 'PT-12345',
         medication: 'Atorvastatin',
         strength: '20mg',
         form: 'Tablet',
         date: '2025-03-01',
         active: true
      },
      {
         id: 3,
         patientId: 'PT-12345',
         medication: 'Metformin',
         strength: '500mg',
         form: 'Tablet',
         date: '2025-02-15',
         active: false
      },
   ];

   const frequencies = [
      "Once daily", "Twice daily", "Three times daily", "Four times daily",
      "Every morning", "Every evening", "Every 4 hours", "Every 6 hours",
      "Every 8 hours", "Every 12 hours", "As needed", "With meals"
   ];

   // States
   const [selectedPatient, setSelectedPatient] = useState(null);
   const [tabValue, setTabValue] = useState(0);
   const [showInteractionWarning, setShowInteractionWarning] = useState(false);
   const [historyDialogOpen, setHistoryDialogOpen] = useState(false);
   const [selectedHistoryItem, setSelectedHistoryItem] = useState(null);

   const [prescriptions, setPrescriptions] = useState([
      {
         medication: "",
         strength: "",
         form: "",
         quantity: "",
         frequency: "",
         duration: "",
         refills: "0",
         instructions: ""
      }
   ]);

   // Handle patient selection
   const handlePatientSelect = (_, newValue) => {
      setSelectedPatient(newValue);
      // In a real app, you would fetch the patient's medication history here
   };

   // Get patient's active medications
   const getActiveMedications = () => {
      if (!selectedPatient) return [];
      return mockMedicationHistory.filter(med => med.patientId === selectedPatient.id && med.active);
   };

   // Get patient's medication history
   const getMedicationHistory = () => {
      if (!selectedPatient) return [];
      return mockMedicationHistory.filter(med => med.patientId === selectedPatient.id);
   };

   // Add a new prescription line
   const addPrescription = () => {
      setPrescriptions([
         ...prescriptions,
         {
            medication: "",
            strength: "",
            form: "",
            quantity: "",
            frequency: "",
            duration: "",
            refills: "0",
            instructions: ""
         }
      ]);
   };

   // Remove a prescription line
   const removePrescription = (index) => {
      if (prescriptions.length > 1) {
         const newPrescriptions = [...prescriptions];
         newPrescriptions.splice(index, 1);
         setPrescriptions(newPrescriptions);
      }
   };

   // Handle form changes
   const handleChange = (index, field, value) => {
      const newPrescriptions = [...prescriptions];
      newPrescriptions[index][field] = value;
      setPrescriptions(newPrescriptions);

      // Simple mock check for drug interactions
      if (field === 'medication' && value && getActiveMedications().length > 0) {
         setShowInteractionWarning(Math.random() > 0.7); // Randomly show warnings for demo purposes
      }
   };

   // Handle tab change
   const handleTabChange = (event, newValue) => {
      setTabValue(newValue);
   };

   // Open history dialog
   const openHistoryDialog = (item) => {
      setSelectedHistoryItem(item);
      setHistoryDialogOpen(true);
   };

   // Add medication from history to current prescription
   const addFromHistory = (medication) => {
      const newPrescription = {
         medication: medication.medication,
         strength: medication.strength,
         form: medication.form,
         quantity: "",
         frequency: "",
         duration: "",
         refills: "0",
         instructions: ""
      };

      setPrescriptions([...prescriptions, newPrescription]);
      setHistoryDialogOpen(false);
   };

   // Form submission
   const handleSubmit = (event) => {
      event.preventDefault();
      console.log("Prescription data:", prescriptions);
      // Here you would send the data to your API
      alert("Prescription saved successfully!");
   };

   return (
      <Container>
         <Paper elevation={3} sx={{p: 4}}>
            {/* Patient Search Section */}
            <Box sx={{mb: 4}}>
               <Typography variant="h6" gutterBottom>
                  Patient Search
               </Typography>
               <Autocomplete
                  options={mockPatients}
                  getOptionLabel={(option) => `${option.name} (ID: ${option.id}, DOB: ${option.dob})`}
                  value={selectedPatient}
                  onChange={handlePatientSelect}
                  renderInput={(params) => (
                     <TextField
                        {...params}
                        label="Search Patient by Name or ID"
                        variant="outlined"
                        fullWidth
                     />
                  )}
               />
            </Box>

            {/* Patient Information Section */}
            {selectedPatient && (
               <>
                  <Box sx={{mb: 4}}>
                     <Typography variant="h6" gutterBottom>
                        Patient Information
                     </Typography>
                     <Grid container spacing={3}>
                        <Grid size={{xs: 12, sm: 6}}>
                           <TextField
                              fullWidth
                              label="Patient Name"
                              variant="outlined"
                              value={selectedPatient.name}
                              slotProps={{
                                 input: {
                                    readOnly: true
                                 }
                              }}
                           />
                        </Grid>
                        <Grid size={{xs: 12, sm: 3}}>
                           <TextField
                              fullWidth
                              label="Date of Birth"
                              variant="outlined"
                              value={selectedPatient.dob}
                              slotProps={{
                                 input: {
                                    readOnly: true
                                 }
                              }}
                           />
                        </Grid>
                        <Grid size={{xs: 12, sm: 3}}>
                           <TextField
                              fullWidth
                              label="Patient ID"
                              variant="outlined"
                              value={selectedPatient.id}
                              slotProps={{
                                 input: {
                                    readOnly: true
                                 }
                              }}
                           />
                        </Grid>
                     </Grid>
                  </Box>

                  {/* Allergies and Active Medications Alert */}
                  <Box sx={{mb: 4}}>
                     {selectedPatient.allergies && selectedPatient.allergies !== 'None' && (
                        <Alert
                           severity="error"
                           icon={<WarningAmber/>}
                           sx={{mb: 2}}
                        >
                           <Typography variant="subtitle2" component="div">
                              <strong>ALLERGIES:</strong> {selectedPatient.allergies}
                           </Typography>
                        </Alert>
                     )}

                     {getActiveMedications().length > 0 && (
                        <Alert
                           severity="info"
                           icon={<InfoOutlined/>}
                        >
                           <Typography variant="subtitle2" component="div">
                              <strong>CURRENT MEDICATIONS:</strong>
                           </Typography>
                           <Box sx={{mt: 1}}>
                              {getActiveMedications().map((med) => (
                                 <Chip
                                    key={med.id}
                                    label={`${med.medication} ${med.strength}`}
                                    size="small"
                                    sx={{mr: 1, mb: 1}}
                                 />
                              ))}
                           </Box>
                        </Alert>
                     )}
                  </Box>

                  {/* Patient Medication History Tabs */}
                  <Box sx={{mb: 4}}>
                     <Box sx={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
                        <Typography variant="h6">Medication History</Typography>
                        <Button
                           variant="outlined"
                           startIcon={<HistoryOutlined/>}
                           onClick={() => setHistoryDialogOpen(true)}
                           size="small"
                        >
                           View Complete History
                        </Button>
                     </Box>

                     <Box sx={{borderBottom: 1, borderColor: 'divider', mt: 2}}>
                        <Tabs value={tabValue} onChange={handleTabChange} aria-label="medication history tabs">
                           <Tab label="Active Medications"/>
                           <Tab label="Recent Prescriptions"/>
                        </Tabs>
                     </Box>

                     <Box role="tabpanel" hidden={tabValue !== 0} sx={{py: 2}}>
                        {getActiveMedications().length > 0 ? (
                           <List dense>
                              {getActiveMedications().map((med) => (
                                 <ListItem
                                    key={med.id}
                                    secondaryAction={
                                       <Button
                                          size="small"
                                          variant="outlined"
                                          onClick={() => addFromHistory(med)}
                                       >
                                          Reuse
                                       </Button>
                                    }
                                 >
                                    <ListItemText
                                       primary={`${med.medication} ${med.strength} ${med.form}`}
                                       secondary={`Since: ${med.date}`}
                                    />
                                 </ListItem>
                              ))}
                           </List>
                        ) : (
                           <Typography variant="body2" sx={{py: 2}}>No active medications found.</Typography>
                        )}
                     </Box>

                     <Box role="tabpanel" hidden={tabValue !== 1} sx={{py: 2}}>
                        {getMedicationHistory().length > 0 ? (
                           <List dense>
                              {getMedicationHistory().map((med) => (
                                 <ListItem
                                    key={med.id}
                                    secondaryAction={
                                       <Button
                                          size="small"
                                          variant="outlined"
                                          onClick={() => addFromHistory(med)}
                                       >
                                          Reuse
                                       </Button>
                                    }
                                 >
                                    <ListItemText
                                       primary={`${med.medication} ${med.strength} ${med.form}`}
                                       secondary={`Prescribed: ${med.date} | Status: ${med.active ? 'Active' : 'Discontinued'}`}
                                    />
                                 </ListItem>
                              ))}
                           </List>
                        ) : (
                           <Typography variant="body2" sx={{py: 2}}>No medication history found.</Typography>
                        )}
                     </Box>
                  </Box>

                  <Divider sx={{mb: 4}}/>

                  {/* Drug Interaction Warning */}
                  {showInteractionWarning && (
                     <Alert
                        severity="warning"
                        sx={{mb: 4}}
                     >
                        <Typography variant="subtitle2">
                           <strong>Potential Drug Interaction Detected</strong>
                        </Typography>
                        <Typography variant="body2">
                           One or more medications may interact with the patient's current medications.
                           Please review before proceeding.
                        </Typography>
                     </Alert>
                  )}

                  {/* Prescription Form */}
                  <form onSubmit={handleSubmit}>
                     <Typography variant="h6" gutterBottom>
                        Prescription Details
                     </Typography>

                     {prescriptions.map((prescription, index) => (
                        <Box key={index} sx={{mb: 4, p: 2, border: '1px solid #e0e0e0', borderRadius: 1}}>
                           <Grid container spacing={3}>
                              <Grid size={{xs: 12, sm: 6}}>
                                 <DrugSearch
                                    onChange={(value) => handleChange(index, 'medication', value)}
                                    value={prescription.medication}
                                 />
                              </Grid>
                              <Grid size={{xs: 6, sm: 3}}>
                                 <TextField
                                    required
                                    label="Strength"
                                    value={prescription.strength}
                                    onChange={(e) => handleChange(index, 'strength', e.target.value)}
                                    fullWidth
                                    variant="outlined"
                                    placeholder="e.g. 500mg"
                                 />
                              </Grid>
                              <Grid size={{xs: 6, sm: 3}}>
                                 <FormsSearch
                                    onChange={(value) => handleChange(index, 'form', value)}
                                    value={prescription.form}
                                 />
                              </Grid>

                              <Grid size={{xs: 6, sm: 3}}>
                                 <TextField
                                    required
                                    label="Quantity"
                                    type="number"
                                    value={prescription.quantity}
                                    onChange={(e) => handleChange(index, 'quantity', e.target.value)}
                                    fullWidth
                                    variant="outlined"
                                 />
                              </Grid>
                              <Grid size={{xs: 6, sm: 4}}>
                                 <TextField
                                    required
                                    label="Frequency"
                                    value={prescription.frequency}
                                    onChange={(e) => handleChange(index, 'frequency', e.target.value)}
                                    select
                                    fullWidth
                                    variant="outlined"
                                 >
                                    {frequencies.map((option) => (
                                       <MenuItem key={option} value={option}>
                                          {option}
                                       </MenuItem>
                                    ))}
                                 </TextField>
                              </Grid>
                              <Grid size={{xs: 6, sm: 3}}>
                                 <TextField
                                    label="Duration"
                                    value={prescription.duration}
                                    onChange={(e) => handleChange(index, 'duration', e.target.value)}
                                    fullWidth
                                    variant="outlined"
                                    placeholder="e.g. 10 days"
                                 />
                              </Grid>
                              <Grid size={{xs: 6, sm: 2}}>
                                 <TextField
                                    label="Refills"
                                    type="number"
                                    value={prescription.refills}
                                    onChange={(e) => handleChange(index, 'refills', e.target.value)}
                                    fullWidth
                                    variant="outlined"
                                 />
                              </Grid>

                              <Grid size={{xs: 12}}>
                                 <TextField
                                    label="Special Instructions"
                                    value={prescription.instructions}
                                    onChange={(e) => handleChange(index, 'instructions', e.target.value)}
                                    fullWidth
                                    variant="outlined"
                                    multiline
                                    rows={2}
                                    placeholder="Take with food, avoid alcohol, etc."
                                 />
                              </Grid>

                              <Grid size={{xs: 12}}>
                                 <Box sx={{display: 'flex', justifyContent: 'flex-end'}}>
                                    {prescriptions.length > 1 && (
                                       <Button
                                          startIcon={<DeleteOutline/>}
                                          onClick={() => removePrescription(index)}
                                          color="error"
                                          sx={{mr: 1}}
                                       >
                                          Remove
                                       </Button>
                                    )}
                                 </Box>
                              </Grid>
                           </Grid>
                        </Box>
                     ))}

                     <Box sx={{mb: 4}}>
                        <Button
                           startIcon={<AddCircleOutline/>}
                           onClick={addPrescription}
                           variant="outlined"
                        >
                           Add Medication
                        </Button>
                     </Box>

                     <FormControl component="fieldset" sx={{mb: 3}}>
                        <FormLabel component="legend">Prescription Type</FormLabel>
                        <RadioGroup row defaultValue="regular">
                           <FormControlLabel value="regular" control={<Radio/>} label="Regular"/>
                           <FormControlLabel value="controlled" control={<Radio/>} label="Controlled Substance"/>
                           <FormControlLabel value="daw" control={<Radio/>} label="Dispense As Written"/>
                        </RadioGroup>
                     </FormControl>

                     <Box sx={{mb: 4}}>
                        <FormControlLabel
                           control={<Checkbox required/>}
                           label="I certify that this prescription is medically necessary and appropriate for this patient."
                        />
                     </Box>

                     <Divider sx={{mb: 3}}/>

                     <Box sx={{display: 'flex', justifyContent: 'space-between'}}>
                        <Button variant="outlined">
                           Cancel
                        </Button>
                        <Box>
                           <Button
                              variant="outlined"
                              startIcon={<PrintOutlined/>}
                              sx={{mr: 2}}
                           >
                              Print
                           </Button>
                           <Button
                              type="submit"
                              variant="contained"
                              color="primary"
                              startIcon={<SaveOutlined/>}
                              disabled={!selectedPatient || prescriptions[0].medication === ""}
                           >
                              Save Prescription
                           </Button>
                        </Box>
                     </Box>
                  </form>
               </>
            )}

            {/* History Dialog */}
            <Dialog
               open={historyDialogOpen}
               onClose={() => setHistoryDialogOpen(false)}
               maxWidth="md"
               fullWidth
            >
               <DialogTitle>Complete Medication History</DialogTitle>
               <DialogContent>
                  {selectedPatient && getMedicationHistory().length > 0 ? (
                     <List>
                        {getMedicationHistory().map((med) => (
                           <ListItem key={med.id} divider>
                              <ListItemText
                                 primary={
                                    <Typography variant="subtitle1">
                                       {med.medication} {med.strength} {med.form}
                                       {med.active &&
                                           <Chip
                                               label="Active"
                                               color="primary"
                                               size="small"
                                               sx={{ml: 1}}
                                           />
                                       }
                                    </Typography>
                                 }
                                 secondary={`Prescribed: ${med.date}`}
                              />
                              <Button
                                 variant="outlined"
                                 size="small"
                                 onClick={() => addFromHistory(med)}
                              >
                                 Reuse
                              </Button>
                           </ListItem>
                        ))}
                     </List>
                  ) : (
                     <Typography>No medication history found.</Typography>
                  )}
               </DialogContent>
               <DialogActions>
                  <Button onClick={() => setHistoryDialogOpen(false)}>Close</Button>
               </DialogActions>
            </Dialog>
         </Paper>
      </Container>
   );
};

export default NewPrescription;