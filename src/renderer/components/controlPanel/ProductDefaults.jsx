import * as React from 'react';
import { Grid, TextField } from '@mui/material';
import Header from '../header/Header';

const ProductDefaults = () => (
   <>
      <Header header="Product Defaults" />
      <Grid container spacing={2}>
         <Grid item xs={6} lg={4}>
            <TextField
               fullWidth
               label="Sale"
               type="text"
               id="sale_status"
               variant="outlined"
            />
         </Grid>
         <Grid item xs={6} lg={4}>
            <TextField
               fullWidth
               label="Discoutable Status"
               type="text"
               id="discoutable_status"
               variant="outlined"
            />
         </Grid>
         <Grid item xs={6} lg={4}>
            <TextField
               fullWidth
               label="Quantity Alert"
               type="text"
               id="quantity_alert"
               variant="outlined"
            />
         </Grid>
         <Grid item xs={6} lg={4}>
            <TextField
               fullWidth
               label="Bar-code Symbology"
               type="text"
               id="barcode"
               variant="outlined"
            />
         </Grid>
         <Grid item xs={6} lg={4}>
            <TextField
               fullWidth
               label="State"
               type="text"
               id="state"
               variant="outlined"
            />
         </Grid>
         <Grid item xs={6} lg={4}>
            <TextField
               fullWidth
               label="Included Tax Method"
               type="text"
               id="tax_method"
               variant="outlined"
            />
         </Grid>
      </Grid>
   </>
);

export default ProductDefaults;
