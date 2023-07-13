import {createSlice} from '@reduxjs/toolkit';
import database from "../../database/database";

const {sales: initialState} = database

export const patientHistory = createSlice({
    name: 'patient-history',
    initialState,
    reducers: {

    },
});

// export const {setDrug} = patientHistory.actions;

export default patientHistory.reducer;
