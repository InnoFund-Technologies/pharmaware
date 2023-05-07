import * as React from 'react';
import { Grid } from '@mui/material';
import PatientSearch from '../components/patients/PatientSearch';
import Section from '../containers/Section';
import Header from '../components/header/Header';
import ProfileContent from '../components/patients/ProfileContent';
import ProfileTabs from '../components/patients/ProfileTabs';
import { Patient } from '../redux/patientsReducer';
import { IDrug } from '../redux/drugsReducer';
import { useDispense } from '../context/DispenseProvider';

const PatientProfile = () => {
  const [value, setValue] = React.useState<string>('0');
  const [selected, setSelected] = React.useState<Drug[]>([]);
  const [srchWidth, setSrchWidth] = React.useState<boolean>(false);
  const { patient, setFieldValues } = useDispense();

  const handleTabChange = (_event: React.SyntheticEvent, newValue: string) => {
    setValue(newValue);
  };

  const handleSelected = (p: Patient): void => {
    setFieldValues.Patient({ ...patient, ...p });
  };

  return (
    <Section>
      <Header header="Patient Profile">
        <PatientSearch
          noAddNew
          datalistProps={{ fullWidth: true }}
          handleSelected={handleSelected}
        />
      </Header>

      <Grid container spacing={2}>
        <ProfileContent patient={patient} />
        <ProfileTabs
          handleTabChange={handleTabChange}
          setSelected={setSelected}
          setSrchWidth={setSrchWidth}
          srchWidth={srchWidth}
          value={value}
          selected={selected}
        />
      </Grid>
    </Section>
  );
};

export default PatientProfile;
