import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import {IDrug} from "../interface";

export const drugState: IDrug = {
    id: '',
    code: '',
    tradeName: '',
    genericName: '',
    forms: '',
    form: '',
    strength: '',
    category: '',
    repeats: '',
    shortfall: '',
    dosageInitials: '',
    dosageType: '',
    regNum: '',
    supplier: '',
    supplierAddress: '',
    negDispense: false,
    batchNumber: '',
    expiryDate: '',
    supplierPhone: '',
    manufacturer: '',
    orderDate: '',
    quantity: 0,
    supplyQuantity: 0,
    costPrice: 0,
    sellPrice: 0,
}

export const drugSlice = createSlice({
    name: 'drug',
    initialState: drugState,
    reducers: {
        setDrug: (state, action: PayloadAction<IDrug>) => ({...state, ...action.payload}),
    },
});

export const {setDrug} = drugSlice.actions;

export default drugSlice.reducer;
