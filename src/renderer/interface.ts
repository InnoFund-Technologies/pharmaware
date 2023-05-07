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
    quantity: string,
    supplyQuantity: string,
    costPrice: string,
    sellPrice: number,
    packSize?: string;
    dosageStatement?: string;
    prePackSize?: string;
    daysSupply?: string;
}
