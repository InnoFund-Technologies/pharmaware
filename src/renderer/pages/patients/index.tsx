import {
   Box,
   Container,
   IconButton,
   InputAdornment,
   Paper,
   TextField,
   Typography,
   Zoom
} from "@mui/material";
import * as React from 'react';
import {useCallback, useEffect, useMemo} from 'react';
import {IPatient} from "@src/types";
import {useAppDispatch, useAppSelector, useDispatchAction} from "@lib/redux-hooks";
import Modal from "@src/renderer/components/ui/modal";
import AddIcon from "@mui/icons-material/Add";
import PageHeader from "@components/ui/pageHeader";
import PersonIcon from "@mui/icons-material/Person";
import dayjs from "dayjs";
import CreatePatient from "@components/patients/createPatient";
import {createPatient} from "@redux/slices/patients/patientSlice";
import SearchIcon from "@mui/icons-material/Search";
import {ClearIcon} from "@mui/x-date-pickers";
import Fuse, {FuseResult} from "fuse.js";
import {loadingState} from "@redux/types";
import {modalAction} from "@redux/appActions/modalSlice";
import {fetchPatients} from "@redux/slices/patients/patientsSlice";
import DataGrid, {GridColDef} from "@components/ui/table";
import {capitalize} from "lodash";

const columns: GridColDef<IPatient>[] = [
   {
      field: 'id',
      headerName: 'ID',
      width: 100,
   }, {
      field: 'name',
      headerName: 'Name',
      width: 200,

   }, {
      field: 'dateOfBirth',
      headerName: 'D.O.B',
      valueFormatter: (value) => dayjs(value.dateOfBirth).format('D MMM YYYY'),
   }, {
      field: 'gender',
      headerName: 'Gender',
      width: 130,
      valueGetter: (value) => capitalize(value.gender)
   }, {
      field: 'mobile',
      headerName: 'Contact',
      type: 'number',
      width: 150
   }, {
      field: 'medicalRecord',
      headerName: 'Medical Aid',
   }, {
      field: 'primaryLanguage',
      headerName: 'Language',
   }, {
      field: 'religion',
      headerName: 'Religion',
   }, {
      field: 'maritalStatus',
      headerName: 'Status',
   }, {
      field: 'nextOfKin',
      headerName: 'Next of kin',
      sx: {
         py: 1
      },
      valueGetter: (value) => (
         <>
            <Typography color="textDisabled" variant="body2">{value.nextOfKin?.relationship}</Typography>
            {value?.nextOfKin?.name}
         </>
      ),

   }, {
      field: 'nextOfKinTelephone',
      headerName: 'Next of kin',
      valueGetter: (row) => row.nextOfKin?.telephone || ''
   }
];

export default function Patients() {
   const dispatch = useAppDispatch();
   const {openModal} = useDispatchAction();

   const {patients, status} = useAppSelector((state) => state.patients);
   const [filteredPatients, setFilteredPatients] = React.useState<FuseResult<IPatient>[]>([]);
   const [searchText, setSearchText] = React.useState('');

   const options = useMemo(() => ({
      keys: ["name", "medicalAidNumber", "nextOfKinTelephone", 'mobile'],
      threshold: 0.4,
   }), [])

   useEffect(() => {
      if (patients.length === 0) {
         dispatch(fetchPatients({limit: 30}));
      }
   }, [open, patients]);

   const patientsIndexes = useMemo(() => Fuse.createIndex(options.keys, patients), [options])

   const patientFuse = useMemo(() => new Fuse(patients, options, patientsIndexes), [patients, patientsIndexes, options])

   const displayPatients = useMemo(() => searchText ? filteredPatients.map(result => result.item) : patients, [filteredPatients, patients, searchText])

   const handleSearchChange = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
      const searchValue = event.target.value;
      setSearchText(searchValue);
      if (searchValue) {
         const drugResults = patientFuse.search(searchValue);
         console.log('drugResults', drugResults)
         setFilteredPatients(drugResults);
      }
   }, [patientFuse]);

   const handleSubmit = (patient: IPatient) => {
      return dispatch(createPatient(patient)).unwrap()
   }

   return (
      <Container>
         <PageHeader
            icon={<PersonIcon/>}
            header="Patients"
            action={{
               label: 'Add New Patient',
               startIcon: <AddIcon/>,
               cb: () => openModal(modalAction.CREATE_PATIENT)
            }}/>
         <Paper sx={{height: '100%', width: '100%', overflow: 'hidden'}}>
            <Box sx={{
               p: 2,
               position: 'sticky',
               top: 0,
               zIndex: 2,
               backgroundColor: 'background.paper',
               borderBottom: 1,
               borderColor: 'divider'
            }}>
               <TextField
                  fullWidth
                  placeholder="Search patients by name..."
                  variant="outlined"
                  value={searchText}
                  onChange={handleSearchChange}
                  slotProps={{
                     input: {
                        startAdornment: (
                           <InputAdornment position="start">
                              <SearchIcon/>
                           </InputAdornment>
                        ),
                        endAdornment: (
                           <InputAdornment position="end">
                              <Zoom in={Boolean(searchText)} style={{transitionDelay: searchText ? '500ms' : '0ms'}}>
                                 <IconButton size="small" onClick={() => setSearchText('')}>
                                    <ClearIcon fontSize="small"/>
                                 </IconButton>
                              </Zoom>
                           </InputAdornment>
                        )
                     }
                  }}
               />
            </Box>

            <Box sx={{height: 'calc(100% - 100px)', width: '100%'}}>
               <DataGrid
                  rows={displayPatients}
                  loading={status === loadingState.loading}
                  columns={columns}
                  // onPaginationModelChange={setPaginationModel}
                  // paginationModel={paginationModel}
                  // pagination={false}
                  // paginationMode="server"
                  // rowCount={pagination.total}
                  onRowDoubleClick={(params) => {
                     // navigate(`/dispensing/patients/${params.id}`)
                     console.log('onRowDoubleClick')
                  }}
                  onRowClick={(params) => {
                     // navigate(`/dispensing/patients/${params.id}`)
                     console.log('onRowClick')
                  }}
               />
            </Box>
         </Paper>

         <Modal open={modalAction.CREATE_PATIENT} persistent maxWidth="lg">
            <CreatePatient onSubmit={handleSubmit}/>
         </Modal>
      </Container>
   );
}