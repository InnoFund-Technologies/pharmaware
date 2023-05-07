import React from 'react';
import {
  Box,
  Button,
  ButtonGroup,
  Grid,
  IconButton,
  TextField,
  Typography,
} from '@mui/material';
import { Close, Delete, Update } from '@mui/icons-material';
import Save from '@mui/icons-material/Save';
import preferences from '../../json/preferences.json';
import constants from '../../redux/constants';
import {
  DataList,
  DateInput,
  MetricInput,
  RadioButtons,
} from '../../common/CustomInput';
import StyledTextArea from '../../common/StyledTextArea';
import { Patient } from '../../redux/patientsReducer';
import { useAction } from '../../util/hooks';

interface PatientDataProps {
  data: {
    patient: Patient;
    page: string;
  };
}

const PatientData = (props: PatientDataProps) => {
  const { data } = props;
  const { patient, page } = data;
  const [editMode, setEditMode] = React.useState(page === 'addPatient');
  const { closeModal } = useAction();
  const [newPatient, setNewPatient] = React.useState<Patient | null>(null);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    //! checkout
    return newPatient;
  };

  const SetEditMode = (bool: boolean) => setEditMode(bool);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setNewPatient((prev) =>
      prev !== null
        ? {
            ...prev,
            [event.target.name]: event.target.value,
          }
        : null
    );
  };

  return (
    <>
      <Box
        display="flex"
        px={2}
        py={1}
        justifyContent="space-between"
        alignItems="center"
        sx={{
          width: { xs: 890, lg: 1000 },
          backgroundColor: (theme) => theme.palette.background.paper,
          position: 'sticky',
          boxShadow: (theme) => theme.shadows[2],
          top: 0,
          zIndex: (theme) => theme.zIndex.appBar,
          marginBottom: (theme) => theme.spacing(2),
        }}
      >
        <Typography variant="h5">Patient Management</Typography>
        <Box>
          <ButtonGroup variant="text">
            <Button disabled={!!editMode} onClick={() => SetEditMode(true)}>
              Edit Details
            </Button>
            {page === 'addPatient' ? undefined : (
              <Button
                disabled={!editMode}
                onClick={() => SetEditMode(false)}
                startIcon={<Update />}
              >
                Update Patient
              </Button>
            )}

            {page === 'addPatient' ? undefined : (
              <Button>Disable Patient</Button>
            )}

            {page === 'addPatient' ? undefined : (
              <Button startIcon={<Delete />}>Delete Patient</Button>
            )}
            {page === 'addPatient' ? (
              <Button
                disabled={!editMode}
                onClick={() => SetEditMode(false)}
                startIcon={<Save />}
              >
                Save
              </Button>
            ) : undefined}
          </ButtonGroup>
          <IconButton
            sx={{ marginLeft: 2 }}
            size="medium"
            onClick={() => closeModal()}
          >
            <Close />
          </IconButton>
        </Box>
      </Box>

      <Grid
        container
        component="form"
        justifyContent="space-around"
        spacing={2}
        px={2}
        pb={2}
        onSubmit={handleSubmit}
        sx={{
          overflow: 'auto',
          height: 520,
          pb: 3,
        }}
      >
        <Grid item xs={6}>
          <Typography variant="h6">Basic Info</Typography>
        </Grid>
        <Grid item xs={6}>
          <Typography variant="h6">Additional Info</Typography>
        </Grid>
        <Grid item xs={2}>
          <TextField
            size="small"
            fullWidth
            variant="outlined"
            id="patient_ID"
            label="Patient ID"
            disabled
            onChange={handleChange}
            defaultValue={`CP${patient.id}`}
          />
        </Grid>
        <Grid item xs={2}>
          <DataList
            variant="outlined"
            size="small"
            id="patient_prefix"
            autoSelect
            options={constants.formOptions.prefixes}
            aria-controls="simple-menu"
            data-role="prefix"
            disabled={!editMode}
            label="Prefix"
          />
        </Grid>
        <Grid item xs={2}>
          <TextField
            size="small"
            fullWidth
            variant="outlined"
            type="text"
            id="patient_sufix"
            disabled={!editMode}
            label="Sufix"
          />
        </Grid>
        <Grid item xs={6}>
          <TextField
            size="small"
            fullWidth
            variant="outlined"
            id="physician"
            disabled={!editMode}
            label="Physician"
            onChange={handleChange}
          />
        </Grid>
        <Grid item xs={6}>
          <TextField
            size="small"
            fullWidth
            variant="outlined"
            id="patient_name"
            defaultValue={patient.name}
            disabled={!editMode}
            onChange={handleChange}
            label="Full name"
          />
        </Grid>

        <Grid item xs={6}>
          <TextField
            size="small"
            fullWidth
            variant="outlined"
            id="healthcare_tel"
            disabled={!editMode}
            type="number"
            onChange={handleChange}
            label="Healthcare Tel"
          />
        </Grid>
        <Grid item xs={3}>
          <DataList
            size="small"
            variant="outlined"
            id="patient_sex"
            autoSelect
            defaultValue={patient.gender}
            options={constants.formOptions.gender}
            disabled={!editMode}
            label="Gender"
          />
        </Grid>
        <Grid item xs={3}>
          <DateInput
            id="patient_DOB"
            value={patient.dob}
            inputProps={{
              fullWidth: true,
              size: 'small',
            }}
            variant="dialog"
            inputVariant="outlined"
            disableFuture
            disabled={!editMode}
            label="DOB"
          />
        </Grid>
        <Grid item xs={6}>
          <TextField
            size="small"
            fullWidth
            variant="outlined"
            id="next_of_kin"
            disabled={!editMode}
            label="Next of Kin"
            onChange={handleChange}
          />
        </Grid>
        <Grid item xs={3}>
          <MetricInput
            size="small"
            variant="outlined"
            fullWidth
            id="patient_height"
            adornment={preferences.measurement.heightUnits}
            disabled={!editMode}
            label="Height"
          />
        </Grid>
        <Grid item xs={3}>
          <MetricInput
            size="small"
            variant="outlined"
            fullWidth
            id="patient_weight"
            adornment={preferences.measurement.weightUnits}
            disabled={!editMode}
            label="Weight"
          />
        </Grid>
        <Grid item xs={6}>
          <TextField
            size="small"
            fullWidth
            variant="outlined"
            id="next_of_kin_tel"
            className="col-12 pb-2"
            disabled={!editMode}
            onChange={handleChange}
            type="number"
            label="Kin Tel"
          />
        </Grid>

        <Grid item xs={3}>
          <TextField
            size="small"
            type="number"
            fullWidth
            variant="outlined"
            id="patient_tell"
            disabled={!editMode}
            defaultValue={patient.mobile}
            onChange={handleChange}
            label="Tel"
          />
        </Grid>
        <Grid item xs={3}>
          <TextField
            size="small"
            fullWidth
            variant="outlined"
            id="patient_email"
            type="email"
            disabled={!editMode}
            onChange={handleChange}
            label="Email"
          />
        </Grid>
        <Grid item xs={6}>
          <TextField
            size="small"
            fullWidth
            variant="outlined"
            id="patient_accountBal"
            className="col-12"
            disabled={!editMode}
            onChange={handleChange}
            type="number"
            label="Acc Bal"
          />
        </Grid>
        <Grid item xs={6}>
          <TextField
            size="small"
            fullWidth
            variant="outlined"
            id="patient_addr1"
            disabled={!editMode}
            defaultValue={patient.address}
            onChange={handleChange}
            label="Address 1"
          />
        </Grid>
        <Grid item xs={6}>
          <TextField
            size="small"
            fullWidth
            variant="outlined"
            id="patient_addr2"
            disabled={!editMode}
            label="Address 2"
            onChange={handleChange}
          />
        </Grid>

        <Grid container item xs={12} spacing={3}>
          <Grid item xs={6}>
            <Typography variant="h6">Additional Info</Typography>

            <StyledTextArea
              aria-label="minimum height"
              minRows={8}
              disabled={!editMode}
              id="patient_additonalInfo"
              placeholder='Enter Any Addional Patient Notes e.g. "He/she change from Atenolol 50mg to Atenelol 100mg", Allergies, General problems'
            />
          </Grid>
          <Grid item xs={6}>
            <RadioButtons
              value="active"
              name="acc_status"
              label="Account Status"
              disabled={!editMode}
              options={['active', 'on hold', 'discontinued', 'blacklist']}
            />
          </Grid>
        </Grid>
      </Grid>
    </>
  );
};

export default PatientData;
