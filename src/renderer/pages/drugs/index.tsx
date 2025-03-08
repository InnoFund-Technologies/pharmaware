import {Button, Container, Toolbar} from "@mui/material";
import Header from "@components/layout/header";
import {PersonAdd} from "@mui/icons-material";
import * as React from 'react';
import {DataGrid, GridColDef} from '@mui/x-data-grid';
import {useAppDispatch, useAppSelector} from "@lib/redux-hooks";
import Modal from "@components/modal";
import {openModal} from "@redux/appActions/modalSlice";
import {fetchDrugs} from "@redux/slices/drugsSlice"; // Assuming you have a slice for drugs

const columns: GridColDef[] = [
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
    },
    {
        field: 'expiryDate',
        headerName: 'Expiry Date',
        width: 150,
        type: 'date',
    },
    {
        field: 'quantity',
        headerName: 'Quantity',
        width: 100,
        type: 'number',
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
    },
    {
        field: 'createdAt',
        headerName: 'Created At',
        width: 150,
        type: 'dateTime',
    },
];

export default function Drugs() {
    const dispatch = useAppDispatch()
    const {drugs, status, error} = useAppSelector((state) => state.drugs)

    React.useEffect(() => {
        console.log({drugs, status, error});
        if (status !== "succeeded") dispatch(fetchDrugs());
    }, [dispatch]);

    return (
        <Container>
            <Header
                header="Drugs"
            />

            <Toolbar>
                <Button
                    variant="contained"
                    endIcon={<PersonAdd/>}
                    onClick={() => openModal('create-drug')}
                >
                    Add New Drug
                </Button>
            </Toolbar>

            <div style={{height: '100%', width: '100%'}}>
                <DataGrid
                    rows={drugs}
                    columns={columns}
                    initialState={{
                        pagination: {
                            paginationModel: {page: 0, pageSize: 10},
                        },
                    }}
                    isRowSelectable={(d) => {
                        console.log(d.row)
                        return true
                    }}
                    pageSizeOptions={[5, 10]}
                    checkboxSelection
                />
            </div>
            <Modal open={"create-drug"}>
                <div>
                    this is the modal
                </div>
            </Modal>
        </Container>
    );
}