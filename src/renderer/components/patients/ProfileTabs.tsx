import React from 'react';
import SearchIcon from '@mui/icons-material/Search';
import {Box} from '@mui/system';
import {
    Grid,
    IconButton,
    Paper,
    styled,
    Tab,
    TextField,
    Typography,
} from '@mui/material';
import {TabContext, TabList, TabPanel} from '@mui/lab';
import DataTable from "@renderer/components/drugstable/DataTable";
import {IDrug, ISale} from "@renderer/interface";
import General from "@renderer/components/patients/General";
import NextOfKin from "@renderer/components/patients/NextOfKin";
import Physician from "@renderer/components/patients/Physician";
import constants from "@renderer/redux/constants";
import {useAppSelector} from "@renderer/util/reduxHooks";
import {useAction} from "@renderer/util/hooks";
import ProfileSearch from "@renderer/components/patients/ProfileSearch";
import {handleTableSearchFunc} from "@renderer/common/Methods";
import preferences from '@renderer/json/preferences.json';
import {GridColDef} from "@mui/x-data-grid";
import {useParams} from 'react-router-dom';

interface Props {
    value: string;
    searchWidth: boolean;
    selected: IDrug[];
    setSearchWidth: React.Dispatch<React.SetStateAction<boolean>>;
    setSelected: React.Dispatch<React.SetStateAction<IDrug[]>>;
    handleTabChange: (event: React.SyntheticEvent, newValue: string) => void;
}

const StyledTab = styled(Tab)(() => ({
    textTransform: 'inherit'
}))

const columns: GridColDef<ISale>[] = [{
    field: 'code',
    headerName: 'Code',
    type: 'number'
}, {
    field: 'tradeName',
    headerName: 'Trade name',
    width: 150
}, {
    field: 'form',
    headerName: 'Form',
}, {
    field: 'strength',
    headerName: 'Strength',
    type: 'number'
}, {
    field: 'quantity',
    headerName: 'Quantity',
    type: 'number'
}, {
    field: 'daysSupply',
    headerName: 'Supply',
    type: 'number'
}, {
    field: 'dosage',
    headerName: 'Dosage'
}, {
    field: 'sellPrice',
    headerName: 'Price',
    type: 'number'
}]

const ProfileTabs = (
    {
        value,
        handleTabChange,
        searchWidth,
        setSearchWidth,
    }: Props) => {
    const patient = useAppSelector((state) => state.patient);
    const patientHistory = useAppSelector((state) => state.patientHistory);
    const {id} = useParams();
    const {setPatient} = useAction();

    const data = React.useMemo(
        () => {
            return patientHistory.filter(
                (sale) => patient.id === patient.name ? sale.patientID === id : sale.patientID === patient.id
            ).map((sale) => sale.drugs).flat()
        },
        [patientHistory, patient],
    );


    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        let editedPatient;
        if (
            event.currentTarget.name === 'city' ||
            event.currentTarget.name === 'state' ||
            event.currentTarget.name === 'house'
        ) {
            editedPatient = {
                ...patient,
                address: {
                    ...patient.address,
                    [event.currentTarget.name]: event.currentTarget.value,
                },
            }
        } else {
            editedPatient = {
                ...patient,
                [event.currentTarget.name]: event.currentTarget.value,
            }
        }

        return setPatient(editedPatient)
    };

    return (
        <Grid item xs={12} lg={9}>
            <Paper
                sx={{
                    borderRadius: 4,
                    position: 'relative',
                    padding: 2,
                    height: '100%',
                }}
            >
                <TabContext value={value}>
                    <TabList
                        variant="scrollable"
                        scrollButtons="auto"
                        sx={{mb: 1.1, p: 0}}
                        indicatorColor="primary"
                        textColor="primary"
                        onChange={handleTabChange}
                    >
                        <StyledTab
                            value="0"
                            disableRipple
                            label={<Typography variant="body1">History</Typography>}
                            id={`nav-tab-${0}`}
                        />
                        <StyledTab
                            value="1"
                            disableRipple
                            label={<Typography variant="body1">General</Typography>}
                            id={`nav-tab-${1}`}
                        />
                        <StyledTab
                            value="2"
                            disableRipple
                            label={<Typography variant="body1">Next of Kin</Typography>}
                            id={`nav-tab-${2}`}
                        />
                        <StyledTab
                            value="3"
                            disableRipple
                            label={<Typography variant="body1">Physician</Typography>}
                            id={`nav-tab-${3}`}
                        />
                        <StyledTab
                            value="4"
                            disableRipple
                            label={<Typography variant="body1">Notes</Typography>}
                            id={`nav-tab-${4}`}
                        />
                        <StyledTab
                            value="5"
                            disableRipple
                            label={<Typography variant="body1">Account</Typography>}
                            id={`nav-tab-${5}`}
                        />
                    </TabList>
                    {value === '0' && (
                        <Box
                            sx={{
                                position: 'absolute',
                                display: 'flex',
                                top: {sm: 15, xl: 22},
                                right: {sm: 20, xl: 22},
                                alignItems: 'center',
                                height: 40,
                            }}
                        >
                            <IconButton
                                disableRipple
                                size="large"
                                sx={{
                                    position: 'absolute',
                                    bgcolor: 'background.paper',
                                    right: '-3px',
                                    top: '-4px',
                                    boxShadow: 5,
                                }}
                                onClick={() => setSearchWidth((prev) => !prev)}
                            >
                                <SearchIcon/>
                            </IconButton>
                            <ProfileSearch
                                searchWidth={searchWidth}
                                onChange={handleTableSearchFunc('app_drug_list')}
                            />
                        </Box>
                    )}
                    <TabPanel sx={{px: 0, pb: 0}} value="0">
                        <DataTable data={data}
                                   columns={columns}
                                   pageSize={12}/>
                    </TabPanel>
                    <TabPanel value="1">
                        <General
                            handleChange={handleChange}
                            measurement={preferences.measurement}
                            formOptions={constants.formOptions}
                        />
                    </TabPanel>
                    <TabPanel value="2">
                        <NextOfKin formOptions={constants.formOptions}/>
                    </TabPanel>
                    <TabPanel value="3">
                        <Physician formOptions={constants.formOptions}/>
                    </TabPanel>
                    <TabPanel value="4">
                        <TextField
                            multiline
                            name="notes"
                            onChange={handleChange}
                            rows={15}
                            value={patient.notes}
                            fullWidth
                            variant="outlined"
                            placeholder="There are no notes for this patient... Type here to add notes!"
                        />
                    </TabPanel>
                </TabContext>
            </Paper>
        </Grid>
    );
};

export default ProfileTabs;
