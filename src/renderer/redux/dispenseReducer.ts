/* eslint-disable no-param-reassign */
import {createSlice} from '@reduxjs/toolkit';
import {drugInitialState} from "../context/DispenseProvider";
import {IDrug} from "../interface";

const initialState: { dispenseList: IDrug[], dispenseDrug: IDrug } = {
    dispenseDrug: drugInitialState,
    dispenseList: []
};

export const dispenseReducer = createSlice({
    name: 'dispense',
    initialState,
    reducers: {
        setDispenseDrug: (state, action) => ({...state, dispenseDrug: action.payload}),
    },
});

export const {setDispenseDrug} = dispenseReducer.actions;

export default dispenseReducer.reducer;
