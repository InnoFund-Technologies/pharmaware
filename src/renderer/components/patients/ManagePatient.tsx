import React from 'react';
import {
  Box,
  Button,
  ButtonGroup,
  Grid,
  InputAdornment,
  Paper,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import { Delete, Save } from '@mui/icons-material';
import { DateInput } from '../../common/CustomInput';
import constants from '../../redux/constants';
import { Patient } from '../../redux/patientsReducer';
import { useDisplay } from '../../context/DisplayProvider';
import { useParams } from 'react-router-dom';
import Section from '../../containers/Section';
import Datalist from './Datalist';

const ManagePatient = () => {
  const { action } = useParams<{ action: string }>();
  const [editMode, setEditMode] = React.useState(true);
  const inputElRefs = React.useRef([]);
  inputElRefs.current = [];
  const [patient, setPatient] = React.useState<Patient | any>({});
  const { handleModal } = useDisplay();

  const handleChange = (event: React.SyntheticEvent<Element, Event>) => {
    if (
      event.target.name === 'city' ||
      event.target.name === 'state' ||
      event.target.name === 'house'
    ) {
      return setPatient(
        (prev: { address: { house: string; city: string } }) => ({
          ...prev,
          address: { ...prev.address, [event.target.name]: event.target.value },
        })
      );
    }
    return setPatient((prev: any) => ({
      ...prev,
      [event.target.name]: event.target.value,
    }));
  };

  return (
    <Section>
      <Grid item xs={12}>
        <Paper sx={{ p: 3 }}>
          <Stack direction="row" justifyContent="space-between">
            <Typography variant="h6">Patient Infomation</Typography>
            <ButtonGroup sx={{ pl: 1, pb: 2 }} variant="text">
              {action === 'add' ? (
                <Button
                  disabled={!editMode}
                  variant="contained"
                  onClick={() => setEditMode(false)}
                  startIcon={<Save />}
                >
                  Save Patient
                </Button>
              ) : (
                <>
                  <Button onClick={() => setEditMode(true)}>
                    {editMode ? 'Update Patient' : 'Edit Details'}
                  </Button>

                  <Button>Disable Patient</Button>
                  <Button
                    onClick={() => handleModal({ show: 'dialog' })}
                    startIcon={<Delete />}
                  >
                    Delete Patient
                  </Button>
                </>
              )}
            </ButtonGroup>
          </Stack>
          <Grid container spacing={3}>
            <Grid container item xs={6} spacing={3}>
              <Grid item xs={12}>
                <Typography variant="body1" color="text.secondary">
                  Basic information
                </Typography>
              </Grid>
              <Grid item xs={4}>
                <TextField
                  name="id"
                  size="small"
                  value={patient.id}
                  label="Patient ID"
                  variant="outlined"
                  onChange={handleChange}
                  fullWidth
                  disabled
                />
              </Grid>
              <Grid item xs={8}>
                <TextField
                  name="name"
                  size="small"
                  value={patient.name}
                  label="Full name"
                  autoFocus
                  variant="outlined"
                  onChange={handleChange}
                  disabled={!editMode}
                  fullWidth
                />
              </Grid>
              <Grid item xs={4}>
                <Datalist
                  name="prefix"
                  size="small"
                  value={patient.prefix}
                  label="Prefix"
                  variant="outlined"
                  onChange={handleChange}
                  disabled={!editMode}
                  autoSelect
                  options={constants.formOptions.prefixes}
                />
              </Grid>
              <Grid item xs={4}>
                <TextField
                  name="sufix"
                  size="small"
                  value={patient.sufix}
                  label="Sufix"
                  variant="outlined"
                  onChange={handleChange}
                  disabled={!editMode}
                  fullWidth
                />
              </Grid>
              <Grid item xs={4}>
                <Datalist
                  name="gender"
                  size="small"
                  value={patient.gender}
                  label="Gender"
                  variant="outlined"
                  onChange={handleChange}
                  disabled={!editMode}
                  autoSelect
                  options={constants.formOptions.gender}
                />
              </Grid>
              <Grid item xs={6} lg={4}>
                <DateInput
                  name="dob"
                  size="small"
                  value={patient.dob}
                  label="Date of birth"
                  variant="dialog"
                  disabled={!editMode}
                  inputVariant="outlined"
                  disableFuture
                  inputProps={{
                    fullWidth: true,
                    size: 'small',
                  }}
                />
              </Grid>
              <Grid item xs={6} lg={4}>
                <TextField
                  name="height"
                  size="small"
                  label="Height"
                  value={patient.height}
                  variant="outlined"
                  fullWidth
                  disabled={!editMode}
                  onChange={handleChange}
                  InputProps={{
                    endAdornment: (
                      <InputAdornment position="end">CM</InputAdornment>
                    ),
                  }}
                  // eslint-disable-next-line react/jsx-no-duplicate-props
                  inputProps={{
                    maxLength: 3,
                  }}
                />
              </Grid>
              <Grid item xs={6} lg={4}>
                <TextField
                  name="weight"
                  size="small"
                  label="Weight"
                  value={patient.weight}
                  variant="outlined"
                  fullWidth
                  disabled={!editMode}
                  onChange={handleChange}
                  InputProps={{
                    endAdornment: (
                      <InputAdornment position="end">KG</InputAdornment>
                    ),
                  }}
                  // eslint-disable-next-line react/jsx-no-duplicate-props
                  inputProps={{
                    maxLength: 3,
                  }}
                />
              </Grid>
              <Grid item xs={6} lg={4}>
                <Datalist
                  name="priLang"
                  size="small"
                  value={patient.priLang}
                  label="Primary language"
                  variant="outlined"
                  onChange={handleChange}
                  disabled={!editMode}
                  autoSelect
                  options={['Shona', 'English', 'Ndebele']}
                />
              </Grid>
              <Grid item xs={6} lg={4}>
                <Datalist
                  name="maritalStatus"
                  size="small"
                  value={patient.maritalStatus}
                  label="Marital Status"
                  variant="outlined"
                  onChange={handleChange}
                  disabled={!editMode}
                  autoSelect
                  options={[
                    'Single',
                    'Married',
                    'Widowed',
                    'Seperated',
                    'Divorced',
                  ]}
                />
              </Grid>
              <Grid item xs={6} lg={4}>
                <Datalist
                  name="patientReligion"
                  size="small"
                  value={patient.religion}
                  label="Religion"
                  variant="outlined"
                  onChange={handleChange}
                  disabled={!editMode}
                  autoSelect
                  options={['Christianity', 'Muslim', 'ATR']}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  name="house"
                  size="small"
                  value={patient.address?.house}
                  label="Address"
                  variant="outlined"
                  onChange={handleChange}
                  fullWidth
                  disabled={!editMode}
                />
              </Grid>
              <Grid item xs={6}>
                <TextField
                  name="city"
                  size="small"
                  value={patient.address?.city}
                  label="City"
                  variant="outlined"
                  onChange={handleChange}
                  fullWidth
                  disabled={!editMode}
                />
              </Grid>
              <Grid item xs={6}>
                <TextField
                  name="state"
                  size="small"
                  value={patient.address?.state}
                  label="state"
                  variant="outlined"
                  onChange={handleChange}
                  fullWidth
                  disabled={!editMode}
                />
              </Grid>
            </Grid>
            <Grid container item xs={6} spacing={3}>
              <Grid item xs={12}>
                <Typography variant="body1" color="text.secondary">
                  Employment Information
                </Typography>
              </Grid>
              <Grid item xs={6} lg={4}>
                <Datalist
                  name="employStatus"
                  size="small"
                  value={patient.employStatus}
                  label="Employment Status"
                  variant="outlined"
                  onChange={handleChange}
                  disabled={!editMode}
                  autoSelect
                  options={[
                    'Full time',
                    'Part time',
                    'Retired',
                    'Unemployed',
                    'Student',
                  ]}
                />
              </Grid>
              <Grid item xs={6}>
                <TextField
                  name="medAidNum"
                  size="small"
                  value={patient.medAidNum}
                  label="Medical aid number"
                  variant="outlined"
                  onChange={handleChange}
                  disabled={!editMode}
                  fullWidth
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  name="house"
                  size="small"
                  value={patient.address?.house}
                  label="Address"
                  variant="outlined"
                  onChange={handleChange}
                  fullWidth
                  disabled={
                    !editMode ||
                    !(
                      patient.employStatus === 'Full time' ||
                      patient.employStatus === 'Part time'
                    )
                  }
                />
              </Grid>
              <Grid item xs={6}>
                <TextField
                  name="city"
                  size="small"
                  value={patient.address?.city}
                  label="City"
                  variant="outlined"
                  onChange={handleChange}
                  fullWidth
                  disabled={
                    !editMode ||
                    !(
                      patient.employStatus === 'Full time' ||
                      patient.employStatus === 'Part time'
                    )
                  }
                />
              </Grid>
              <Grid item xs={6}>
                <TextField
                  name="state"
                  size="small"
                  value={patient.address?.state}
                  label="state"
                  variant="outlined"
                  onChange={handleChange}
                  fullWidth
                  disabled={
                    !editMode ||
                    !(
                      patient.employStatus === 'Full time' ||
                      patient.employStatus === 'Part time'
                    )
                  }
                />
              </Grid>
              <Grid item xs={12}>
                <Typography variant="body1" color="text.secondary">
                  Emergency Contact
                </Typography>
              </Grid>
            </Grid>
          </Grid>
        </Paper>
      </Grid>
      <Grid item xs={6}>
        <Paper sx={{ p: 3 }}>
          <Box paddingBottom={2}>
            <Typography variant="h6">Additional Info</Typography>
          </Box>
          <Grid container spacing={3}>
            <Grid item xs={6}>
              <TextField
                name="physician"
                size="small"
                value={patient.physician}
                label="Physician"
                variant="outlined"
                onChange={handleChange}
                fullWidth
                disabled={!editMode}
              />
            </Grid>
            <Grid item xs={6}>
              <TextField
                name="healthTel"
                size="small"
                value={patient.healthTel}
                label="Healthcare Tel"
                variant="outlined"
                onChange={handleChange}
                fullWidth
                disabled={!editMode}
                type="number"
              />
            </Grid>
            <Grid item xs={6}>
              <TextField
                name="kin"
                size="small"
                value={patient.kin}
                label="Next of kin"
                variant="outlined"
                onChange={handleChange}
                fullWidth
                disabled={!editMode}
              />
            </Grid>
            <Grid item xs={6}>
              <TextField
                name="kinTel"
                size="small"
                value={patient.kinTel}
                label="Kin Tel"
                variant="outlined"
                onChange={handleChange}
                fullWidth
                disabled={!editMode}
                type="number"
              />
            </Grid>
            <Grid item xs={6}>
              <TextField
                name="email"
                size="small"
                value={patient.email}
                label="email"
                variant="outlined"
                onChange={handleChange}
                fullWidth
                disabled={!editMode}
                type="email"
              />
            </Grid>
            <Grid item xs={6}>
              <TextField
                name="accBal"
                size="small"
                value={patient.accBal}
                label="Account Balance"
                variant="outlined"
                onChange={handleChange}
                fullWidth
                disabled={!editMode}
                type="number"
              />
            </Grid>
            <Grid item xs={6}>
              <Datalist
                name="accStatus"
                size="small"
                value={patient.accStatus}
                label="Account Status"
                variant="outlined"
                onChange={handleChange}
                disabled={!editMode}
                autoSelect
                options={['Active', 'On hold', 'Discontinued', 'Blacklist']}
              />
            </Grid>

            <Grid item xs={12}>
              <TextField
                name="notes"
                value={patient.notes}
                label="notes"
                onChange={handleChange}
                disabled={!editMode}
                minRows={8}
                multiline
                fullWidth
                placeholder='Enter Any Addional Patient Notes e.g. "He/she change from Atenolol 50mg to Atenelol 100mg", Allergies, General problems'
              />
            </Grid>
          </Grid>
        </Paper>
      </Grid>
    </Section>
  );
};

export default ManagePatient;
