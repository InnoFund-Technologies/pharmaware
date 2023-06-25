import {createSlice} from '@reduxjs/toolkit';
import database from '../../database/database';
import {IPatient} from "../interface";

const initialState: IPatient[]= database.patients


export const patient = createSlice({
    name: 'patients',
    initialState,
    reducers: {
        getPatient: (state) => state,
        setNewPatient: (state) => state,
        editPatient: (state) => state
    },
});

export const {getPatient, setNewPatient, editPatient} = patient.actions;

export default patient.reducer;
