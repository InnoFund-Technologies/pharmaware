import * as React from 'react';
import {useMemo} from 'react';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell, {TableCellProps} from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import {TableComponents, TableVirtuoso} from 'react-virtuoso';
import {
   Box,
   Checkbox,
   Divider,
   List,
   ListItem,
   ListItemButton,
   ListItemIcon,
   ListItemText,
   Popover,
   TableSortLabel,
   Typography
} from "@mui/material";
import MoreVertIcon from '@mui/icons-material/MoreVert';
import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff';
import IconButton from '@mui/material/IconButton';
import {visuallyHidden} from '@mui/utils';

export interface GridColDef<T> {
   field: keyof T | string;
   headerName: string;
   renderCell?: (cell: T) => React.ReactNode;
   valueFormatter?: (cell: T) => string;
   valueGetter?: (cell: T) => React.ReactNode | undefined;
   renderHeader?: (header: GridColDef<T>) => React.ReactNode;
   width?: number;
   minWidth?: number;
   maxWidth?: number;
   headerAlign?: 'right' | 'center' | 'left';
   resizable?: boolean;
   type?: 'number' | 'string' | 'boolean' | 'date';
   colSpan?: number;
   hideable?: boolean;
   sx?: TableCellProps['sx']
}

type Order = 'asc' | 'desc';

const VirtuosoTableComponents: TableComponents<any> = {
   Scroller: React.forwardRef<HTMLDivElement>((props, ref) => (
      <TableContainer {...props} ref={ref}/>
   )),
   Table: (props) => (
      <Table {...props} sx={{borderCollapse: 'collapse', tableLayout: 'fixed'}}/>
   ),
   TableHead: React.forwardRef<HTMLTableSectionElement>((props, ref) => (
      <TableHead {...props} ref={ref}/>
   )),
   TableRow: React.forwardRef((props: any, ref) => {
      return (
         <TableRow
            selected={props.context.isRowSelected(props.item.id)}
            {...props}
            hover
            ref={ref}
            className={`virtuoso-row ${props.className || ''}`}/>
      )
   }),
   TableBody: React.forwardRef<HTMLTableSectionElement>((props, ref) => (
      <TableBody {...props} ref={ref}/>
   )),
};

interface EnhancedTableCellProps<T> {
   onRequestSort: (event: React.MouseEvent<unknown>, property: keyof T) => void;
   order: Order;
   orderBy: keyof T;
   column: GridColDef<T>
}

function EnhancedTableCell<T>(props: EnhancedTableCellProps<T>) {
   const {column, order, orderBy, onRequestSort} = props;
   const [anchorEl, setAnchorEl] = React.useState<HTMLButtonElement | null>(null);
   const [isOpen, setIsOpen] = React.useState(false);
   const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
      setAnchorEl(event.currentTarget);
   };

   const handleClose = () => {
      setAnchorEl(null);
      setTimeout(() => setIsOpen(false), 300)
   };

   const open = Boolean(anchorEl);
   const id = open ? 'simple-popover' : undefined;

   const createSortHandler =
      (property: keyof T) => (event: React.MouseEvent<unknown>) => {
         onRequestSort(event, property);
      };

   return (
      <>
         <TableCell
            key={column.field as string}
            variant="head"
            align={column.headerAlign ?? 'left'}
            colSpan={column.colSpan ?? 1}
            sx={{
               fontWeight: 'bold',
               bgcolor: 'background.default',
               width: column.width,
               minWidth: column.minWidth,
               maxWidth: column.maxWidth,
            }}
            onMouseEnter={() => setIsOpen(true)}
            onMouseLeave={() => setIsOpen(false)}
         >
            <Box component="div" sx={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
               <TableSortLabel
                  active={orderBy === column.field}
                  direction={orderBy === column.field ? order : 'asc'}
                  onClick={createSortHandler(column.field as keyof T)}
               >
                  <Typography sx={{display: 'inline-block', width: '100%'}} noWrap>
                     {column.renderHeader ? column.renderHeader(column) : column.headerName}
                  </Typography>
                  {orderBy === column.field ? (
                     <Box component="span" sx={visuallyHidden}>
                        {order === 'desc' ? 'sorted descending' : 'sorted ascending'}
                     </Box>
                  ) : null}
               </TableSortLabel>

               <IconButton
                  sx={{
                     visibility: isOpen ? 'visible' : 'hidden',
                  }}
                  size="small" onClick={handleClick}>
                  <MoreVertIcon fontSize="small"/>
               </IconButton>
               <Popover
                  id={id}
                  open={open}
                  anchorEl={anchorEl}
                  slotProps={{
                     paper: {
                        elevation: 0
                     }
                  }}
                  onClose={handleClose}
                  anchorOrigin={{
                     vertical: 'bottom',
                     horizontal: 'right',
                  }}
                  transformOrigin={{
                     vertical: 'top',
                     horizontal: 'right',
                  }}
               >
                  <List>
                     <ListItem disablePadding>
                        <ListItemButton>
                           <ListItemIcon>
                              <ArrowUpwardIcon fontSize="small"/>
                           </ListItemIcon>
                           <ListItemText primary="Sort by ASC"/>
                        </ListItemButton>
                     </ListItem>
                     <ListItem disablePadding>
                        <ListItemButton>
                           <ListItemIcon>
                              <ArrowDownwardIcon fontSize="small"/>
                           </ListItemIcon>
                           <ListItemText primary="Sort by DESC"/>
                        </ListItemButton>
                     </ListItem>
                     <Divider/>
                     <ListItem disablePadding>
                        <ListItemButton>
                           <ListItemIcon>
                              <VisibilityOffIcon fontSize="small"/>
                           </ListItemIcon>
                           <ListItemText primary="Hide column"/>
                        </ListItemButton>
                     </ListItem>
                  </List>
               </Popover>
            </Box>
         </TableCell>
      </>
   )
}

