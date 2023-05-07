import * as React from 'react';
import { Add, AddToQueue, MoreVert, Print, SaveAlt } from '@mui/icons-material';
import { visuallyHidden } from '@mui/utils';

import {
  Box,
  Button,
  ButtonGroup,
  Grid,
  IconButton,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  ListSubheader,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TableSortLabel,
} from '@mui/material';
import { useSelector } from 'react-redux';
import { sortFunc } from '../common/Methods';
import preferences from '../json/preferences.json';
import AppPopover from '../components/elements/AppPopOver';
import { CheckBox, DataList, SwitchButton } from '../common/CustomInput';
import StockDrugRow from '../components/stock/StockDrugRow';
import { useDisplay } from '../context/DisplayProvider';

const headCells = [
  {
    id: 'id',
    className: 'pl-4',
    align: 'left',
    label: 'Code',
    pad: false,
    sort: false,
  },
  {
    id: 'tradename',
    className: '',
    align: 'left',
    label: 'TradeName',
    pad: false,
    sort: false,
  },
  {
    id: 'str',
    className: '',
    align: 'right',
    label: 'Strength',
    pad: true,
    sort: false,
  },

  {
    id: 'cat',
    className: '',
    align: 'right',
    label: 'Cate',
    pad: false,
    sort: false,
  },
  {
    id: 'form',
    className: '',
    align: 'right',
    label: 'Form',
    pad: false,
    sort: false,
  },
  {
    id: 'batNum',
    className: '',
    align: 'right',
    label: 'BatchNum',
    pad: false,
    sort: false,
  },
  {
    id: 'qty',
    className: '',
    align: 'center',
    label: 'Qty',
    pad: true,
    sort: true,
  },
  {
    id: 'orderDt',
    className: '',
    align: 'center',
    label: 'OrderDate',
    pad: true,
    sort: true,
  },
  {
    id: 'expDt',
    className: '',
    align: 'right',
    label: 'ExpDate',
    pad: true,
    sort: true,
  },
  {
    id: 'sellPrice',
    className: '',
    align: 'right',
    label: 'Price',
    pad: false,
    sort: false,
  },
  {
    id: 'action',
    className: '',
    align: 'center',
    label: 'Actions',
    pad: true,
    sort: false,
  },
];

