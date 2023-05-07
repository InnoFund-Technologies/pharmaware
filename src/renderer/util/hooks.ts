import { createPatient } from '../redux/patient/createPatientSlice';
import { handleGlobalSearch } from '../redux/globalSearchReducer';
import { activateSystem } from '../redux/sysActReducer';
import { setDispenseDrug } from '../redux/dispenseReducer';
import {
  addDirection,
  changeDirection,
  removeDirection,
} from '../redux/drugReducer';
import { getPatient, Patient } from '../redux/patientsReducer';
import { IDrug } from '../redux/drugsReducer';
import { addToDispense } from '../redux/dispense/drugDetails';
import { useAppDispatch } from './reduxHooks';

export const useAction = () => {
  const dispatch = useAppDispatch();
  return {
    handleGlobalSearch: (args: boolean) => dispatch(handleGlobalSearch(args)),
    activateSystem: (args: boolean) => dispatch(activateSystem(args)),
    createPatient: (args: Partial<Patient>) => dispatch(createPatient(args)),
    addToDispense: (args: Partial<IDrug>) => dispatch(addToDispense(args)),
    setDispenseDrug: (args: IDrug | ConcatArray<IDrug>) => dispatch(setDispenseDrug(args)),
    addDirection: (args: { direction: string; statement: string }) =>
      dispatch(addDirection(args)),
    changeDirection: (args: { direction: string; statement: string }) =>
      dispatch(changeDirection(args)),
    removeDirection: (args: string) => dispatch(removeDirection(args)),
  };
};

export const useSort = () => {
  type Order = 'asc' | 'desc';

  function sort<T>(array: readonly T[], order: Order, orderBy: keyof T) {
    function descendingComparator<K>(a: K, b: K, compOrderBy: keyof K) {
      if (b[compOrderBy] < a[compOrderBy]) {
        return -1;
      }
      if (b[compOrderBy] > a[compOrderBy]) {
        return 1;
      }
      return 0;
    }

    function getComparator<Key extends keyof T>(
      compOrder: Order,
      compOrderBy: Key
    ): (a: T, b: T) => number {
      return compOrder === 'desc'
        ? (a, b) => descendingComparator(a, b, compOrderBy)
        : (a, b) => -descendingComparator(a, b, compOrderBy);
    }

    // This method is created for cross-browser compatibility, if you don't
    // need to support IE11, you can use Array.prototype.sort() directly
    function stableSort<F>(
      sortArray: readonly T[],
      comparator: (a: F, b: F) => number
    ) {
      const stabilizedThis = sortArray.map(
        (el, index) => [el, index] as unknown as [F, number]
      );
      stabilizedThis.sort((a, b) => {
        const sortOrder = comparator(a[0], b[0]);
        if (sortOrder !== 0) {
          return sortOrder;
        }
        return a[1] - b[1];
      });
      return stabilizedThis.map((el) => el[0]);
    }

    return stableSort(array, getComparator(order, orderBy));
  }

  return sort;
};

export const useFormater = () => {
  function formatCurrency({
    value,
    roundFactor = 5,
  }: {
    value: number | string;
    roundFactor?: number;
  }) {
    // eslint-disable-next-line no-console
    console.log(value, roundFactor);
  }

  return { formatCurrency };
};
