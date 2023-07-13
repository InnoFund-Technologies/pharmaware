import {combineReducers} from '@reduxjs/toolkit';
import services from './servicesReducer';
import operators from './operatorsReducer';
import patients from './patients';
import patientSlice from './patientSlice';
import designations from './desigReducer';
import users from './usersReducer';
import locum from './locumnsReducer';
import sales from './salesReducer';
import globalSearch from './globalSearchReducer'
import purchases from './purchasesInvSlice';
import drugs from './drugsReducer';
import suspendedRx from './suspendedRx';
import activation from './sysActReducer';
import drugSlice from './drugSlice';
import physicians from './physicianReducer';
import dispenseList from './dispenseSlice';
import directions from "@renderer/redux/directions";
import patientHistory from "@renderer/redux/patientHistory";

const rootReducer = combineReducers({
    sales,
    drugs,
    users,
    patient: patientSlice,
    patients,
    locum,
    drug: drugSlice,
    directions,
    patientHistory,
    globalSearch,
    dispenseList,
    physicians,
    purchases,
    operators,
    services,
    suspendedRx,
    designations,
    activation,
});

export default rootReducer;
