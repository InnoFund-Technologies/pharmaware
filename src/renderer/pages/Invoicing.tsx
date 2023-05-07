import * as React from 'react';
import { Box, Button, Divider, Grid, Typography } from '@mui/material';
import Add from '@mui/icons-material/Add';
import { DateInput } from '../common/CustomInput';
import Section from '../containers/Section';

const Invoicing = () => (
  <Section>
    <Grid container alignItems="center">
      <Grid item container xs={6} alignItems="center">
        <Typography variant="h5">Invoicing</Typography>
      </Grid>
      <Grid item container alignItems="center" xs={6} justifyContent="flex-end">
        <Button variant="contained" color="primary" startIcon={<Add />}>
          Create Invoice
        </Button>
      </Grid>
    </Grid>
    <Divider sx={{ my: 3 }} />
    <Box>
      <DateInput label="From" variant="inline" inputVariant="outlined" />
      <DateInput label="To" variant="inline" inputVariant="outlined" />
    </Box>
  </Section>
);
export default Invoicing;
