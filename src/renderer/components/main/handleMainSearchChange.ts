import { initialState } from '../../context/DispenseProvider';
import { IDrug } from '../../redux/drugsReducer';
import { Patient } from '../../redux/patientsReducer';
import { Data, SearchBy } from './mainTypes';

/* eslint-disable @typescript-eslint/no-explicit-any */
interface Props {
  navigate: (url: string) => void;
  newValue: any;
}

const isKey = (object: Data, key: string): boolean =>
  Object.prototype.hasOwnProperty.call(object, key);

const getDefault = (params: Props) => {
  if (params) {
    const { navigate, newValue } = params;
    if (isKey(newValue, 'code')) {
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
  setValue: (val: any) => void;
  navigate: (url: string) => void;
  by: SearchBy;
  handleModal: (params: { show: string }) => void;
  createPatient: (params: Partial<Patient>) => void;
  setFieldValues: { Drug: (params: Drug) => void };
}

const handleMainSearchChange = ({
  newValue,
  setInputVal,
  setValue,
  navigate,
  by,
  handleModal,
  createPatient,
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
          createPatient(newValue);
          if (newValue.id) {
            return navigate(`/dispensing/patients/${newValue.id}`);
          }
          return navigate(`/dispensing/patients/manage/new`);
        }
        break;
      case 'drug':
        if (isKey(newValue, 'code')) {
          setFieldValues.Drug({ ...initialState.drug, ...newValue });
          return navigate(`dispensing/quotation`);
        }
        break;
      default:
        return getDefault({ navigate, newValue });
    }
  }
  setInputVal('');
  return setValue('');
};

export default handleMainSearchChange;
