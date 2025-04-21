import {Box, IconButton, InputAdornment, Paper, TextField, Zoom} from "@mui/material";
import * as React from 'react';
import {useCallback, useMemo} from 'react';
import {DataGrid, GridColDef} from '@mui/x-data-grid';
import {useAppDispatch, useAppSelector, useDispatchAction} from "@lib/redux-hooks";
import Modal from "@src/renderer/components/ui/modal";
import {IDrug} from "@src/types";
import MedicationIcon from '@mui/icons-material/Medication';
import SearchIcon from '@mui/icons-material/Search';
import DrugDetailView from "@components/drugs/drugDetailView";
import Container from "@components/ui/container";
import UpdateDrug from "@renderer/pages/drugs/updateDrug";
import PageHeader from "@components/ui/pageHeader";
import AddIcon from "@mui/icons-material/Add";
import {clearDrug} from "@redux/slices/drugs/drugSlice";
import {loadingState} from "@redux/types";
import Fuse, {FuseResult} from "fuse.js";
import {ClearIcon} from "@mui/x-date-pickers";
import {modalAction} from "@redux/appActions/modalSlice";

const columns: GridColDef<IDrug>[] = [
   {
      field: 'id',
      headerName: 'ID',
      width: 70,
   },
   {
      field: 'registrationNo',
      headerName: 'Registration No',
      width: 150,
   },
   {
      field: 'qrCode',
      headerName: 'QR Code',
      width: 150,
   },
   {
      field: 'tradeName',
      headerName: 'Trade Name',
      width: 200,
   },
   {
      field: 'genericName',
      headerName: 'Generic Name',
      width: 200,
   },
   {
      field: 'dateRegistered',
      headerName: 'Date Registered',
      width: 150,
      type: 'date',
      valueGetter: (value) => new Date(value),
   },
   {
      field: 'expiryDate',
      headerName: 'Expiry Date',
      width: 150,
      type: 'date',
      valueGetter: (value) => new Date(value),
   },
   {
      field: 'quantity',
      headerName: 'Quantity',
      width: 100,
      type: 'number',
   },
   {
      field: 'strength',
      headerName: 'Strength',
      width: 100,
      align: 'right',
      type: 'number',
      valueGetter: (values: {
         value: number;
         unit: { name: string }
      }[]) => values ? values?.map(str => `${str?.value}${str?.unit.name}`) : 'N/A',
   },
   {
      field: 'negativeDispense',
      headerName: 'Negative Dispense',
      width: 150,
      type: 'boolean',
   },
   {
      field: 'hasPrePacks',
      headerName: 'Has Pre-Packs',
      width: 150,
      type: 'boolean',
   },
   {
      field: 'applicantName',
      headerName: 'Applicant Name',
      width: 200,
   },
   {
      field: 'principalName',
      headerName: 'Principal Name',
      width: 200,
   },
   {
      field: 'updatedAt',
      headerName: 'Last Updated',
      width: 150,
      type: 'dateTime',
      valueGetter: (value) => new Date(value),
   },
   {
      field: 'createdAt',
      headerName: 'Created At',
      width: 150,
      type: 'dateTime',
      valueGetter: (value) => new Date(value),
   },
];

export default function Drugs() {
   const [activeDrug, setActiveDrug] = React.useState<IDrug | null>(null);
   const [isEdit, setIsEdit] = React.useState(false);
   const [filteredDrugs, setFilteredDrugs] = React.useState<FuseResult<IDrug>[]>([]);
   const [searchText, setSearchText] = React.useState('');
   const dispatch = useAppDispatch();
   const {openModal} = useDispatchAction();
   const {drugs, status} = useAppSelector((state) => state.drugs);

   const options = {
      keys: ["tradeName", "genericName", "registrationNo", 'qrCode', 'applicantName', 'principalName'],
      threshold: 0.4,
   }

   const drugsIndexes = useMemo(() => Fuse.createIndex(options.keys, drugs), [])

   const drugFuse = useMemo(() => new Fuse(drugs, options, drugsIndexes), [drugs])

   const displayDrugs = useMemo(() => searchText ? filteredDrugs.map(result => result.item) : drugs, [filteredDrugs, drugs, searchText])

   const handleSearchChange = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
      const searchValue = event.target.value;
      setSearchText(searchValue);
      if (searchValue) {
         const drugResults = drugFuse.search(searchValue);
         setFilteredDrugs(drugResults);
      }
   }, []);


   const onRowClick = useCallback((params: { row: IDrug }) => {
      setActiveDrug(params.row);
      openModal(modalAction.VIEW_DRUG);
   }, []);

   return (
      <Container>
         <PageHeader icon={<MedicationIcon/>} header="Drugs" action={{
            label: 'Add New Drug',
            startIcon: <AddIcon/>,
            cb: () => openModal(modalAction.CREATE_DRUG)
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
                  placeholder="Search drugs by name, registration number, QR code..."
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
                  rows={displayDrugs}
                  sx={{
                     border: 0,
                  }}
                  loading={status === loadingState.loading}
                  disableMultipleRowSelection
                  columns={columns}
                  initialState={{
                     pagination: {
                        paginationModel: {page: 0, pageSize: 25},
                     },
                  }}
                  onRowClick={onRowClick}
                  pageSizeOptions={[25, 50, 100]}
                  // checkboxSelection
               />
            </Box>
         </Paper>

         <Modal
            open={modalAction.VIEW_DRUG}
            maxWidth="lg"
            onClose={() => {
               dispatch(clearDrug())
               setTimeout(() => setIsEdit(false), 100)
            }}
            title={activeDrug?.tradeName}>
            {
               isEdit ?
                  <UpdateDrug isModal drug={activeDrug}/> :
                  <DrugDetailView setIsEdit={setIsEdit} drug={activeDrug}/>
            }
         </Modal>
         <Modal open={modalAction.CREATE_DRUG} maxWidth="lg" persistent title={activeDrug?.tradeName}>
            <UpdateDrug isModal drug={null}/>
         </Modal>
      </Container>
   );
}