import {useEffect, useMemo, useState} from 'react';
import {
   Box,
   Checkbox,
   Chip,
   Collapse,
   Grid,
   IconButton,
   Paper,
   Stack,
   Tab,
   Table,
   TableBody,
   TableCell,
   TableContainer,
   TableHead,
   TableRow,
   Tabs,
   Tooltip,
   Typography
} from '@mui/material';
import {Add, ExpandMore, Fullscreen, KeyboardArrowLeft, KeyboardArrowRight, Print, Save} from '@mui/icons-material';
import {useParams} from "react-router-dom";
import {useAppDispatch, useAppSelector} from "@lib/redux-hooks";
import {fetchPatient} from "@redux/slices/patients/patientSlice";
import Container from "@components/ui/container";
import dayjs from "dayjs";
import {
   Timeline,
   TimelineConnector,
   TimelineContent,
   TimelineDot,
   TimelineItem,
   timelineItemClasses,
   TimelineSeparator
} from "@mui/lab";
import {calculateBMI} from "@renderer/pages/patients/utilities/calculateBMI";
import Divider from "@mui/material/Divider";
import {parseBP} from "@renderer/pages/patients/utilities/parseBP";
import {blue, grey, purple} from "@mui/material/colors";

const MedicalDashboard = () => {
   const {patientId} = useParams();
   const {patient, status} = useAppSelector((state) => state.patient);
   const dispatch = useAppDispatch();
   const [open, setOpen] = useState('');

   useEffect(() => {
      if (!patientId) return;
      if (patient?.id !== +patientId || status === 'idle') {
         dispatch(fetchPatient(+patientId))
      }
   }, [patientId])

   const weight = useMemo(() => patient?.medicalRecord?.weight ?? 0, [patient?.medicalRecord?.weight])
   const height = useMemo(() => patient?.medicalRecord?.height ?? 0, [patient?.medicalRecord?.height])
   const age = useMemo(() => dayjs().diff(patient?.dateOfBirth, 'year'), [patient?.dateOfBirth])
   const bmi = useMemo(() => {
      if (!patient) {
         return {value: 0, healthyRange: '--', category: {color: '#fff', label: 'Not calculated'}}
      }
      return calculateBMI({
         weight,
         height,
         age,
         gender: patient?.gender
      })
   }, [patient])

   const bp = useMemo(() => parseBP(patient?.medicalRecord?.bloodPressure), [patient])

   console.log(bmi)

   const [value, setValue] = useState(0);
   const [labTabValue, setLabTabValue] = useState(0);
   const [assessmentTabValue, setAssessmentTabValue] = useState(0);
   const [selectedPatient, setSelectedPatient] = useState('Jane Smith');

   const handleChange = (_: unknown, newValue: number) => {
      setValue(newValue);
   };

   const handleLabTabChange = (_: unknown, newValue: number) => {
      setLabTabValue(newValue);
   };

   const handleAssessmentTabChange = (_: unknown, newValue: number) => {
      setAssessmentTabValue(newValue);
   };

   // Example data
   const patients = ['Jane Smith', 'Cameron Whitney', 'Shiloh Douglas'];
   const labTests = [
      {name: 'Glucose', min: 100, max: 150},
      {name: 'HDL', min: 100, max: 900},
      {name: 'Triglycerides', min: 100, max: 500},
      {name: 'Hemoglobin A1c', min: 100, max: 500}
   ];
   const procedures = [
      {type: 'CPT', description: 'Doppler Echo Exam, Heart', code: '123456', source: 'SPL'},
      {type: 'Type', description: 'Doppler Echo Exam, Heart', code: '123456', source: 'SPL'},
      {type: 'Type', description: 'Doppler Echo Exam, Heart', code: '123456', source: 'SPL'},
      {type: 'Type', description: 'Doppler Echo Exam, Heart', code: '123456', source: 'SPL'}
   ];
   const medications = [
      '03-07-2015 Ambien CR 6.25mg oral tablet, ext release multilayer, 30 tablets',
      '01-05-2021 Allegra-D 12 Hour 60-120mg oral tablet extended release, 30 tablets',
      '03-07-2015 Ambien CR 6.25mg oral tablet, ext release multilayer, 30 tablets',
      '01-05-2021 Allegra-D 12 Hour 60-120mg oral tablet extended release, 30 tablets'
   ];
   const allergies = [
      'Bee Sting (Hives)',
      'Mold',
      'Penicillin (Upset Stomach)',
      'Tylenol (Hives)'
   ];
   const surgicalHistory = [
      'ACL Repair 1986',
      'Breast Lumpectomy 1996',
      'Back Surgery',
      'Angioplasty'
   ];

   return (
      <Container>
         {/* Main content */}
         <Grid container spacing={3}>
            {/* Patient selector */}
            <Grid size={{xs: 12}}>
               <Paper>
                  <Tabs
                     value={patients.indexOf(selectedPatient)}
                     variant="scrollable"
                     scrollButtons="auto"
                     sx={{
                        minHeight: 36,
                        '& .MuiTab-root': {
                           color: 'white',
                           minHeight: 36,
                           py: 0.5,
                           textTransform: 'none',
                           fontSize: '0.875rem'
                        }
                     }}
                  >
                     {patients.map((patient) => (
                        <Tab
                           key={patient}
                           label={patient}
                           onClick={() => setSelectedPatient(patient)}
                        />
                     ))}
                     <Tab
                        disableRipple
                        component="div"
                        sx={{
                           p: 0,
                           minWidth: 30,
                        }}
                        label={
                           <Tooltip title="Add relative">
                              <IconButton size="small" sx={{ml: 1, color: 'white'}}>
                                 <Add fontSize="small"/>
                              </IconButton>
                           </Tooltip>
                        }/>
                  </Tabs>

                  {/* Patient info */}
                  <Stack direction="row" justifyContent="space-between">
                     <Box>
                        <Typography sx={{pt: 2, pl: 2}} fontWeight={600} variant="h4">{patient?.name}</Typography>
                        {/* Patient details */}
                        <Stack gap={1} direction="row" sx={{p: 2}}>
                           <Typography variant="body2" color="text.secondary">{patient?.gender}</Typography>
                           <Typography variant="body2" color="text.secondary">•</Typography>
                           <Typography variant="body2" color="text.secondary">Accountant</Typography>
                           <Typography variant="body2" color="text.secondary">•</Typography>
                           <Typography
                              variant="body2"
                              color="text.secondary">
                              {age}{" "}years
                           </Typography>
                        </Stack>

                        {/* Patient metrics */}
                        <Stack direction="row" sx={{px: 2}} gap={3}>
                           <Paper
                              elevation={4}
                              sx={{
                                 textAlign: 'center',
                                 width: 180,
                                 p: 2,
                                 borderRadius: 2,
                                 boxShadow: 2,
                                 position: 'relative',
                                 overflow: 'hidden',
                                 '&::before': {
                                    content: '""',
                                    position: 'absolute',
                                    top: 0,
                                    left: 0,
                                    width: '100%',
                                    height: '4px',
                                    bgcolor: bmi?.category.color || 'grey.300'
                                 }
                              }}
                           >
                              <Box sx={{mb: 1}}>
                                 <Typography
                                    color={bmi?.category.color}
                                    variant="h4"
                                    fontWeight="bold"
                                 >
                                    {bmi?.value || '--'}
                                 </Typography>
                                 <Typography
                                    variant="body2"
                                    color="text.secondary"
                                    sx={{textTransform: 'initial'}}
                                 >
                                    kg/m<sup>2</sup>
                                 </Typography>
                              </Box>

                              <Divider sx={{my: 1}}/>

                              <Typography
                                 variant="body1"
                                 fontWeight="medium"
                                 color={bmi?.category.color || 'text.primary'}
                              >
                                 {bmi?.category?.label}
                              </Typography>

                              <Typography
                                 variant="caption"
                                 color="text.secondary"
                                 sx={{display: 'block', mt: 0.5}}
                              >
                                 Healthy range: {bmi?.healthyRange}
                              </Typography>
                           </Paper>

                           <Paper
                              elevation={4}
                              sx={{
                                 textAlign: 'center',
                                 width: 180,
                                 p: 2,
                                 borderRadius: 2,
                                 boxShadow: 2,
                                 position: 'relative',
                                 overflow: 'hidden',
                                 '&::before': {
                                    content: '""',
                                    position: 'absolute',
                                    top: 0,
                                    left: 0,
                                    width: '100%',
                                    height: '4px',
                                    bgcolor: bp?.category?.color || 'grey.300'
                                 }
                              }}
                           >
                              <Box sx={{mb: 1}}>
                                 <Typography
                                    color={bp?.category?.color}
                                    variant="h4"
                                    fontWeight="bold"
                                 >
                                    {`${bp?.systolic}/${bp?.diastolic}` || '--/--'}
                                 </Typography>
                                 <Typography
                                    variant="body2"
                                    color="text.secondary"
                                    sx={{textTransform: 'initial'}}
                                 >
                                    mmHg
                                 </Typography>
                              </Box>

                              <Divider sx={{my: 1}}/>

                              <Typography
                                 variant="body1"
                                 fontWeight="medium"
                                 color={bp?.category?.color || 'text.primary'}
                              >
                                 {bp?.category?.label || 'Not measured'}
                              </Typography>

                              <Typography
                                 variant="caption"
                                 color="text.secondary"
                                 sx={{display: 'block', mt: 0.5}}
                              >
                                 Healthy range: 120/80
                              </Typography>
                           </Paper>

                           <Paper
                              elevation={4}
                              sx={{
                                 textAlign: 'center',
                                 width: 180,
                                 p: 2,
                                 borderRadius: 2,
                                 boxShadow: 2,
                                 position: 'relative',
                                 overflow: 'hidden',
                                 '&::before': {
                                    content: '""',
                                    position: 'absolute',
                                    top: 0,
                                    left: 0,
                                    width: '100%',
                                    height: '4px',
                                    bgcolor: grey[400]
                                 }
                              }}
                           >
                              <Box sx={{mb: 1}}>
                                 <Typography
                                    color={grey[400]}
                                    variant="h4"
                                    fontWeight="bold"
                                 >
                                    {patient?.medicalRecord?.weight || '--'}
                                 </Typography>
                                 <Typography
                                    variant="body2"
                                    color="text.secondary"
                                    sx={{textTransform: 'initial'}}
                                 >
                                    kg
                                 </Typography>
                              </Box>

                              <Divider sx={{my: 1}}/>

                              <Typography
                                 variant="body1"
                                 fontWeight="medium"
                              >
                                 Weight
                              </Typography>

                              <Typography
                                 variant="caption"
                                 color="text.secondary"
                                 sx={{display: 'block', mt: 0.5}}
                              >
                                 {`Last updated: ${patient?.medicalRecord?.lastWeightDate || 'Not recorded'}`}
                              </Typography>
                           </Paper>

                           <Paper
                              elevation={4}
                              sx={{
                                 textAlign: 'center',
                                 width: 180,
                                 p: 2,
                                 borderRadius: 2,
                                 boxShadow: 2,
                                 position: 'relative',
                                 overflow: 'hidden',
                                 '&::before': {
                                    content: '""',
                                    position: 'absolute',
                                    top: 0,
                                    left: 0,
                                    width: '100%',
                                    height: '4px',
                                    bgcolor: grey[400]
                                 }
                              }}
                           >
                              <Box sx={{mb: 1}}>
                                 <Typography
                                    color={grey[400]}
                                    variant="h4"
                                    fontWeight="bold"
                                 >
                                    {patient?.medicalRecord?.height || '--'}
                                 </Typography>
                                 <Typography
                                    variant="body2"
                                    color="text.secondary"
                                    sx={{textTransform: 'initial'}}
                                 >
                                    cm
                                 </Typography>
                              </Box>

                              <Divider sx={{my: 1}}/>

                              <Typography
                                 variant="body1"
                                 fontWeight="medium"
                              >
                                 Height
                              </Typography>

                              <Typography
                                 variant="caption"
                                 color="text.secondary"
                                 sx={{display: 'block', mt: 0.5}}
                              >
                                 {`Last updated: ${patient?.medicalRecord?.lastHeightDate || 'Not recorded'}`}
                              </Typography>
                           </Paper>
                        </Stack>
                     </Box>

                     <Box>
                        {/* Patient diagnoses */}
                        <Box sx={{p: 2}}>
                           <Box sx={{mb: 1}}>
                              <Typography variant="body1" fontWeight="bold">Own diagnosis</Typography>
                              <Box sx={{mt: 1}}>
                                 <Chip label="Obesity" sx={{mr: 1, bgcolor: '#fff3e0', color: '#e65100'}}/>
                                 <Chip label="Uncontrolled Type 2" sx={{bgcolor: '#fff3e0', color: '#e65100'}}/>
                              </Box>
                           </Box>

                           <Box sx={{mt: 2}}>
                              <Typography variant="body1" fontWeight="bold">Health barriers</Typography>
                              <Box sx={{mt: 1}}>
                                 <Chip label="Fear of medication" sx={{mr: 1, bgcolor: '#e3f2fd', color: '#0d47a1'}}/>
                                 <Chip label="Fear of insulin" sx={{bgcolor: '#e3f2fd', color: '#0d47a1'}}/>
                              </Box>
                           </Box>
                        </Box>
                     </Box>
                  </Stack>

                  {/* Main tabs */}
                  <Tabs
                     value={value}
                     onChange={handleChange}
                     variant="scrollable"
                     scrollButtons="auto"
                     sx={{
                        mt: 2,
                        border: 0,
                        '& .MuiTab-root': {
                           color: 'white',
                           textTransform: 'none',
                           fontSize: '0.875rem'
                        }
                     }}
                  >
                     <Tab label="Overview"/>
                     <Tab label="Mediacal Aid"/>
                     <Tab label="Refills"/>
                     <Tab label="Prescription"/>
                     <Tab label="Billing"/>
                  </Tabs>
               </Paper>
            </Grid>

            {/* Left panel */}
            <Grid size={{xs: 4}}>
               <Paper>
                  <Box sx={{
                     display: 'flex',
                     alignItems: 'center',
                     justifyContent: 'space-between',
                     p: 1,
                     borderBottom: '1px solid #333'
                  }}>
                     <Typography variant="body1">Face Sheet</Typography>
                     <IconButton size="small" sx={{color: 'white'}}>
                        <Add fontSize="small"/>
                     </IconButton>
                  </Box>

                  {/* Vaccination section */}
                  <Box sx={{p: 2}}>
                     <Box sx={{display: 'flex', justifyContent: 'space-between', mb: 1}}>
                        <Typography variant="subtitle1">Vaccination</Typography>
                        <IconButton size="small" sx={{color: 'white'}}>
                           <ExpandMore fontSize="small"/>
                        </IconButton>
                     </Box>
                     <Typography variant="body2" sx={{mb: 2}}>01-05-2021 Influenza (3 Years and Up)
                        Administered</Typography>
                  </Box>

                  {/* Current Medication section */}
                  <Box sx={{p: 2, borderTop: '1px solid #333'}}>
                     <Box sx={{display: 'flex', justifyContent: 'space-between', mb: 1}}>
                        <Typography variant="subtitle1">Current Medication</Typography>
                        <IconButton size="small" sx={{color: 'white'}}>
                           <ExpandMore fontSize="small"/>
                        </IconButton>
                     </Box>

                     <Timeline sx={{
                        bgcolor: '#191919',
                        borderRadius: 2,
                        overflowY: 'auto',
                        maxHeight: 250,
                        border: (theme) => `1px solid ${theme.palette.divider}`,
                        [`& .${timelineItemClasses.root}:before`]: {
                           flex: 0,
                           padding: 0,
                        },
                     }}>
                        {medications.map((med, index) => (
                           <TimelineItem key={index}>
                              <TimelineSeparator>
                                 <TimelineDot/>
                                 <TimelineConnector/>
                              </TimelineSeparator>
                              <TimelineContent>
                                 <Typography variant="body2"
                                             color="textSecondary"> {dayjs(med.slice(0, 10)).format('D MMMM YYYY')}</Typography>
                                 <Typography variant="body1" component="span">
                                    {med.slice(10)}
                                 </Typography>
                              </TimelineContent>
                           </TimelineItem>
                        ))}
                     </Timeline>

                  </Box>

                  {/* Allergy section */}

                  <Box sx={{p: 2, borderTop: '1px solid #333'}}>
                     <Box sx={{display: 'flex', justifyContent: 'space-between', mb: 1}} onClick={() => setOpen('All')}>
                        <Typography variant="subtitle1">Allergy</Typography>
                        <IconButton size="small" sx={{color: 'white'}}>
                           <ExpandMore fontSize="small"/>
                        </IconButton>
                     </Box>
                     <Collapse in={open === 'All'} timeout="auto" unmountOnExit>
                        {allergies.map((allergy, index) => (
                           <Typography
                              key={index} variant="body2"
                              sx={{'&:nth-of-type(odd)': {bgcolor: '#191919'}, p: 2}}>{allergy}</Typography>
                        ))}
                     </Collapse>
                  </Box>


               </Paper>
            </Grid>

            {/* Right panel */}
            <Grid size={{xs: 8}}>
               <Stack sx={{flex: 2, display: 'flex', flexDirection: 'column', gap: 3}}>
                  {/* Lab section */}
                  <Paper>
                     <Box sx={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        p: 1,
                        borderBottom: '1px solid #333'
                     }}>
                        <Typography variant="body1">Lab</Typography>
                        <IconButton size="small" sx={{color: 'white'}}>
                           <Add fontSize="small"/>
                        </IconButton>
                     </Box>

                     <Tabs
                        value={labTabValue}
                        onChange={handleLabTabChange}
                        sx={{
                           '& .MuiTab-root': {
                              color: 'white',
                              textTransform: 'none',
                              fontSize: '0.875rem'
                           }
                        }}
                     >
                        <Tab label="Results"/>
                        <Tab label="Remarks"/>
                        <Tab label="Attached"/>
                     </Tabs>

                     <Box sx={{p: 2}}>
                        <Typography variant="body2" sx={{mb: 2}}>Lab Results Data</Typography>

                        <Box sx={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2}}>
                           <Box>
                              <IconButton size="small" sx={{color: 'white', mr: 1}}>
                                 <Fullscreen fontSize="small"/>
                              </IconButton>
                              <IconButton size="small" sx={{color: 'white', mr: 1}}>
                                 <KeyboardArrowLeft fontSize="small"/>
                              </IconButton>
                              <IconButton size="small" sx={{color: 'white', mr: 1}}>
                                 <KeyboardArrowRight fontSize="small"/>
                              </IconButton>
                              <IconButton size="small" sx={{color: 'white', mr: 1}}>
                                 <Print fontSize="small"/>
                              </IconButton>
                              <IconButton size="small" sx={{color: 'white'}}>
                                 <Save fontSize="small"/>
                              </IconButton>
                           </Box>
                        </Box>

                        <Grid container spacing={2} sx={{mb: 2}}>
                           <Grid size={{xs: 4}}>
                              <Typography variant="body2" color="text.secondary">Order Number: LAB12345</Typography>
                              <Typography variant="body2" color="text.secondary">Lab: Quest Diagnosis</Typography>
                              <Typography variant="body2" color="text.secondary">Status: Complete</Typography>
                              <Typography variant="body2" color="text.secondary">Review Results</Typography>
                           </Grid>
                           <Grid size={{xs: 4}}>
                              <Typography variant="body2" color="text.secondary">Order Number: LAB12345</Typography>
                              <Typography variant="body2" color="text.secondary">Lab: Quest Diagnosis</Typography>
                              <Typography variant="body2" color="text.secondary">Status: Complete</Typography>
                              <Typography variant="body2" color="text.secondary">Review Results</Typography>
                           </Grid>
                           <Grid size={{xs: 4}}>
                              <Typography variant="body2" color="text.secondary">Order Number: LAB12345</Typography>
                              <Typography variant="body2" color="text.secondary">Lab: Quest Diagnosis</Typography>
                              <Typography variant="body2" color="text.secondary">Status: Complete</Typography>
                              <Typography variant="body2" color="text.secondary">Review Results</Typography>
                           </Grid>
                        </Grid>

                        <Typography variant="body2" sx={{mb: 2}}>HL7ADHOC</Typography>

                        <TableContainer>
                           <Table size="small">
                              <TableHead>
                                 <TableRow>
                                    <TableCell sx={{color: 'white', borderBottom: '1px solid #333'}}>Hide</TableCell>
                                    <TableCell sx={{color: 'white', borderBottom: '1px solid #333'}}>Test
                                       Name</TableCell>
                                    <TableCell sx={{color: 'white', borderBottom: '1px solid #333'}}>ICD</TableCell>
                                    <TableCell sx={{color: 'white', borderBottom: '1px solid #333'}}>ABN</TableCell>
                                    <TableCell sx={{color: 'white', borderBottom: '1px solid #333'}}>Results</TableCell>
                                    <TableCell sx={{color: 'white', borderBottom: '1px solid #333'}}>Unit</TableCell>
                                    <TableCell sx={{color: 'white', borderBottom: '1px solid #333'}}>Min</TableCell>
                                    <TableCell sx={{color: 'white', borderBottom: '1px solid #333'}}>Max</TableCell>
                                    <TableCell sx={{color: 'white', borderBottom: '1px solid #333'}}>Hide</TableCell>
                                    <TableCell sx={{color: 'white', borderBottom: '1px solid #333'}}>EDU</TableCell>
                                 </TableRow>
                              </TableHead>
                              <TableBody>
                                 {labTests.map((test, index) => (
                                    <TableRow key={index} sx={{'&:nth-of-type(odd)': {bgcolor: '#222'}}}>
                                       <TableCell sx={{color: 'white', borderBottom: '1px solid #333'}}>
                                          <Checkbox size="small"
                                                    sx={{color: 'gray', '&.Mui-checked': {color: 'white'}}}/>
                                       </TableCell>
                                       <TableCell
                                          sx={{color: 'white', borderBottom: '1px solid #333'}}>{test.name}</TableCell>
                                       <TableCell sx={{color: 'white', borderBottom: '1px solid #333'}}>--</TableCell>
                                       <TableCell sx={{color: 'white', borderBottom: '1px solid #333'}}>--</TableCell>
                                       <TableCell sx={{color: 'white', borderBottom: '1px solid #333'}}>--</TableCell>
                                       <TableCell sx={{color: 'white', borderBottom: '1px solid #333'}}>--</TableCell>
                                       <TableCell
                                          sx={{color: 'white', borderBottom: '1px solid #333'}}>{test.min}</TableCell>
                                       <TableCell
                                          sx={{color: 'white', borderBottom: '1px solid #333'}}>{test.max}</TableCell>
                                       <TableCell sx={{color: 'white', borderBottom: '1px solid #333'}}>
                                          <Checkbox size="small"
                                                    sx={{color: 'gray', '&.Mui-checked': {color: 'white'}}}/>
                                       </TableCell>
                                       <TableCell sx={{color: 'white', borderBottom: '1px solid #333'}}>--</TableCell>
                                    </TableRow>
                                 ))}
                              </TableBody>
                           </Table>
                        </TableContainer>
                     </Box>
                  </Paper>

                  {/* Assessment & Plan section */}
                  <Paper>
                     <Box sx={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        p: 1,
                        borderBottom: '1px solid #333'
                     }}>
                        <Typography variant="body1">Assessment & Plan</Typography>
                        <IconButton size="small" sx={{color: 'white'}}>
                           <Add fontSize="small"/>
                        </IconButton>
                     </Box>

                     <Tabs
                        value={assessmentTabValue}
                        onChange={handleAssessmentTabChange}
                        sx={{
                           '& .MuiTab-root': {
                              color: 'white',
                              textTransform: 'none',
                              fontSize: '0.875rem'
                           }
                        }}
                     >
                        <Tab label="ICD"/>
                        <Tab label="CPT/HCPC"/>
                        <Tab label="Snomed CT"/>
                        <Tab label="Goal"/>
                        <Tab label="Notes"/>
                     </Tabs>

                     <TableContainer>
                        <Table size="small">
                           <TableHead>
                              <TableRow>
                                 <TableCell sx={{color: 'white', borderBottom: '1px solid #333'}}>Del</TableCell>
                                 <TableCell sx={{color: 'white', borderBottom: '1px solid #333'}}>Type</TableCell>
                                 <TableCell
                                    sx={{color: 'white', borderBottom: '1px solid #333'}}>Description</TableCell>
                                 <TableCell sx={{color: 'white', borderBottom: '1px solid #333'}}>Code</TableCell>
                                 <TableCell sx={{color: 'white', borderBottom: '1px solid #333'}}>Modifier</TableCell>
                                 <TableCell sx={{color: 'white', borderBottom: '1px solid #333'}}>ICD</TableCell>
                                 <TableCell sx={{color: 'white', borderBottom: '1px solid #333'}}>RVU</TableCell>
                                 <TableCell sx={{color: 'white', borderBottom: '1px solid #333'}}>Source</TableCell>
                                 <TableCell sx={{color: 'white', borderBottom: '1px solid #333'}}>Surgery</TableCell>
                              </TableRow>
                           </TableHead>
                           <TableBody>
                              {procedures.map((procedure, index) => (
                                 <TableRow key={index} sx={{'&:nth-of-type(odd)': {bgcolor: '#222'}}}>
                                    <TableCell sx={{color: 'white', borderBottom: '1px solid #333'}}>
                                       <Checkbox size="small" sx={{color: 'gray', '&.Mui-checked': {color: 'white'}}}/>
                                    </TableCell>
                                    <TableCell sx={{
                                       color: 'white',
                                       borderBottom: '1px solid #333'
                                    }}>{procedure.type}</TableCell>
                                    <TableCell sx={{
                                       color: 'white',
                                       borderBottom: '1px solid #333'
                                    }}>{procedure.description}</TableCell>
                                    <TableCell sx={{
                                       color: 'white',
                                       borderBottom: '1px solid #333'
                                    }}>{procedure.code}</TableCell>
                                    <TableCell sx={{color: 'white', borderBottom: '1px solid #333'}}>--</TableCell>
                                    <TableCell sx={{color: 'white', borderBottom: '1px solid #333'}}>--</TableCell>
                                    <TableCell sx={{color: 'white', borderBottom: '1px solid #333'}}>--</TableCell>
                                    <TableCell sx={{
                                       color: 'white',
                                       borderBottom: '1px solid #333'
                                    }}>{procedure.source}</TableCell>
                                    <TableCell sx={{color: 'white', borderBottom: '1px solid #333'}}>
                                       <Checkbox size="small" sx={{color: 'gray', '&.Mui-checked': {color: 'white'}}}/>
                                    </TableCell>
                                 </TableRow>
                              ))}
                           </TableBody>
                        </Table>
                     </TableContainer>
                  </Paper>

                  {/* HPI section */}
                  <Paper>
                     <Box sx={{display: 'flex', p: 1, borderBottom: '1px solid #333'}}>
                        <Typography variant="body1" sx={{mr: 2}}>HPI</Typography>
                        <Typography variant="body1" sx={{mx: 2}}>Cardio Vascular</Typography>
                        <Typography variant="body1" sx={{mx: 2}}>ROS</Typography>
                        <Typography variant="body1" sx={{mx: 2}}>Cardiology</Typography>
                        <IconButton size="small" sx={{color: 'white'}}>
                           <Add fontSize="small"/>
                        </IconButton>
                     </Box>

                     <TableContainer>
                        <Table size="small">
                           <TableHead>
                              <TableRow>
                                 <TableCell sx={{color: 'white', borderBottom: '1px solid #333'}}>Del</TableCell>
                                 <TableCell sx={{color: 'white', borderBottom: '1px solid #333'}}>Complaint</TableCell>
                                 <TableCell sx={{color: 'white', borderBottom: '1px solid #333'}}>Chief?</TableCell>
                              </TableRow>
                           </TableHead>
                           <TableBody>
                              <TableRow>
                                 <TableCell sx={{color: 'white', borderBottom: '1px solid #333'}}>
                                    <Checkbox size="small" sx={{color: 'gray', '&.Mui-checked': {color: 'white'}}}/>
                                 </TableCell>
                                 <TableCell sx={{color: 'white', borderBottom: '1px solid #333'}}>Diabetic foot
                                    care</TableCell>
                                 <TableCell sx={{color: 'white', borderBottom: '1px solid #333'}}>
                                    <Checkbox size="small" sx={{color: 'gray', '&.Mui-checked': {color: 'white'}}}/>
                                 </TableCell>
                              </TableRow>
                           </TableBody>
                        </Table>
                     </TableContainer>
                  </Paper>
               </Stack>
            </Grid>
         </Grid>
      </Container>
   );
};

export default MedicalDashboard;