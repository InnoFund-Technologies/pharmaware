import {handleGlobalSearch} from '../redux/globalSearchReducer';
import {activateSystem} from '../redux/sysActReducer';
import {setDispenseDrug} from '../redux/dispenseSlice';
import {
    addDirection,
    changeDirection,
    removeDirection,
} from '../redux/drugReducer';
import {useAppDispatch} from './reduxHooks';
import {IDrug, IPatient} from "../interface";
import {setPatient} from "../redux/patientSlice";
import {setDrug} from "../redux/drugSlice";

export const useAction = () => {
    const dispatch = useAppDispatch();
    return {
        handleGlobalSearch: () => dispatch(handleGlobalSearch()),
        activateSystem: (args: boolean) => dispatch(activateSystem(args)),
        setDispenseDrug: (args: IDrug | ConcatArray<IDrug>) => dispatch(setDispenseDrug(args)),
        addDirection: (args: { direction: string; statement: string }) =>
            dispatch(addDirection(args)),
        changeDirection: (args: { direction: string; statement: string }) =>
            dispatch(changeDirection(args)),
        removeDirection: (args: string) => dispatch(removeDirection(args)),
        setPatient: (args: IPatient) => dispatch(setPatient(args)),
        setDrug: (args: IDrug) => dispatch(setDrug(args)),
    };
};
