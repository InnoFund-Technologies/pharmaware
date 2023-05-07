import * as React from 'react';
import {
  Button,
  DialogActions,
  Grid,
  TextField,
  Typography,
} from '@mui/material';
import { Save } from '@mui/icons-material';
import { useSelector } from 'react-redux';
import { DataList, RadioButtons } from '../../common/CustomInput';

const AddNewUser = () => {
  const designations = useSelector((state) => state.designations);
  return (
    <Typography component="form" sx={{ p: 3, minWidth: { sm: 672 } }}>
      <Typography variant="h5" sx={{ mb: 2 }}>
        Add New User
      </Typography>
      <Grid container spacing={3}>
        <Grid item container spacing={2} xs={6}>
          <Grid item xs={12}>
            <TextField
              fullWidth
              type="text"
              id="fullname"
              label="Full Name"
              variant="outlined"
            />
          </Grid>
          <Grid item xs={12}>
            <TextField
              fullWidth
              type="number"
              id="mobile"
              label="Mobile"
              variant="outlined"
            />
          </Grid>
          <Grid item xs={12}>
            <DataList
              id="department"
              label="Designition"
              options={designations.map((d) => d.name)}
              variant="outlined"
            />
          </Grid>
        </Grid>
        <Grid item container xs={6} spacing={2}>
          <Grid item xs={12}>
            <RadioButtons
              options={['Male', 'Female', 'Other']}
              label="Gender"
              id="gender"
              row
              labelPlacement="end"
            />
          </Grid>
          <Grid item xs={12}>
            <TextField
              fullWidth
              type="password"
              id="password"
              label="Password"
              variant="outlined"
            />
          </Grid>
          <Grid item xs={12}>
            <TextField
              fullWidth
              type="password"
              id="password"
              label="Confirm Password"
              variant="outlined"
            />
          </Grid>
        </Grid>
      </Grid>
      <DialogActions sx={{ pt: 2 }}>
        <Button startIcon={<Save />} variant="contained" color="primary">
          Register
        </Button>
      </DialogActions>
    </Typography>
  );
};

export default AddNewUser;
