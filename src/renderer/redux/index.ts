import { combineReducers } from '@reduxjs/toolkit';
import services from './servicesReducer';
import operators from './operatorsReducer';
import patients from './patientsReducer';
import designations from './desigReducer';
import users from './usersReducer';
import locum from './locumnsReducer';
import sales from './salesReducer';
import purchases from './purchasesInvSlice';
import drugs from './drugsReducer';
import suspendedRx from './suspendedRx';
import activation from './sysActReducer';
import newPatient from './patient/createPatientSlice';
import drug from './drugReducer';
import physicians from './physicianReducer';
import dispense from './dispenseReducer';

const rootReducer = combineReducers({
  sales,
  drugs,
  users,
  patients,
  locum,
  drug,
  dispense,
  physicians,
  purchases,
  operators,
  services,
  newPatient,
  suspendedRx,
  designations,
  activation,
});

export default rootReducer;
