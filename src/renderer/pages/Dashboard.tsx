import * as React from 'react';
import { Divider, Grid, Paper, Typography } from '@mui/material';

const Dashboard = () => (
  <div>
    <Typography variant="h5">Dashboard</Typography>
    <Divider sx={{ my: 3 }} />
    <Grid container spacing={3}>
      <Grid item xs={3}>
        <Paper sx={{ p: 2 }} elevation={3}>
          <Typography variant="h6">Sales</Typography>
          <Typography variant="h5" sx={{ py: 2 }}>
            $ 31.50
          </Typography>
        </Paper>
      </Grid>
      <Grid item xs={3}>
        <Paper sx={{ p: 2 }} elevation={3}>
          <Typography variant="h6">Cost of Sales</Typography>
          <Typography variant="h5" sx={{ py: 2 }}>
            $ 31.50
          </Typography>
        </Paper>
      </Grid>
      <Grid item xs={3}>
        <Paper sx={{ p: 2 }} elevation={3}>
          <Typography variant="h6">Returns</Typography>
          <Typography variant="h5" sx={{ py: 2 }}>
            $ 31.50
          </Typography>
        </Paper>
      </Grid>
      <Grid item xs={3}>
        <Paper sx={{ p: 2 }} elevation={3}>
          <Typography variant="h6">Stock Holding</Typography>
          <Typography variant="h5" sx={{ py: 2 }}>
            $ 31.50
          </Typography>
        </Paper>
      </Grid>
    </Grid>
  </div>
);
export default Dashboard;
