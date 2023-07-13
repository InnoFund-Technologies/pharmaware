import {createSlice} from '@reduxjs/toolkit';
import {drugInitialState} from "../context/DispenseProvider";
import {IDrug} from "../interface";

const initialState: Partial<IDrug>[] = [
    drugInitialState
];

export const dispenseSlice = createSlice({
    name: 'dispense-list',
    initialState,
    reducers: {
        setDispenseDrug: (state, action) => ({...state, dispenseDrug: action.payload}),
        getDispenseDrug: (state, action) => state.filter((drug) => drug.id === action.payload)
    },
});

export const {setDispenseDrug, getDispenseDrug} = dispenseSlice.actions;

export default dispenseSlice.reducer;
