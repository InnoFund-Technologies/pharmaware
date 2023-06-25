import React from 'react';
import {Button, Grid, TextField, Typography} from "@mui/material";
import {DataList} from "../../common/CustomInput";

interface NextOfKinProps {
    formOptions: {
        prefixes: string[];
        gender: string[]
    }
}

const NextOfKin = ({formOptions}: NextOfKinProps) => (
    <Grid container spacing={2}>
        <Grid
            item
            xs={12}
            container
            alignItems="center"
            justifyContent="space-between">
            <Typography variant="h6" color="text.secondary">
                Emergency Contact
            </Typography>
            <span>
        <Button variant="outlined">Edit Details</Button>
      </span>
        </Grid>
        <Grid item xs={4}>
            <DataList
                variant="outlined"
                id="patient_prefix"
                size="small"
                autoSelect
                options={formOptions.prefixes}
                aria-controls="simple-menu"
                data-role="prefix"
                label="Prefix"
            />
        </Grid>
        <Grid item xs={4}>
            <TextField
                fullWidth
                size="small"
                variant="outlined"
                id="patient_kin"
                label="Name"
                disabled
            />
        </Grid>
        <Grid item xs={4}>
            <TextField
                fullWidth
                size="small"
                variant="outlined"
                id="patient_kin"
                label="Surname"
                disabled
            />
        </Grid>
        <Grid item xs={4}>
            <TextField
                fullWidth
                size="small"
                type="number"
                variant="outlined"
                id="kin_number"
                label="Phone Number"
                disabled
            />
        </Grid>
        <Grid item xs={4}>
            <TextField
                fullWidth
                size="small"
                type="email"
                variant="outlined"
                id="kin_email"
                label="Email"
                disabled
            />
        </Grid>
        <Grid item xs={4}>
            <TextField
                fullWidth
                size="small"
                variant="outlined"
                id="address_1"
                label="Address 1"
                disabled
            />
        </Grid>
    </Grid>
);

export default NextOfKin;
