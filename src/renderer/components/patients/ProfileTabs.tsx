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
import constants from '../../redux//constants';
import preferences from '../../json/preferences.json';
import {handleTableSearchFunc} from '../../common/Methods';
import {TabContext, TabList, TabPanel} from '@mui/lab';
import General from './General';
import Physician from './Physician';
import NextOfKin from './NextOfKin';
import DrugList from './DrugList';
import ProfileSearch from './ProfileSearch';
import {IDrug} from "../../interface";
import {useAppSelector} from "../../util/reduxHooks";
import {useAction} from "../../util/hooks";
import EnhancedTable from "@renderer/components/drugstable/DrugsTable";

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

const ProfileTabs = (
    {
        value,
        handleTabChange,
        selected,
        setSelected,
        searchWidth,
        setSearchWidth,
    }: Props) => {
    const patient = useAppSelector((state) => state.patient);
    const {setPatient} = useAction();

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
                    <TabPanel sx={{px: 0}} value="0">
                        <EnhancedTable/>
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
