import {createSlice} from '@reduxjs/toolkit';
import database from '../../database/database';

export interface Patient {
    accBal: string;
    accStatus: string;
    address: {
        city: string;
        house: string;
        state: string;
    };
    address2: { city: string; state: string };
    dob: string;
    email: string;
    gender: string;
    healthTel: string;
    readonly id: number;
    kin: string;
    kinTel: string;
    maritalStatus: string;
    medAidNum: string;
    mobile: string;
    name: string;
    notes: string;
    physician: string;
    prefix: string;
    priLang: string;
    religion: string;
    suffix: number;
    height: number;
    weight: number;
}

const initialState = database.patients;

export const patientsReducer = createSlice({
    name: 'patients',
    initialState,
    reducers: {
        getPatient: (state) => state,
    },
});

export const {getPatient} = patientsReducer.actions;

export default patientsReducer.reducer;
