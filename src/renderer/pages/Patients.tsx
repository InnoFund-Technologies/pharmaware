import {Button, Container, Toolbar} from '@mui/material';
import PersonAddIcon from '@mui/icons-material/PersonAdd';
import Header from '../components/header/Header';
import {handleTableSearchFunc} from '../common/Methods';
import DataTable from "@renderer/components/drugstable/DataTable";
import {GridColDef, GridRowParams} from "@mui/x-data-grid";
import {IPatient} from "@renderer/interface";
import {useAppSelector} from "@renderer/util/reduxHooks";
import {useAction} from "@renderer/util/hooks";
import {useNavigate} from "react-router-dom";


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


const Patients = () => {
    const patients = useAppSelector((state) => state.patients);
    const {setPatient} = useAction();
    const navigate = useNavigate();

    const handleDbClick = (patient: GridRowParams) => {
        const patientValue = patient.row as IPatient;

        setPatient(patientValue);
        return navigate(`/dispensing/patients/${patient.row.id}`);
    }


    return (
        <Container>
            <Header
                searchFunc={handleTableSearchFunc('patient_list_table')}
                header="Patients (Manage Patients)"
            />

            <Toolbar>
                <Button
                    variant="contained"
                    endIcon={<PersonAddIcon/>}
                    href="/dispensing/patients/manage/add"
                >
                    Add New Patient
                </Button>
            </Toolbar>
            <DataTable columns={columns} data={patients} onDbClick={handleDbClick}/>
        </Container>
    );
}
export default Patients;
