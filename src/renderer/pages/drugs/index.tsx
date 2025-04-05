import {Paper} from "@mui/material";
import * as React from 'react';
import {DataGrid, GridColDef} from '@mui/x-data-grid';
import {useAppSelector, useDispatchAction} from "@lib/redux-hooks";
import Modal from "@src/renderer/components/ui/modal";
import {IDrug} from "@src/types";
import MedicationIcon from '@mui/icons-material/Medication';
import DrugDetailView from "@components/drugs/drugDetailView";
import Container from "@components/ui/container";
import EditDrug from "@renderer/pages/drugs/editDrug";
import PageHeader from "@components/ui/pageHeader";
import AddIcon from "@mui/icons-material/Add";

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
   const [activeDrug, setActiveDrug] = React.useState<IDrug>()
   const {openModal} = useDispatchAction();
   const {drugs} = useAppSelector((state) => state.drugs)

   const onRowClick = (params: { row: IDrug }) => {
      setActiveDrug(params.row)
      openModal('VIEW_DRUG')
   }

   return (
      <Container>
         <PageHeader icon={<MedicationIcon/>} header="Drugs" action={{
            label: 'Add New Drug',
            startIcon: <AddIcon/>,
            cb: () => openModal('CREATE_DRUG')
         }}/>

         <Paper sx={{height: '100%', width: '100%'}}>
            <DataGrid<IDrug>
               rows={drugs}
               sx={{
                  border: 0,
               }}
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
         </Paper>
         <Modal open={"VIEW_DRUG"} maxWidth="lg" title={activeDrug?.tradeName}>
            <DrugDetailView drugId={activeDrug?.id as number}/>
         </Modal>
         <Modal open={"CREATE_DRUG"} maxWidth="lg" persistent title={activeDrug?.tradeName}>
            <EditDrug isModal/>
         </Modal>
      </Container>
   );
}