import {Button, Container, Toolbar} from "@mui/material";
import Header from "@components/layout/header";
import {PersonAdd} from "@mui/icons-material";
import * as React from 'react';
import {DataGrid, GridColDef,} from '@mui/x-data-grid';
import {IPatient} from "@src/types";
import {useAppDispatch, useAppSelector} from "@lib/redux-hooks";
import Modal from "@components/modal";
import {openModal} from "@redux/appActions/modalSlice";
import {fetchPatients} from "@redux/slices/patientsSlice";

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
    const dispatch = useAppDispatch()
    const {patients, status, error} = useAppSelector((state) => state.patients)

    React.useEffect(() => {
        console.log({patients, status, error});
        if (status !== "succeeded") dispatch(fetchPatients());
    }, [dispatch]);

    return (
        <Container>
            <Header
                // searchFunc={handleTableSearchFunc('patient_list_table')}
                header="Patients"
            />

            <Toolbar>
                <Button
                    variant="contained"
                    endIcon={<PersonAdd/>}
                    onClick={() => openModal('create-patient')}
                >
                    Add New Patient
                </Button>
            </Toolbar>

            <div style={{height: '100%', width: '100%'}}>
                <DataGrid
                    rows={patients}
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
                    // onRowDoubleClick={onDbClick}
                    pageSizeOptions={[5, 10]}
                    checkboxSelection
                />
            </div>
            <Modal open={"create-patient"}>
                <div>
                    this is the modal
                </div>
            </Modal>
        </Container>
    );
}