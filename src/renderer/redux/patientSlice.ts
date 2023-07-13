import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import {IPatient} from "../interface";

export const patientState: IPatient = {
    accountBalance: '',
    accountStatus: '',
    address: {
        city: '',
        house: '',
        state: '',
    },
    address2: {city: '', state: ''},
    dateOfBirth: '',
    email: '',
    gender: 'other',
    healthTelephone: '',
    id: '',
    nextOfKin: '',
    nextOfKinTelephone: '',
    maritalStatus: '',
    medicalAidNumber: '',
    mobile: '',
    name: '',
    notes: '',
    physician: '',
    prefix: '',
    primaryLanguage: '',
    religion: '',
    suffix: 0,
    height: 0,
    weight: 0,
}

export const patientSlice = createSlice({
    name: 'patient',
    initialState: patientState,
    reducers: {
        setPatient: (state, action: PayloadAction<IPatient>) => ({...state, ...action.payload}),
    },
});

export const {setPatient} = patientSlice.actions;

export default patientSlice.reducer;
