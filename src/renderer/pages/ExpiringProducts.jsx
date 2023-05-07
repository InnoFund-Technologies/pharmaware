import * as React from 'react';
import PropTypes from 'prop-types';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import TableSortLabel from '@mui/material/TableSortLabel';
import Checkbox from '@mui/material/Checkbox';
import { useSelector } from 'react-redux';
import { visuallyHidden } from '@mui/utils';

import {
  Box,
  Button,
  ButtonGroup,
  Grid,
  List,
  ListItem,
  ListItemText,
} from '@mui/material';
import {
  AssignmentTurnedIn,
  Autorenew,
  PostAdd,
  Print,
} from '@mui/icons-material';
import NearExpRow from '../components/nearexp/NearExpRow';
import Section from '../containers/Section';
import { sortFunc } from '../common/Methods';
import Header from '../components/header/Header';
import AppPopover from '../components/elements/AppPopOver';
import { DataList } from '../common/CustomInput';

const headCells = [
  {
    id: 'name',
    numeric: false,
    disablePadding: true,
    label: 'Name',
  },
  { id: 'form', numeric: true, disablePadding: false, label: 'Form' },
  { id: 'batNum', numeric: true, disablePadding: false, label: 'Batch Number' },
  { id: 'orderDt', numeric: true, disablePadding: false, label: 'Order Date' },
  { id: 'expDt', numeric: true, disablePadding: false, label: 'Expiry Date' },
  { id: 'stock', numeric: true, disablePadding: false, label: 'Stock' },
  { id: 'action', numeric: true, disablePadding: false, label: 'Action' },
];

const EnhancedTableHead = (props) => {
  const {
    onSelectAllClick,
    order,
    orderBy,
    numSelected,
    rowCount,
    onRequestSort,
  } = props;
  const createSortHandler = (property) => (event) => {
    onRequestSort(event, property);
  };

  return (
    <TableHead>
      <TableRow>
        <TableCell padding="checkbox">
          <Checkbox
            indeterminate={numSelected > 0 && numSelected < rowCount}
            checked={rowCount > 0 && numSelected === rowCount}
            onChange={onSelectAllClick}
            inputProps={{ 'aria-label': 'select all desserts' }}
          />
        </TableCell>
        {headCells.map((headCell) => (
          <TableCell
            key={headCell.id}
            align={headCell.numeric ? 'right' : 'left'}
            padding={headCell.disablePadding ? 'none' : 'normal'}
            sortDirection={orderBy === headCell.id ? order : false}
          >
            <TableSortLabel
              active={orderBy === headCell.id}
              direction={orderBy === headCell.id ? order : 'asc'}
              onClick={createSortHandler(headCell.id)}
            >
              {headCell.label}
              {orderBy === headCell.id ? (
                <Box component="span" sx={visuallyHidden}>
                  {order === 'desc' ? 'sorted descending' : 'sorted ascending'}
                </Box>
              ) : null}
            </TableSortLabel>
          </TableCell>
        ))}
      </TableRow>
    </TableHead>
  );
};

EnhancedTableHead.propTypes = {
  numSelected: PropTypes.number.isRequired,
  onRequestSort: PropTypes.func.isRequired,
  onSelectAllClick: PropTypes.func.isRequired,
  order: PropTypes.oneOf(['asc', 'desc']).isRequired,
  orderBy: PropTypes.string.isRequired,
  rowCount: PropTypes.number.isRequired,
};

const ExpiringProducts = () => {
  const drugs = useSelector((state) => state.drugs);
  const [order, setOrder] = React.useState('asc');
  const [orderBy, setOrderBy] = React.useState('calories');
  const [selected, setSelected] = React.useState([]);
  const [popoverEl, setPopoverEl] = React.useState(null);
  const dense = false;
  const handleRequestSort = (_event, property) => {
    const isAsc = orderBy === property && order === 'asc';
    setOrder(isAsc ? 'desc' : 'asc');
    setOrderBy(property);
  };

  const handleSelectAllClick = (event) => {
    if (event.target.checked) {
      const newSelecteds = drugs.map((n) => n.id);
      setSelected(newSelecteds);
      return;
    }
    setSelected([]);
  };

  const handleClick = (id) => () => {
    const selectedIndex = selected.indexOf(id);
    let newSelected = [];

    if (selectedIndex === -1) {
      newSelected = newSelected.concat(selected, id);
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

  const handleExportClick = (event) => setPopoverEl(event.currentTarget);

  const isSelected = (id) => selected.indexOf(id) !== -1;

  return (
    <Section>
      <Header header="Near Expiry/Expired" searchFunc={() => undefined} />
      <Grid container spacing={2} py={2}>
        <Grid item xs={3} lg={2}>
          <DataList
            label="Show"
            variant="outlined"
            size="small"
            defaultValue="All Products"
            id="stock_show"
            options={['All Products', 'High Stock', 'Low Stock']}
          />
        </Grid>
        <Grid
          item
          xs={9}
          lg={10}
          container
          justifyContent="flex-end"
          alignItems="center"
        >
          <ButtonGroup variant="outlined">
            <Button startIcon={<Print />}>Print</Button>
            <AppPopover
              horizontalTrans="left"
              verticalTrans="top"
              handleClose={() => setPopoverEl(null)}
              anchorEl={popoverEl}
              trigger={
                <Button
                  variant="outlined"
                  sx={{ borderRadius: 0 }}
                  onClick={handleExportClick}
                  startIcon={<PostAdd />}
                >
                  Export
                </Button>
              }
            >
              {' '}
              <List component="div" disablePadding aria-label="filters">
                <ListItem button>
                  <ListItemText primary="PDF" />
                </ListItem>
                <ListItem button>
                  <ListItemText primary="CSV" />
                </ListItem>
                <ListItem button>
                  <ListItemText primary="Excel" />
                </ListItem>
              </List>
            </AppPopover>
            <Button startIcon={<AssignmentTurnedIn />}>Recieve stock</Button>
            <Button startIcon={<Autorenew />}>Cycle count</Button>
          </ButtonGroup>
        </Grid>
      </Grid>

      <TableContainer>
        <Table size={dense ? 'small' : 'medium'}>
          <EnhancedTableHead
            numSelected={selected.length}
            order={order}
            orderBy={orderBy}
            onSelectAllClick={handleSelectAllClick}
            onRequestSort={handleRequestSort}
            rowCount={drugs.length}
          />
          <TableBody>
            {sortFunc(drugs, order, orderBy)
              .filter((drug) => drug.qty <= 20)
              .map((drug, index) => {
                const isItemSelected = isSelected(drug.code);
                const labelId = `near-expiry-${index}`;

                return (
                  <NearExpRow
                    drug={drug}
                    key={labelId}
                    labelId={labelId}
                    handleClick={handleClick}
                    isItemSelected={isItemSelected}
                  />
                );
              })}
          </TableBody>
        </Table>
      </TableContainer>
    </Section>
  );
};

export default ExpiringProducts;
