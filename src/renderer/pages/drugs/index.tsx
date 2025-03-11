import {Button, Toolbar} from "@mui/material";
import Header from "@components/layout/header";
import * as React from 'react';
import {DataGrid, GridColDef} from '@mui/x-data-grid';
import {useAppDispatch, useAppSelector, useDispatchAction} from "@lib/redux-hooks";
import Modal from "@src/renderer/components/ui/modal";
import {fetchDrugs} from "@redux/slices/drugs/drugsSlice";
import {IDrug} from "@src/types";
import MedicationIcon from '@mui/icons-material/Medication';
import DrugDetailView from "@components/drugs/drugDetailView";
import Container from "@components/ui/container";
import EditDrug from "@renderer/pages/drugs/editDrug";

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
      type: 'string',
      valueGetter: (value: { value: number; unit: { name: string } }[]) => `${value[0].value}${value[0].unit.name}`,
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
   const dispatch = useAppDispatch();
   const [activeDrug, setActiveDrug] = React.useState<IDrug>()
   const {openModal} = useDispatchAction();
   const {drugs, status, error} = useAppSelector((state) => state.drugs)

   React.useEffect(() => {
      if (status !== "succeeded") dispatch(fetchDrugs());
   }, [dispatch]);

   const onRowClick = (params: { row: IDrug }) => {
      setActiveDrug(params.row)
      openModal('VIEW_DRUG')
   }

   return (
      <Container>
         <Header
            header="Drugs"
         />

         <Toolbar>
            <Button
               variant="contained"
               endIcon={<MedicationIcon/>}
               onClick={() => openModal('CREATE_DRUG')}
            >
               Add New Drug
            </Button>
         </Toolbar>

         <div style={{height: '100%', width: '100%'}}>
            <DataGrid<IDrug>
               rows={drugs}
               columns={columns}
               initialState={{
                  pagination: {
                     paginationModel: {page: 0, pageSize: 25},
                  },
               }}
               onRowClick={onRowClick}
               pageSizeOptions={[25, 50, 100]}
               checkboxSelection
            />
         </div>
         <Modal open={"VIEW_DRUG"} maxWidth="md" title={activeDrug?.tradeName}>
            <DrugDetailView drug={activeDrug as IDrug}/>
         </Modal>
         <Modal open={"CREATE_DRUG"} maxWidth="lg" persistent title={activeDrug?.tradeName}>
            <EditDrug/>
         </Modal>
      </Container>
   );
}