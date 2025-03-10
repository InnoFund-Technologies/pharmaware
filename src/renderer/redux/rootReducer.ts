import {combineReducers} from "@reduxjs/toolkit";

import modalReducer from "@redux/appActions/modalSlice";

import usersReducer from "./slices/userSlice";
import activationReducer from "./slices/activationSlice";
import patientsReducer from "./slices/patientsSlice";
import authReducer from "./slices/authSlice";
import drugsReducer from "./slices/drugs/drugsSlice";
import formsReducer from "@redux/slices/drugs/formsSlice";
import categoriesReducer from "@redux/slices/drugs/categoriesSlice";
import manufacturersReducer from "@redux/slices/drugs/manufacturersSlice";
import unitsReducer from "@redux/slices/drugs/unitsSlice";
import drugReducer from "@redux/slices/drugs/drugSlice";

const rootReducer = combineReducers({
   users: usersReducer,
   activation: activationReducer,
   patients: patientsReducer,
   auth: authReducer,
   drugs: drugsReducer,
   drug: drugReducer,
   forms: formsReducer,
   categories: categoriesReducer,
   manufacturers: manufacturersReducer,
   modal: modalReducer,
   units: unitsReducer
});

export default rootReducer;
