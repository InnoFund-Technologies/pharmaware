import * as React from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableRow,
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { IDrug } from '../../redux/drugsReducer';
import { usePrefs } from '../../context/PrefsProvider';
import { useAppSelector } from '../../util/reduxHooks';
import { useSort } from '../../util/hooks';
import { useDispense } from '../../context/DispenseProvider';
import ListRow from './ListRow';
import ListToolbar from './ListToolbar';
import DrugListTableHead from './DrugListTableHead';

interface Props {
  filters: {
    columns: string[] | string;
  };
  setSelected: React.Dispatch<React.SetStateAction<Partial<Drug>[]>>;
  selected: Drug[];
}

const DrugList = ({ filters, selected, setSelected }: Props) => {
  const [order, setOrder] = React.useState<'asc' | 'desc'>('asc');
  const [orderBy, setOrderBy] = React.useState<keyof Drug>('tradeName');
  const [popoverEl, setPopoverEl] = React.useState<
    Element | ((element: Element) => Element) | null
  >(null);
  const { dense } = usePrefs();
  const drugs = useAppSelector((state) => state.drugs);
  const navigate = useNavigate();
  const sort = useSort();
  const { setFieldValues } = useDispense();

  const handleRequestSort = (property: keyof Drug) => {
    const isAsc = orderBy === property && order === 'asc';
    setOrder(isAsc ? 'desc' : 'asc');
    setOrderBy(property);
  };

  const handleExportClick = (
    event: React.MouseEvent<HTMLButtonElement, MouseEvent>
  ): void => {
    setPopoverEl(event.currentTarget);
  };

  const handleSelectAllClick = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.checked) {
      return setSelected(drugs);
    }
    return setSelected([]);
  };

  const handleDBClick = (drug: Drug) => () => {
    navigate('/dispensing/quotation');
    setFieldValues.Drug(drug);
  };

  const handleClick = (drug: Drug) => () => {
    console.log(drug);
  };

  const isSelected = (code: Drug['code'] | undefined) => {
    if (selected.length > 0)
      return selected.filter((n) => n.code === code).length > 0;
    return false;
  };

  const emptyRows = Math.max(0, (1 + 1) * 1 - drugs.length);
  return (
    <>
      <ListToolbar
        handleExportClick={handleExportClick}
        popoverEl={popoverEl}
        maxLength={drugs.length}
        selectedLen={selected.length}
        setPopoverEl={setPopoverEl}
      />
      <TableContainer>
        <Table
          sx={{ minWidth: 720 }}
          size={dense ? 'small' : 'medium'}
          id="app_drug_list"
        >
          <DrugListTableHead
            handleRequestSort={handleRequestSort}
            handleSelectAllClick={handleSelectAllClick}
            maxLength={drugs.length}
            selectedLen={selected.length}
            order={order}
            orderBy={orderBy}
            columns={filters.columns}
          />
          <TableBody>
            {sort(drugs, order, orderBy).map((drug, index) => {
              const isItemSelected = isSelected(drug.code);
              const labelId = `drugList-checkbox-${index}`;
              return (
                <ListRow
                  key={labelId}
                  columns={filters.columns}
                  handleClick={handleClick}
                  labelId={labelId}
                  handleDBClick={handleDBClick}
                  isItemSelected={isItemSelected}
                  drug={drug}
                />
              );
            })}
            {emptyRows > 0 && (
              <TableRow
                style={{
                  height: 53 * emptyRows,
                }}
              >
                <TableCell colSpan={8} />
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </>
  );
};

export default DrugList;
