import React from 'react';
import SearchIcon from '@mui/icons-material/Search';
import { Box } from '@mui/system';
import {
  Grid,
  IconButton,
  Paper,
  Tab,
  TextField,
  Typography,
} from '@mui/material';
import constants from '../../redux//constants';
import preferences from '../../json/preferences.json';
import { handleTableSearchFunc } from '../../common/Methods';
import { IDrug } from '../../redux/drugsReducer';
import { TabContext, TabList, TabPanel } from '@mui/lab';
import { useDispense } from '../../context/DispenseProvider';
import General from './General';
import Physician from './Physician';
import Kin from './Kin';
import DrugList from './DrugList';
import ProfileSearch from './ProfileSearch';

interface Props {
  value: string;
  srchWidth: boolean;
  selected: Drug[];
  setSrchWidth: React.Dispatch<React.SetStateAction<boolean>>;
  setSelected: React.Dispatch<React.SetStateAction<Drug[]>>;
  handleTabChange: (event: React.SyntheticEvent, newValue: string) => void;
}

const ProfileTabs = ({
  value,
  handleTabChange,
  selected,
  setSelected,
  srchWidth,
  setSrchWidth,
}: Props) => {
  const { patient, setFieldValues } = useDispense();

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (
      event.target.name === 'city' ||
      event.target.name === 'state' ||
      event.target.name === 'house'
    ) {
      return setFieldValues.Patient({
        ...patient,
        address: {
          ...patient.address,
          [event.target.name]: event.target.value,
        },
      });
    }
    return setFieldValues.Patient({
      ...patient,
      [event.target.name]: event.target.value,
    });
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
            sx={{ mb: 1.1, p: 0 }}
            indicatorColor="primary"
            textColor="primary"
            onChange={handleTabChange}
          >
            <Tab
              value="0"
              disableRipple
              label={<Typography variant="body1">History</Typography>}
              id={`nav-tab-${0}`}
            />
            <Tab
              value="1"
              disableRipple
              label={<Typography variant="body1">General</Typography>}
              id={`nav-tab-${1}`}
            />
            <Tab
              value="2"
              disableRipple
              label={<Typography variant="body1">Next of Kin</Typography>}
              id={`nav-tab-${2}`}
            />
            <Tab
              value="3"
              disableRipple
              label={<Typography variant="body1">Physician</Typography>}
              id={`nav-tab-${3}`}
            />
            <Tab
              value="4"
              disableRipple
              label={<Typography variant="body1">Notes</Typography>}
              id={`nav-tab-${4}`}
            />
            <Tab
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
                top: { sm: 15, xl: 22 },
                right: { sm: 20, xl: 22 },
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
                onClick={() => setSrchWidth((prev) => !prev)}
              >
                <SearchIcon />
              </IconButton>
              <ProfileSearch
                srchWidth={srchWidth}
                onChange={handleTableSearchFunc('app_drug_list')}
              />
            </Box>
          )}
          <TabPanel sx={{ px: 0 }} value="0">
            <DrugList
              selected={selected}
              setSelected={setSelected}
              filters={{
                columns: ['batNum', 'orderDt', 'expDt', 'code'],
              }}
            />
          </TabPanel>
          <TabPanel value="1">
            <General
              handleChange={handleChange}
              measurement={preferences.measurement}
              formOptions={constants.formOptions}
            />
          </TabPanel>
          <TabPanel value="2">
            <Kin formOptions={constants.formOptions} />
          </TabPanel>
          <TabPanel value="3">
            <Physician formOptions={constants.formOptions} />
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
