import React from "react";
import {Data, SearchBy} from './mainTypes';
import {IDrug, IPage, IPatient} from "../../interface";
import {drugInitialState} from "../../context/DispenseProvider";

type Value = Partial<IPatient> & Partial<IDrug> & Partial<IPage>;

interface GetDefaultProps {
    navigate: (url: string) => void;
    newValue: Value;
    setFieldValues: (drug: IDrug) => void
}

const isKey = (object: Data, key: string): boolean =>
    Object.prototype.hasOwnProperty.call(object, key);

const getDefault = (params: GetDefaultProps) => {
    if (params) {
        const {navigate, newValue} = params;
        if (isKey(newValue, 'code')) {
            params.setFieldValues({...drugInitialState, ...newValue});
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
    newValue: string | Data;
    setInputVal: (val: string) => void;
    setValue: React.Dispatch<React.SetStateAction<string>>;
    navigate: (url: string) => void;
    by: SearchBy;
    handleModal: (params: { show: string }) => void;
    setPatient: (params: Partial<IPatient>) => void;
    setFieldValues: (params: IDrug) => void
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
        setFieldValues,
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
                    setFieldValues({...drugInitialState, ...newValue});
                    return navigate(`dispensing/quotation`);
                }
                break;
            default:
                return getDefault({navigate, newValue, setFieldValues});
        }
    }
    setInputVal('');
    return setValue('');
};

export default handleMainSearchChange;
