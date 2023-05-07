interface DRUG {
  batNum: string;
  cat: string;
  code: number;
  costPrice: number;
  dsgInitials: string;
  dsgType: string;
  expDt: string;
  form: string;
  forms: string;
  genericName: string;
  id: number;
  mfr: string;
  orderDt: string;
  qty: number;
  regNum: string;
  repeats: number;
  sellPrice: number;
  shortfall: number;
  str: string;
  suppAddr: string;
  suppQty: number;
  suppTel: string;
  supplier: string;
  tradeName: string;
  address: { house: string; city: string };
  group: string;
}

interface PATIENT {
  id: string | number;
  prefix: string;
  name: string;
  dob: string;
  weight: number;
  group: string;
  height: number;
  gender: string;
  medAidNum: string;
  notes: string;
  address: {
    house: string;
    city: string;
    state: string;
  };
  mobile: string;
}

export { DRUG, PATIENT };
