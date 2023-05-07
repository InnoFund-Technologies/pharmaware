import { Button, Toolbar } from '@mui/material';
import PersonAddIcon from '@mui/icons-material/PersonAdd';
import PatientsList from '../components/patients/PatientsList';
import Header from '../components/header/Header';
import { handleTableSearchFunc } from '../common/Methods';
import Section from '../containers/Section';

const Patients = () => (
  <Section>
    <Header
      searchFunc={handleTableSearchFunc('patient_list_table')}
      header="Patients (Manage Patients)"
    />

    <Toolbar>
      <Button
        variant="contained"
        endIcon={<PersonAddIcon />}
        href="/dispensing/patients/manage/add"
      >
        Add New Patient
      </Button>
    </Toolbar>
    <PatientsList />
  </Section>
);

export default Patients;
