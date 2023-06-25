import React from 'react';
import {useAppSelector} from "../util/reduxHooks";
import {IDrug, IDrugDirections} from "../interface";
import {useAction} from "../util/hooks";

interface AuthContextType {
    // vars
    dispenseDrug: IDrug;
    dispenseList: IDrug[];
    dosage: { [key: string]: string };
    // functions
    addToRefs: (el: HTMLInputElement) => void;
    handleDosageChange: (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
    setFieldValues: (drug: IDrug) => void;
}

export const drugInitialState = {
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
    supplyQuantity: '',
    costPrice: 0,
    sellPrice: 0,
    packSize: '',
    dosageStatement: '',
    prePackSize: '',
    daysSupply: ''
}


const DispenseContext = React.createContext<AuthContextType>({
    // vars
    dispenseDrug: drugInitialState,
    dispenseList: [],
    dosage: {},

    // functions
    addToRefs: () => undefined,
    handleDosageChange: () => undefined,
    setFieldValues: () => undefined
});

export const useDispense = () => {
    return React.useContext(DispenseContext);
};

export default function DispenseProvider({children}: {
    children: React.ReactNode;
}) {
    const [dosage, setDosage] = React.useState({
        dosageInitials: '',
        dosageStatement: '',
    });
    const inputElRefs = React.useRef<HTMLInputElement[]>([]);
    const dispense = useAppSelector((state) => state.dispense);
    const {setDispenseDrug} = useAction();

    const addToRefs = (el: HTMLInputElement) => {
        if (el && !inputElRefs.current.includes(el)) {
            inputElRefs.current.push(el);
        }
    };
    const drugDirections: IDrugDirections = useAppSelector(
        (state) => state.drug.directions
    );

    const getDosageStatement = (dsgInitials: string): string => {
        if (dsgInitials) {
            return dsgInitials
                .split(' ')
                .reduce(
                    (indexesArray: (string | number)[], val: keyof IDrugDirections) => {
                        if (drugDirections[val] === undefined) {
                            indexesArray.push(val);
                        } else {
                            indexesArray.push(drugDirections[val]);
                        }
                        return indexesArray;
                    },
                    []
                )
                .join(' ');
        }
        return '';
    }

    const setFieldValues = (drug: IDrug) => setDispenseDrug({
        ...drug,
        dosageStatement: getDosageStatement(drug.dosageInitials)
    });

    const handleDosageChange = (
        event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        const dosageInitials = event.target.value
        setDosage({
            ...(dispense.dispenseDrug),
            dosageInitials,
            dosageStatement: getDosageStatement(dosageInitials)
        })
    }


    const value = {...dispense, addToRefs, dosage, setFieldValues, handleDosageChange};

    return <DispenseContext.Provider value={value}>{children}</DispenseContext.Provider>;
}
