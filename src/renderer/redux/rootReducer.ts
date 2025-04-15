import {combineReducers} from "@reduxjs/toolkit";

import modalReducer from "@redux/appActions/modalSlice";

import usersReducer from "./slices/userSlice";
import activationReducer from "./slices/activationSlice";
import patientsReducer from "./slices/patients/patientsSlice";
import patientReducer from "./slices/patients/patientSlice";
import authReducer from "./slices/authSlice";
import drugsReducer from "./slices/drugs/drugsSlice";
import formsReducer from "@redux/slices/drugs/formsSlice";
import categoriesReducer from "@redux/slices/drugs/categoriesSlice";
import manufacturersReducer from "@redux/slices/drugs/manufacturersSlice";
import unitsReducer from "@redux/slices/drugs/unitsSlice";
import drugReducer from "@redux/slices/drugs/drugSlice";
import dosageReducer from "@redux/slices/drugs/dosagesSlice";
import physiciansReducer from "@redux/slices/patients/physiciansSlice";
import countriesReducer from "@redux/slices/worldCities/countriesSlice";
import citiesReducer from "@redux/slices/worldCities/citiesSlice";

const rootReducer = combineReducers({
   users: usersReducer,
   activation: activationReducer,
   patients: patientsReducer,
   patient: patientReducer,
   auth: authReducer,
   drugs: drugsReducer,
   drug: drugReducer,
   dosages: dosageReducer,
   forms: formsReducer,
   categories: categoriesReducer,
   manufacturers: manufacturersReducer,
   modal: modalReducer,
   units: unitsReducer,
   physicians: physiciansReducer,
   countries: countriesReducer,
   cities: citiesReducer
});

export default rootReducer;
