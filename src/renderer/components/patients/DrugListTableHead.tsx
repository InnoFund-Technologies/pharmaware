import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Checkbox from '@mui/material/Checkbox';
import TableSortLabel from '@mui/material/TableSortLabel';
import { visuallyHidden } from '@mui/utils';
import { Box } from '@mui/material';
import {IDrug} from "@renderer/interface";
import React from "react";

interface HeadCells {
  id: keyof IDrug;
  label: string;
  align?: 'left' | 'center' | 'right';
  hasSort?: boolean;
}

const headCells: readonly HeadCells[] = [
  {
    id: 'tradeName',
    align: 'left',
    label: 'TradeName',
    hasSort: false,
  },
  {
    id: 'form',
    align: 'right',
    label: 'Form',
    hasSort: false,
  },
  {
    id: 'dosageInitials',
    align: 'left',
    label: 'Dosage',
    hasSort: false,
  },

  {
    id: 'quantity',
    align: 'center',
    label: 'Qty',
    hasSort: true,
  },
  {
    id: 'sellPrice',
    align: 'right',
    label: 'Price',
    hasSort: false,
  },
];

interface ListTableHeadProps {
  handleRequestSort: (property: keyof IDrug) => void;
  handleSelectAllClick: (event: React.ChangeEvent<HTMLInputElement>) => void;
  maxLength: number;
  order: 'asc' | 'desc';
  orderBy: string;
  selectedLen: number;
  columns: string | string[];
}

const ListTableHead = ({
  handleRequestSort,
  order,
  orderBy,
  selectedLen,
  handleSelectAllClick,
  maxLength,
}: ListTableHeadProps) => {
  return (
    <TableHead>
      <TableRow>
        <TableCell padding="checkbox" align="left">
          <Checkbox
            indeterminate={selectedLen > 0 && selectedLen < maxLength}
            checked={maxLength > 0 && selectedLen === maxLength}
            onChange={handleSelectAllClick}
            inputProps={{ 'aria-label': 'select all drugs' }}
          />
        </TableCell>
        <TableCell>Date</TableCell>
        {headCells.map((headCell, index) => {
          const key = `headCell-${headCell.id}-${index}`;
          return (
            <TableCell
              key={key}
              align={headCell.align}
              sortDirection={orderBy === headCell.id ? order : false}
            >
              {headCell.hasSort ? (
                <TableSortLabel
                  active={orderBy === headCell.id}
                  direction={orderBy === headCell.id ? order : 'asc'}
                  onClick={() => handleRequestSort(headCell.id)}
                >
                  {headCell.label}
                  {orderBy === headCell.id ? (
                    <Box component="span" sx={visuallyHidden}>
                      {order === 'desc'
                        ? 'sorted descending'
                        : 'sorted ascending'}
                    </Box>
                  ) : null}
                </TableSortLabel>
              ) : (
                headCell.label
              )}
            </TableCell>
          );
        })}
      </TableRow>
    </TableHead>
  );
};

export default ListTableHead;