interface TableHeadProps<T> {
   onSelectAllClick: (event: React.ChangeEvent<HTMLInputElement>) => void;
   onRequestSort: (event: React.MouseEvent<unknown>, property: keyof T) => void;
   columns: GridColDef<T>[],
   rowCount: number,
   numSelected: number,
   order: Order;
   orderBy: keyof T;
}

function EnhancedTableHead<T>(props: TableHeadProps<T>): React.ReactNode {
   const {onSelectAllClick, columns, rowCount, numSelected, onRequestSort, orderBy, order} = props;
   return (
      <TableRow>
         <TableCell padding="checkbox" sx={{bgcolor: 'background.default'}}>
            <Checkbox
               color="primary"
               indeterminate={numSelected > 0 && numSelected < rowCount}
               checked={rowCount > 0 && numSelected === rowCount}
               onChange={onSelectAllClick}

            />
         </TableCell>
         {columns.map((column) => (
            <EnhancedTableCell onRequestSort={onRequestSort} column={column} order={order} orderBy={orderBy}/>
         ))}
      </TableRow>
   );
}

function descendingComparator<T>(a: T, b: T, orderBy: keyof T) {
   if (b[orderBy] < a[orderBy]) {
      return -1;
   }
   if (b[orderBy] > a[orderBy]) {
      return 1;
   }
   return 0;
}


function getComparator<Key extends string | number | symbol>(
   order: Order,
   orderBy: Key,
): (
   a: { [key in Key]: unknown },
   b: { [key in Key]: unknown },
) => number {
   return order === 'desc'
      ? (a, b) => descendingComparator(a, b, orderBy)
      : (a, b) => -descendingComparator(a, b, orderBy);
}

function renderCellValue<T>(row: T, column: GridColDef<T>): React.ReactNode {
   // Use custom render function if provided
   if (column.renderCell) {
      return column.renderCell(row);
   }

   // Use valueGetter if provided
   if (column.valueGetter) {
      return column.valueGetter(row);
   }

   // Use valueFormatter if provided
   if (column.valueFormatter) {
      return column.valueFormatter(row);
   }

   // Handle different data types
   const value = row[column.field as keyof T];

   if (value === null || value === undefined) {
      return '';
   }

   if (column.type === 'boolean') {
      return String(value);
   }

   if (column.type === 'date' && value instanceof Date) {
      return value.toLocaleDateString();
   }

   // Default rendering
   return String(value);
}

interface EnhancedTableRowProps<T> {
   row: T;
   columns: GridColDef<T>[]
   isRowSelected: boolean;
   onRowClick: (id: number) => void;
}

