export interface IDrugDirections {
    [key: string]: string;
}

export interface IDrug {
    id: string,
    code: string,
    tradeName: string,
    genericName: string,
    forms: string,
    form: string,
    strength: string,
    category: string,
    repeats: string,
    shortfall: string,
    dosageInitials: string,
    dosageType: string,
    regNum: string,
    supplier: string,
    supplierAddress: string,
    negDispense: boolean,
    batchNumber: string,
    expiryDate: string,
    supplierPhone: string,
    manufacturer: string,
    orderDate: string,
    quantity: number,
    supplyQuantity: number,
    costPrice: number,
    sellPrice: number,
    packSize?: string;
    dosageStatement?: string;
    prePackSize?: string;
    daysSupply?: number;
}

export interface IPatient {
    accountBalance: string;
    accountStatus: string;
    address: {
        city: string;
        house: string;
        state: string;
    };
    address2: { city: string; state: string };
    dateOfBirth: string;
    email: string;
    gender: string;
    healthTelephone: string;
    id: string;
    nextOfKin: string;
    nextOfKinTelephone: string;
    maritalStatus: string;
    medicalAidNumber: string;
    mobile: string;
    name: string;
    notes: string;
    physician: string;
    prefix: string;
    primaryLanguage: string;
    religion: string;
    suffix: number;
    height: number;
    weight: number;
}

export interface ISale {
    id: string,
    date: string,
    rx: number,
    patientID: IPatient['id'],
    repeats: string,
    operator: string,
    status: string,
    tender: string,
    drugs: Partial<IDrug>[]
}

export interface IPage {
    pageName: string;
    url?: string;
    action?: string;
    command?: boolean;
    page?: string;
}

export type SearchBy = 'page' | 'all' | 'drug' | 'patient';

export type SearchData = Partial<IPage> & Partial<IDrug> & Partial<IPatient>;
