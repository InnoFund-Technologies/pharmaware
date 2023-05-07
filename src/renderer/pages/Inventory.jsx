import React from 'react';
import PropTypes from 'prop-types';
import {
  DataGrid,
  getGridNumericOperators,
  GridToolbarDensitySelector,
  GridToolbarExport,
  GridToolbarFilterButton,
} from '@mui/x-data-grid';
import {
  Box,
  ButtonGroup,
  IconButton,
  Paper,
  TextField,
  SpeedDial,
} from '@mui/material';
import FilterAltOffIcon from '@mui/icons-material/FilterAltOff';
import ClearIcon from '@mui/icons-material/Clear';
import SearchIcon from '@mui/icons-material/Search';
import FilterAltIcon from '@mui/icons-material/FilterAlt';
import { useSelector } from 'react-redux';
import gridColDef from '../components/inventory/gridColDef';

const Inventory = () => {
  const [searchText, setSearchText] = React.useState('');
  const inv = useSelector((state) => state.drugs);
  const [inventory, setInventory] = React.useState(() => inv);
  const [showFilters, setShowFilters] = React.useState(true);
  const [sortModel, setSortModel] = React.useState([
    {
      field: 'tradeName',
      sort: 'asc',
    },
  ]);

  const escapeRegExp = (value) =>
    value.replace(/[-[\]{}()*+?.,\\^$|#\s]/g, '\\$&');

  const requestSearch = (searchValue) => {
    setSearchText(searchValue);
    const searchRegex = new RegExp(escapeRegExp(searchValue), 'i');
    const filteredRows = inv.filter((row) =>
      Object.keys(row).some((field) => searchRegex.test(row[field].toString()))
    );
    setInventory(filteredRows);
  };

  const columnsSpecs = () => {
    if (gridColDef.length > 0) {
      const visibleFields = gridColDef.map((n) => n.field);
      const mappedColumns = gridColDef.map((dataColumn) => {
        const mappedColumn = {
          ...dataColumn,
          hide: visibleFields.indexOf(dataColumn.field) === -1,
        };

        if (mappedColumn.field === 'qty') {
          mappedColumn.type = 'qty';
        }
        return mappedColumn;
      });
      return mappedColumns;
    }
    return [];
  };

  const qtyColType = {
    extendType: 'number',
    filterOperators: getGridNumericOperators()
      .filter(
        (operator) =>
          operator.value === '>' ||
          operator.value === '>=' ||
          operator.value === '<' ||
          operator.value === '<='
      )
      .map((operator) => operator),
  };

  // const handleKeypress = (event) => console.log(event.keyCode);
  // event.keyCode === 27 && !showFilters && setShowFilters(false)
  // React.useEffect(() => {
  //    window.addEventListener('keypress', () => console.log('event.keyCode'));
  //    return () => {
  //       window.removeEventListener('keypress', () => console.log('event.keyCode'));
  //    };
  // }, [handleKeypress]);

  const Toolbar = React.memo(({ value, onChange, clearSearch }) => (
    <Box
      sx={{
        p: 0.5,
        pb: 0,
        justifyContent: 'space-between',
        display: 'flex',
        alignItems: 'center',
        flexWrap: 'wrap',
        bgcolor: 'background.paper',
      }}
    >
      <Box sx={{ p: 1, display: 'flex', alignItems: 'center' }}>
        <ButtonGroup variant="text">
          <GridToolbarFilterButton sx={{ px: 2 }} />
          <GridToolbarDensitySelector sx={{ px: 2 }} />
          <GridToolbarExport
            sx={{ px: 2 }}
            csvOptions={{
              fields: ['code', 'tradeName', 'str', 'form', 'suppQty'],
            }}
          />
        </ButtonGroup>
        <IconButton sx={{ ml: 3 }} onClick={() => setShowFilters(false)}>
          <FilterAltOffIcon />
        </IconButton>
      </Box>
      <TextField
        variant="outlined"
        value={value}
        size="small"
        onChange={onChange}
        placeholder="Search…"
        InputProps={{
          startAdornment: <SearchIcon fontSize="small" sx={{ mr: 1.5 }} />,
          endAdornment: (
            <IconButton
              title="Clear"
              aria-label="Clear"
              size="small"
              style={{ visibility: value ? 'visible' : 'hidden' }}
              onClick={clearSearch}
            >
              <ClearIcon fontSize="small" />
            </IconButton>
          ),
        }}
        sx={{
          width: {
            xs: 1,
            sm: 'auto',
          },
          m: (theme) => theme.spacing(1, 0.5, 1.5),
          '& .MuiInput-underline:before': {
            borderBottom: 1,
            borderColor: 'divider',
          },
        }}
      />
    </Box>
  ));
  Toolbar.propTypes = {
    value: PropTypes.string.isRequired,
    onChange: PropTypes.func.isRequired,
    clearSearch: PropTypes.func.isRequired,
  };

  return (
    <Paper
      sx={{
        position: 'fixed',
        transform: 'translateZ(0px)',
        flexGrow: 1,
        right: 0,
        left: 0,
        bottom: 0,
        top: showFilters ? 85 : 20,
        transition: (theme) =>
          theme.transitions.create('top', {
            easing: theme.transitions.easing.sharp,
            duration:
              theme.transitions.duration[
                showFilters ? 'enteringScreen' : 'leavingScreen'
              ],
          }),

        '& .drug-category': {
          textTransform: 'uppercase',
        },
        '& .drug-dsgInitials': {
          textTransform: 'lowercase',
        },
        '& .drug-str': {
          textTransform: 'uppercase',
        },
      }}
    >
      <DataGrid
        sortModel={sortModel}
        sx={{ border: 'none', borderRadius: 0 }}
        components={{ Toolbar }}
        columnTypes={{ qty: qtyColType }}
        checkboxSelection
        onSortModelChange={(model) => setSortModel(model)}
        rows={inventory}
        hideFooter
        columns={columnsSpecs()}
        componentsProps={{
          toolbar: {
            value: searchText,
            onChange: (event) => requestSearch(event.target.value),
            clearSearch: () => requestSearch(''),
          },
        }}
      />
      {!showFilters && (
        <SpeedDial
          onClick={() => {
            setShowFilters(true);
          }}
          ariaLabel="show filters"
          sx={{ position: 'absolute', bottom: 20, right: 20 }}
          icon={<FilterAltIcon />}
        />
      )}
    </Paper>
  );
};

export default Inventory;