function EnhancedTableRow<T extends { id: number }>(props: EnhancedTableRowProps<T>) {
   const {isRowSelected, columns, row, onRowClick} = props;
   return (
      <React.Fragment key={row.id}>
         <TableCell padding="checkbox">
            <Checkbox
               color="primary"
               onClick={() => onRowClick(row.id)}
               checked={isRowSelected}
            />
         </TableCell>
         {columns.map((column) => (
            <TableCell
               key={column.field as string}
               align={column?.headerAlign ?? 'left'}
               sx={column?.sx}
            >
               {renderCellValue(row, column)}
            </TableCell>
         ))}
      </React.Fragment>
   );
}

// interface TablePaginationActionsProps {
//    count: number;
//    page: number;
//    rowsPerPage: number;
//    onPageChange: (
//       event: React.MouseEvent<HTMLButtonElement>,
//       newPage: number,
//    ) => void;
// }

// function TablePaginationActions(props: TablePaginationActionsProps) {
//    const theme = useTheme();
//    const {count, page, rowsPerPage, onPageChange} = props;
//
//    const handleFirstPageButtonClick = (
//       event: React.MouseEvent<HTMLButtonElement>,
//    ) => {
//       onPageChange(event, 0);
//    };
//
//    const handleBackButtonClick = (event: React.MouseEvent<HTMLButtonElement>) => {
//       onPageChange(event, page - 1);
//    };
//
//    const handleNextButtonClick = (event: React.MouseEvent<HTMLButtonElement>) => {
//       onPageChange(event, page + 1);
//    };
//
//    const handleLastPageButtonClick = (event: React.MouseEvent<HTMLButtonElement>) => {
//       onPageChange(event, Math.max(0, Math.ceil(count / rowsPerPage) - 1));
//    };
//
//    return (
//       <Box sx={{flexShrink: 0, ml: 2.5}}>
//          <IconButton
//             onClick={handleFirstPageButtonClick}
//             disabled={page === 0}
//             aria-label="first page"
//          >
//             {theme.direction === 'rtl' ? <LastPageIcon/> : <FirstPageIcon/>}
//          </IconButton>
//          <IconButton
//             onClick={handleBackButtonClick}
//             disabled={page === 0}
//             aria-label="previous page"
//          >
//             {theme.direction === 'rtl' ? <KeyboardArrowRight/> : <KeyboardArrowLeft/>}
//          </IconButton>
//          <IconButton
//             onClick={handleNextButtonClick}
//             disabled={page >= Math.ceil(count / rowsPerPage) - 1}
//             aria-label="next page"
//          >
//             {theme.direction === 'rtl' ? <KeyboardArrowLeft/> : <KeyboardArrowRight/>}
//          </IconButton>
//          <IconButton
//             onClick={handleLastPageButtonClick}
//             disabled={page >= Math.ceil(count / rowsPerPage) - 1}
//             aria-label="last page"
//          >
//             {theme.direction === 'rtl' ? <FirstPageIcon/> : <LastPageIcon/>}
//          </IconButton>
//       </Box>
//    );
// }

interface DataGridProps<T> {
   rows: T[];
   loading: boolean;
   columns: GridColDef<T>[];
   onRowDoubleClick?: (row: T) => void;
   onRowClick?: (row: T) => void;
}

