import {Box, Container, IconButton, InputAdornment, Paper, TextField, Zoom} from "@mui/material";
import * as React from 'react';
import {useCallback, useEffect, useMemo} from 'react';
import {DataGrid, GridColDef} from '@mui/x-data-grid';
import {IPatient} from "@src/types";
import {useAppDispatch, useAppSelector, useDispatchAction} from "@lib/redux-hooks";
import Modal from "@src/renderer/components/ui/modal";
import {useNavigate} from "react-router-dom";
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

const columns: GridColDef<IPatient>[] = [
   {
      field: 'id',
      headerName: 'ID',
      width: 70,
   }, {
      field: 'name',
      headerName: 'Name',
      width: 200
   }, {
      field: 'dateOfBirth',
      headerName: 'D.O.B',
      valueGetter: (value) => dayjs(value).format('D MMM YYYY'),
   }, {
      field: 'gender',
      headerName: 'Gender',
      width: 100
   }, {
      field: 'mobile',
      headerName: 'Contact',
      type: 'number',
      width: 150
   }, {
      field: 'medicalAidNumber',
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
      width: 150
   }, {
      field: 'nextOfKinTelephone',
      headerName: 'Kin contact',
   },
];

export default function Patients() {
   const navigate = useNavigate();
   const dispatch = useAppDispatch();
   const {openModal} = useDispatchAction();
   const [paginationModel, setPaginationModel] = React.useState<{ pageSize: number, page: number }>({
      page: 0,
      pageSize: 2
   });
   const {patients, patientsStatus} = useAppSelector((state) => state.patients);
   const [filteredPatients, setFilteredPatients] = React.useState<FuseResult<IPatient>[]>([]);
   const [searchText, setSearchText] = React.useState('');

   const options = {
      keys: ["name", "medicalAidNumber", "nextOfKinTelephone", 'mobile'],
      threshold: 0.4,
   }

   useEffect(() => {
      if (patients.length === 0) {
         dispatch(fetchPatients({limit: paginationModel.pageSize}));
      }
   }, [open, patients]);

   const patientsIndexes = useMemo(() => Fuse.createIndex(options.keys, patients), [])

   const patientFuse = useMemo(() => new Fuse(patients, options, patientsIndexes), [patients])

   const displayPatients = useMemo(() => searchText ? filteredPatients.map(result => result.item) : patients, [filteredPatients, patients, searchText])

   const handleSearchChange = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
      const searchValue = event.target.value;
      setSearchText(searchValue);
      if (searchValue) {
         const drugResults = patientFuse.search(searchValue);
         setFilteredPatients(drugResults);
      }
   }, []);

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
         <Paper sx={{width: '100%', overflow: 'hidden'}}>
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

            <Box sx={{height: 'calc(100% - 80px)', width: '100%'}}>
               <DataGrid
                  rows={displayPatients}
                  sx={{
                     border: 0,
                  }}
                  loading={patientsStatus === loadingState.loading}
                  columns={columns}
                  onPaginationModelChange={setPaginationModel}
                  initialState={{
                     pagination: {
                        paginationModel,
                     },
                  }}
                  onRowDoubleClick={(params) => {
                     navigate(`/dispensing/patients/${params.id}`)
                  }}
                  pageSizeOptions={[2, 50, 100]}
               />
            </Box>
         </Paper>

         <Modal open={modalAction.CREATE_PATIENT} persistent maxWidth="lg">
            <CreatePatient onSubmit={handleSubmit}/>
         </Modal>
      </Container>
   );
}