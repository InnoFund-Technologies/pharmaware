import * as React from 'react';
import PropTypes from 'prop-types';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Checkbox from '@mui/material/Checkbox';
import TableSortLabel from '@mui/material/TableSortLabel';
import { visuallyHidden } from '@mui/utils';

const ListTableHead = ({
   handleRequestSort,
   order,
   orderBy,
   selectedLen,
   handleSelectAllClick,
   maxLength,
}) => {
   const cols = [
      {
         id: 'date',
         align: 'left',
         label: 'Date',
         sort: false,
      },
      {
         id: 'tradeName',
         align: 'left',
         label: 'TradeName',
         sort: false,
      },
      {
         id: 'form',
         align: 'right',
         label: 'Form',
         sort: false,
      },
      {
         id: 'dsgInitials',
         align: 'left',
         label: 'Dosage',
         sort: false,
      },

      {
         id: 'qty',
         align: 'center',
         label: 'Qty',
         sort: false,
      },

      {
         id: 'sellPrice',
         align: 'right',
         label: 'Price',
         sort: false,
      },
   ];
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
            {cols.map((col, index) => {
               const key = `col-${col.id}-${index}`;
               return (
                  <TableCell
                     key={key}
                     align={col.align}
                     sortDirection={orderBy === col.id ? order : false}
                  >
                     {col.sort ? (
                        <TableSortLabel
                           active={orderBy === col.id}
                           direction={orderBy === col.id ? order : 'asc'}
                           onClick={handleRequestSort(col.id)}
                        >
                           {col.label}
                           {orderBy === col.id ? (
                              <span sx={visuallyHidden}>
                                 {order === 'desc'
                                    ? 'sorted descending'
                                    : 'sorted ascending'}
                              </span>
                           ) : null}
                        </TableSortLabel>
                     ) : (
                        col.label
                     )}
                  </TableCell>
               );
            })}
            <TableCell align="center" padding="normal">
               Action
            </TableCell>
         </TableRow>
      </TableHead>
   );
};

ListTableHead.propTypes = {
   handleRequestSort: PropTypes.func.isRequired,
   handleSelectAllClick: PropTypes.func.isRequired,
   order: PropTypes.oneOf(['asc', 'desc']).isRequired,
   orderBy: PropTypes.string.isRequired,
   maxLength: PropTypes.number.isRequired,
   selectedLen: PropTypes.number.isRequired,
};

export default ListTableHead;
