import * as React from 'react';
import {Container, Grid} from '@mui/material';
import Header from '../components/header/Header';
import ProfileContent from '../components/patients/ProfileContent';
import ProfileTabs from '../components/patients/ProfileTabs';
import {IDrug, IPatient} from "../interface";
import {useAppSelector} from "../util/reduxHooks";
import {useAction} from "../util/hooks";
import PatientSearch from "../components/patients/PatientSearch";

const PatientProfile = () => {
    const [value, setValue] = React.useState<string>('0');
    const [selected, setSelected] = React.useState<IDrug[]>([]);
    const [searchWidth, setSearchWidth] = React.useState<boolean>(false);
    const patient = useAppSelector((state) => state.patient);
    const {setPatient} = useAction();

    const handleTabChange = (_event: React.SyntheticEvent, newValue: string) => {
        setValue(newValue);
    };

    const handleSelected = (selectedPatient: IPatient) => setPatient(selectedPatient);

    return (
        <Container>
            <Header header="Patient Profile">
                <PatientSearch
                    noAddNew
                    handleSelected={handleSelected}
                />
            </Header>

            <Grid container spacing={2}>
                <ProfileContent patient={patient}/>
                <ProfileTabs
                    handleTabChange={handleTabChange}
                    setSelected={setSelected}
                    setSearchWidth={setSearchWidth}
                    searchWidth={searchWidth}
                    value={value}
                    selected={selected}
                />
            </Grid>
        </Container>
    );
};

export default PatientProfile;
