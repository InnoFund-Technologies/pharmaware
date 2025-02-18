import { combineReducers } from "@reduxjs/toolkit";
import usersReducer from "./slices/userSlice";
import activationReducer from "./slices/activationSlice";
import patientsReducer from "./slices/patientsSlice";
import authReducer from "./slices/authSlice";

const rootReducer = combineReducers({
  users: usersReducer,
  activation: activationReducer,
  patients: patientsReducer,
  auth: authReducer,
});

export default rootReducer;
