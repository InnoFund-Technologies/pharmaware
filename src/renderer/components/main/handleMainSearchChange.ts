import React from "react";
import {IDrug, IPatient, SearchData} from "@renderer/interface";
import {drugInitialState} from "@renderer/context/DispenseProvider";
import {drugState} from "@renderer/redux/drugSlice";

interface GetDefaultProps {
    navigate: (url: string) => void;
    newValue: SearchData;
    setDrug: (drug: IDrug) => void
}

const isKey = (object: SearchData, key: string): boolean =>
    Object.prototype.hasOwnProperty.call(object, key);

const getDefault = (params: GetDefaultProps) => {
    if (params) {
        const {navigate, newValue} = params;
        if (isKey(newValue, 'code')) {
            params.setDrug({...drugInitialState, ...newValue});
            return navigate(`dispensing/quotation`);
        }
        if (isKey(newValue, 'pageName')) {
            return navigate(newValue.url);
        }
        if (isKey(newValue, 'gender')) {
            return navigate(`/dispensing/patients/${newValue.id}`);
        }
    }
    return undefined;
};

interface MainSearchChange {
    newValue: string | SearchData;
    setInputVal: (val: string) => void;
    setValue: React.Dispatch<React.SetStateAction<string | SearchData>>;
    navigate: (url: string) => void;
    by: 'page' | 'all' | 'drug' | 'patient';
    handleModal: (params: { show: string }) => void;
    setPatient: (params: Partial<IPatient>) => void;
    setDrug: (params: IDrug) => void
}

const handleMainSearchChange = (
    {
        newValue,
        setInputVal,
        setValue,
        navigate,
        by,
        handleModal,
        setPatient,
        setDrug,
    }: MainSearchChange) => {
    if (!(typeof newValue === 'string')) {
        setValue(newValue);
        switch (by) {
            case 'page':
                if (newValue.url) {
                    return navigate(newValue.url);
                }
                return (
                    !!newValue.action &&
                    handleModal({
                        show: newValue.action,
                    })
                );
            case 'patient':
                if (isKey(newValue, 'dob')) {
                    setPatient(newValue);
                    if (newValue.id) {
                        return navigate(`/dispensing/patients/${newValue.id}`);
                    }
                    return navigate(`/dispensing/patients/manage/new`);
                }
                break;
            case 'drug':
                if (isKey(newValue, 'code')) {
                    setDrug({...drugState, ...newValue});
                    return navigate(`dispensing/quotation`);
                }
                break;
            default:
                return getDefault({navigate, newValue, setDrug});
        }
    }
    setInputVal('');
    return setValue('');
};

export default handleMainSearchChange;
