import {createSlice} from '@reduxjs/toolkit';
import database from '../../database/database'

const initialState: { [key: string]: string } = database.drug.directions

export const directions = createSlice({
    name: 'directions',
    initialState,
    reducers: {
        getDirections: (state) => state,
    },
});

export const {getDirections} = directions.actions;

export default directions.reducer;