const DrugsTable = () => {
  const [order, setOrder] = React.useState('asc');
  const [orderBy, setOrderBy] = React.useState('calories');
  const [selected, setSelected] = React.useState([]);
  const [tableAnchorEl, setTableAnchorEl] = React.useState(null);
  const [popoverEl, setPopoverEl] = React.useState(null);
  const [switchBtns, setSwitchBtns] = React.useState({});
  const { drugs } = useSelector((state) => state);
  const { handleModal } = useDisplay();
  const dense = preferences.densePadding;

  React.useEffect(() => {
    if (!JSON.parse(localStorage.getItem('switchBtns'))) {
      localStorage.setItem(
        'switchBtns',
        JSON.stringify({
          checkbox: false,
        })
      );
    }
    const switchBtnsState = JSON.parse(localStorage.getItem('switchBtns'));

    setSwitchBtns(switchBtnsState);
  }, []);

  const handleRequestSort = (property) => () => {
    const isAsc = orderBy === property && order === 'asc';
    setOrder(isAsc ? 'desc' : 'asc');
    setOrderBy(property);
  };
  const handleExportClick = (event) => setPopoverEl(event.currentTarget);
  const handleMoreVertClick = (event) => setTableAnchorEl(event.currentTarget);

  const handleSelectAllClick = (event) => {
    if (event.target.checked) {
      const newSelecteds = drugs.map((n) => n.code);
      setSelected(newSelecteds);
      return;
    }
    setSelected([]);
  };

  const handleSwichChange = (event) => {
    setSwitchBtns({
      ...switchBtns,
      [event.target.name]: event.target.checked,
    });
    localStorage.setItem(
      'switchBtns',
      JSON.stringify({
        checkbox: event.target.checked,
      })
    );
  };

  const handleClick = (_event, name) => {
    const selectedIndex = selected.indexOf(name);
    let newSelected = [];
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

    return switchBtns.checkbox ? setSelected(newSelected) : undefined;
  };

  const isSelected = (name) => selected.indexOf(name) !== -1;

  const emptyRows = 9 - Math.min(9, drugs.length - 1 * 9);

  return (
    <div>
      <Grid
        container
        justifyContent="space-between"
        alignItems="center"
        spacing={2}
      >
        <Grid item xs={3} lg={2}>
          <DataList
            label="Show"
            variant="outlined"
            size="small"
            defaultValue="All Products"
            id="stock_show"
            options={[
              'All Products',
              'Out of Stock',
              'Low Products',
              'In Stock',
            ]}
          />
        </Grid>
        <Grid
          item
          xs={9}
          lg={10}
          container
          justifyContent="space-between"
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
                  startIcon={<SaveAlt />}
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
            <Button disabled={!switchBtns.checkbox} startIcon={<AddToQueue />}>
              Dispense
            </Button>
            <Button startIcon={<Add />}>New Stock</Button>
          </ButtonGroup>

          <AppPopover
            handleClose={() => setTableAnchorEl(null)}
            horizontalTrans="right"
            verticalTrans="top"
            anchorEl={tableAnchorEl}
            trigger={
              <IconButton
                onClick={handleMoreVertClick}
                aria-label="Table show columns"
                className="mr-2 ml-3"
              >
                <MoreVert />
              </IconButton>
            }
          >
            <List component="div" disablePadding aria-label="filters">
              <ListSubheader>Colunms</ListSubheader>
              <ListItem>
                <ListItemIcon>
                  <SwitchButton
                    checked={switchBtns.checkbox}
                    onChange={handleSwichChange}
                    name="checkbox"
                    label="Checkbox"
                  />
                </ListItemIcon>
              </ListItem>
            </List>
          </AppPopover>
        </Grid>
      </Grid>
      <TableContainer>
        <Table
          sx={{ minWidth: 720 }}
          size={dense ? 'small' : 'medium'}
          id="app_drug_list"
          aria-labelledby="drugs table"
          aria-label="Drugs Table"
        >
          <TableHead>
            <TableRow>
              <TableCell
                sx={{
                  display: switchBtns.checkbox ? 'table-cell' : 'none',
                  paddingTop: 0,
                  paddingBottom: 0,
                }}
                align="left"
              >
                <CheckBox
                  indeterminate={
                    selected.length > 0 && selected.length < drugs.length
                  }
                  checked={drugs.length > 0 && selected.length === drugs.length}
                  onChange={handleSelectAllClick}
                  inputProps={{ 'aria-label': 'select all drugs' }}
                />
              </TableCell>
              {headCells.map((headCell) => (
                <TableCell
                  key={headCell.id}
                  align={headCell.align}
                  className={headCell.className}
                  padding={headCell.pad ? 'none' : 'normal'}
                  sortDirection={orderBy === headCell.id ? order : false}
                >
                  {headCell.sort ? (
                    <TableSortLabel
                      active={orderBy === headCell.id}
                      direction={orderBy === headCell.id ? order : 'asc'}
                      onClick={handleRequestSort(headCell.id)}
                    >
                      {headCell.label}
                      {orderBy === headCell.id ? (
                        <Box sx={{ visuallyHidden }}>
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
              ))}
            </TableRow>
          </TableHead>

          <TableBody>
            {sortFunc(drugs, order, orderBy).map((drug, index) => {
              const isItemSelected = isSelected(drug.code);
              const labelId = `drugstable-checkbox-${index}`;
              return (
                <StockDrugRow
                  key={labelId}
                  handleModal={handleModal}
                  handleClick={handleClick}
                  labelId={labelId}
                  sx={{
                    display: switchBtns.checkbox ? 'table-cell' : 'none',
                    paddingTop: 0,
                    paddingBottom: 0,
                  }}
                  isItemSelected={isItemSelected}
                  drug={drug}
                />
              );
            })}
            {emptyRows > 0 && (
              <TableRow style={{ height: (dense ? 33 : 53) * emptyRows }}>
                <TableCell colSpan={6} />
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </div>
  );
};

export default DrugsTable;
