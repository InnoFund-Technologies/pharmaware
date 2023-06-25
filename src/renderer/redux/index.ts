import {combineReducers} from '@reduxjs/toolkit';
import services from './servicesReducer';
import operators from './operatorsReducer';
import patients from './patients';
import patient from './patient';
import designations from './desigReducer';
import users from './usersReducer';
import locum from './locumnsReducer';
import sales from './salesReducer';
import globalSearch from './globalSearchReducer'
import purchases from './purchasesInvSlice';
import drugs from './drugsReducer';
import suspendedRx from './suspendedRx';
import activation from './sysActReducer';
import drug from './drug';
import physicians from './physicianReducer';
import dispense from './dispenseReducer';

const rootReducer = combineReducers({
    sales,
    drugs,
    users,
    patient,
    patients,
    locum,
    drug,
    globalSearch,
    dispense,
    physicians,
    purchases,
    operators,
    services,
    suspendedRx,
    designations,
    activation,
});

export default rootReducer;