export default function DataGrid<T extends { id: number }>(props: DataGridProps<T>) {
   const {columns, rows, onRowDoubleClick, onRowClick} = props;
   const [order, setOrder] = React.useState<Order>('asc');
   const [orderBy, setOrderBy] = React.useState<keyof T>('id');
   const [selected, setSelected] = React.useState<readonly number[]>([]);
   // const [page, setPage] = React.useState(1);
   // const [rowsPerPage, setRowsPerPage] = React.useState(12);
   const rowCount = useMemo(() => rows.length, [rows])
   // const columnCount = useMemo(() => columns.length + 1, [columns])

   // Handle double click on row
   const handleRowDoubleClick = React.useCallback((index: number) => {
      const row = rows[index];
      if (row) {
         onRowDoubleClick?.(row);
      }
   }, [rows, onRowDoubleClick]);

   // Handle single click on row
   const handleRowClick = React.useCallback((index: number) => {
      const row = rows[index];
      if (row) {
         onRowClick?.(row);
      }
   }, [rows, onRowClick]);

   // Find the row index from a DOM event
   const findRowIndex = React.useCallback((event: React.MouseEvent | MouseEvent): number => {
      const targetRow = (event.target as HTMLElement).closest('.virtuoso-row');
      if (targetRow) {
         return Array.from(targetRow.parentElement?.children || []).indexOf(targetRow);
      }
      return -1;
   }, []);

   const handleRequestSort = (
      event: React.MouseEvent<unknown>,
      property: keyof T,
   ) => {
      const isAsc = orderBy === property && order === 'asc';
      setOrder(isAsc ? 'desc' : 'asc');
      setOrderBy(property);
   };

   const handleCheckboxClick = (id: number) => {
      const selectedIndex = selected.indexOf(id);
      let newSelected: readonly number[] = [];

      if (selectedIndex === -1) {
         newSelected = newSelected.concat(selected, id);
      } else if (selectedIndex === 0) {
         newSelected = newSelected.concat(selected.slice(1));
      } else if (selectedIndex === selected.length - 1) {
         newSelected = newSelected.concat(selected.slice(0, -1));
      } else if (selectedIndex > 0) {
         newSelected = newSelected.concat(
            selected.slice(0, selectedIndex),
            selected.slice(selectedIndex + 1),
         );
      }
      setSelected(newSelected);
   };


   const handleSelectAllClick = (event: React.ChangeEvent<HTMLInputElement>) => {
      if (event.target.checked) {
         const newSelected = rows.map((n) => n.id);
         setSelected(newSelected);
         return;
      }
      setSelected([]);
   };

   // const emptyRows = rowsPerPage - Math.min(rowsPerPage, rowCount - page * rowsPerPage);
   //
   // const handleChangePage = (_: unknown, newPage: number,) => {
   //    setPage(newPage);
   // };
   //
   // const handleChangeRowsPerPage = (
   //    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
   // ) => {
   //    const numRows = parseInt(event.target.value, 10)
   //    if (numRows === -1) {
   //       setRowsPerPage(rowCount);
   //    } else {
   //       setRowsPerPage(numRows);
   //    }
   //    setPage(0);
   // };

   const visibleRows = React.useMemo(
      () =>
         [...rows]
            .sort(getComparator(order, orderBy)),
      // .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage),
      [rows, order, orderBy],
   );

   return (
      <TableVirtuoso
         data={visibleRows}
         components={VirtuosoTableComponents}
         fixedHeaderContent={() => EnhancedTableHead({
            columns,
            orderBy,
            order,
            onSelectAllClick: handleSelectAllClick,
            onRequestSort: handleRequestSort,
            rowCount,
            numSelected: selected.length
         })}
         context={{
            isRowSelected: (id: number) => selected.includes(id)
         }}
         // fixedFooterContent={() => (
         //    <>
         //       {emptyRows > 0 && (
         //          <TableRow style={{height: 55 * emptyRows}}>
         //             <TableCell colSpan={columnCount}/>
         //          </TableRow>
         //       )}
         //
         //       <TableRow>
         //          <TablePagination
         //             rowsPerPageOptions={[12, 100, {label: 'All', value: rowCount}]}
         //             count={rowCount}
         //             rowsPerPage={rowsPerPage}
         //             page={page}
         //             slotProps={{
         //                root: {
         //                   sx: {
         //                      bgcolor: 'background.tile'
         //                   }
         //                }
         //             }}
         //             colSpan={columnCount}
         //             onPageChange={handleChangePage}
         //             onRowsPerPageChange={handleChangeRowsPerPage}
         //             ActionsComponent={TablePaginationActions}
         //          />
         //       </TableRow>
         //    </>
         // )}
         itemContent={(_, row) => EnhancedTableRow({
            row,
            columns,
            isRowSelected: selected.includes(row.id),
            onRowClick: handleCheckboxClick
         })}
         overscan={10}
         onClick={(e) => {
            const index = findRowIndex(e);
            if (index >= 0) {
               handleRowClick(index);
            }
         }}
         onDoubleClick={(e) => {
            const index = findRowIndex(e);
            if (index >= 0) {
               handleRowDoubleClick(index);
            }
         }}
      />
   );
}