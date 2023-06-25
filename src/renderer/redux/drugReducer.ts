/* eslint-disable no-param-reassign */
import { createSlice } from '@reduxjs/toolkit';
import database from '../../database/database';

const initialState = database.drug;

export const drugReducer = createSlice({
  name: 'drug',
  initialState,
  reducers: {
    addDirection: (state, action) => {
      state.directions = { ...action.payload, ...state.directions };
    },

    removeDirection: (state, action) => {
      const dir = state.directions;
      delete dir[action.payload];
      state.directions = dir;
    },

    changeDirection: (state, action) => {
      const { direction, statement } = action.payload;

      const getKeyByValue = (object, value) =>
        Object.keys(object).find((key) => object[key] === value);

      const key = getKeyByValue(state.directions, statement);

      if (key) {
        delete Object.assign(state.directions, {
          [direction]: state.directions[key],
        })[key];
      } else if (state.directions[direction]) {
        state.directions[direction] = statement;
      }
    },
  },
});

export const { changeDirection, addDirection, removeDirection } =
  drugReducer.actions;

export default drugReducer.reducer;
