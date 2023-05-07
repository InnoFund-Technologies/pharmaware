import * as React from 'react';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import { Grid } from '@mui/material';

export const Action = () => (
   <>
      <Button color="primary" variant="contained">
         Cancel
      </Button>
      <Button color="primary" variant="contained">
         Confirm
      </Button>
   </>
);

export const Content = () => (
   <Grid component="form" container spacing={2}>
      <Grid item xs={12}>
         <TextField
            type="text"
            id="login"
            fullWidth
            pattern="^[a-zA-Z]+(([',. -][a-zA-Z ])?[a-zA-Z]*)*$"
            name="login_user"
            required
            label="Supervisor"
            variant="outlined"
         />
      </Grid>
      <Grid item xs={12}>
         <TextField
            type="password"
            id="password"
            name="login_pass"
            fullWidth
            required
            label="Password"
            variant="outlined"
         />
      </Grid>
   </Grid>
);
