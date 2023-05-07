import React from 'react';
import { Box, Grid, Paper, TextField } from '@mui/material';
import { DataList } from '../../common/CustomInput';
import constants from '../../redux/constants';

const BankingDetails = () => (
  <Paper>
    <Box mt={4} p={3}>
      <Grid container spacing={2}>
        <Grid item xs={4}>
          <TextField label="Salary Basis" fullWidth variant="outlined" />
        </Grid>
        <Grid item xs={4}>
          <TextField label="Salary Amount" fullWidth variant="outlined" />
        </Grid>
        <Grid item xs={4}>
          <DataList
            label="Payment Type"
            options={constants.tenderOptions.splice(
              1,
              constants.tenderOptions.length
            )}
            fullWidth
            variant="outlined"
          />
        </Grid>
        <Grid item xs={4}>
          <TextField label="" fullWidth variant="outlined" />
        </Grid>
        <Grid item xs={4}>
          <TextField label="" fullWidth variant="outlined" />
        </Grid>
        <Grid item xs={4}>
          <TextField label="" fullWidth variant="outlined" />
        </Grid>
        <Grid item xs={4}>
          <TextField label="" fullWidth variant="outlined" />
        </Grid>
        <Grid item xs={4}>
          <TextField label="" fullWidth variant="outlined" />
        </Grid>
        <Grid item xs={4}>
          <TextField label="" fullWidth variant="outlined" />
        </Grid>
        <Grid item xs={4}>
          <TextField label="" fullWidth variant="outlined" />
        </Grid>
        <Grid item xs={4}>
          <TextField label="" fullWidth variant="outlined" />
        </Grid>
      </Grid>
    </Box>
  </Paper>
);
export default BankingDetails;
