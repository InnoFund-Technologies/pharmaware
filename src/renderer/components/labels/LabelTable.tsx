import * as React from 'react';
import {
  Box,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TableSortLabel,
} from '@mui/material';
import { formatAsMoney } from '../../common/Methods';
import {IDrug} from "@renderer/interface";
import {usePreferences, useStableSort} from "@renderer/context/UtilityProvider";

interface HeadCell {
  id: keyof IDrug;
  align: 'left' | 'center' | 'right';
  label: string;
  pad: boolean;
  sort: boolean;
}

const headCells: readonly HeadCell[] = [
  {
    id: 'id',
    align: 'left',
    label: 'Code',
    pad: false,
    sort: false,
  },
  {
    id: 'tradeName',
    align: 'left',
    label: 'Trade name',
    pad: false,
    sort: true,
  },
  {
    id: 'strength',
    align: 'right',
    label: 'Strength',
    pad: true,
    sort: false,
  },

  {
    id: 'category',
    align: 'right',
    label: 'Cate',
    pad: false,
    sort: false,
  },
  {
    id: 'form',
    align: 'right',
    label: 'Form',
    pad: false,
    sort: false,
  },
  {
    id: 'batchNumber',
    align: 'right',
    label: 'BatchNum',
    pad: false,
    sort: false,
  },
  {
    id: 'quantity',
    align: 'center',
    label: 'Qty',
    pad: true,
    sort: true,
  },
  {
    id: 'expiryDate',
    align: 'right',
    label: 'ExpDate',
    pad: true,
    sort: true,
  },
  {
    id: 'sellPrice',
    align: 'right',
    label: 'Price',
    pad: false,
    sort: true,
  },
];

interface Props {
  selected: number[];
  setSelected: React.Dispatch<React.SetStateAction<number>>;
  drugs: IDrug[];
}

const LabelTable = ({ drugs, selected, setSelected }: Props) => {
  const [order, setOrder] = React.useState('asc');
  const [orderBy, setOrderBy] = React.useState('calories');
  const { dense } = usePreferences();
  const sort = useStableSort();

  const handleRequestSort = (
    _event: React.MouseEvent<unknown>,
    property: keyof IDrug
  ) => {
    const isAsc = orderBy === property && order === 'asc';
    setOrder(isAsc ? 'desc' : 'asc');
    setOrderBy(property);
  };

  const handleClick = (name: number) => {
    const selectedIndex = selected.indexOf(name);
    let newSelected: number[] = [];

    if (selectedIndex === -1) {
      newSelected = newSelected.concat(selected, name);
    } else if (selectedIndex === 0) {
      newSelected = newSelected.concat(selected.slice(1));
    } else if (selectedIndex === selected.length - 1) {
      newSelected = newSelected.concat(selected.slice(0, -1));
    } else if (selectedIndex > 0) {
      newSelected = newSelected.concat(
        selected.slice(0, selectedIndex),
        selected.slice(selectedIndex + 1)
      );
    }

    setSelected(newSelected);
  };

  const isSelected = (name: number) => selected.indexOf(name) !== -1;

  return (
    <TableContainer>
      <Table
        size={dense ? 'small' : 'medium'}
        id="labels_table"
        aria-labelledby="drugs table"
        aria-label="Drugs Table"
      >
        <TableHead>
          <TableRow>
            {headCells.map((headCell) => (
              <TableCell
                key={headCell.id}
                align={headCell.align}
                sortDirection={orderBy === headCell.id ? order : false}
              >
                {headCell.sort ? (
                  <TableSortLabel
                    active={orderBy === headCell.id}
                    direction={orderBy === headCell.id ? order : 'asc'}
                    onClick={handleRequestSort(headCell.id)}
                  >
                    {headCell.label}
                  </TableSortLabel>
                ) : (
                  headCell.label
                )}
              </TableCell>
            ))}
          </TableRow>
        </TableHead>

        <TableBody>
          {useStableSort(drugs, order, orderBy).map((drug, index) => {
            const isItemSelected = isSelected(drug.code);
            const labelId = `label-tr-${index}`;
            return (
              <TableRow
                key={labelId}
                hover
                onClick={() => handleClick(drug.code)}
                className={drug.negDispense ? 'disabled-dispense' : ''}
                aria-checked={isItemSelected}
                tabIndex={-1}
                selected={isItemSelected}
              >
                <TableCell>{drug.code}</TableCell>
                <TableCell title={drug.tradeName}>
                  <Box
                    sx={{
                      maxWidth: 200,
                      whiteSpace: 'nowrap',
                      textTransform: 'capitalize',
                      textOverflow: 'truncate',
                    }}
                  >
                    {drug.tradeName}
                  </Box>
                </TableCell>
                <TableCell align="right" padding="none">
                  {drug.strength}
                </TableCell>
                <TableCell align="right" sx={{ textTransform: 'uppercase' }}>
                  {drug.category}
                </TableCell>
                <TableCell align="right">{drug.form}</TableCell>
                <TableCell align="right">{drug.batchNumber}</TableCell>
                <TableCell align="center" padding="none">
                  {drug.quantity}
                </TableCell>
                <TableCell padding="none" align="right">
                  {drug.expiryDate}
                </TableCell>
                <TableCell align="right">
                  {formatAsMoney(drug.sellPrice)}
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default LabelTable;
