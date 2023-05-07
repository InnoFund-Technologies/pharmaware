import * as React from 'react';
import PropTypes from 'prop-types';
import {
  IconButton,
  InputBase,
  Menu,
  MenuItem,
  TableCell,
  TableRow,
  Typography,
  styled,
} from '@mui/material';
import DoneIcon from '@mui/icons-material/Done';
import SaveIcon from '@mui/icons-material/Save';
import constants from '../../redux/constants';
import { toCapitalize } from '../../common/Methods';


const StyledTableCell = styled(TableCell)(({ theme }) => ({
  border: `1px solid ${
    theme.palette.mode === 'light'
      ? 'rgb(224, 224, 224)'
      : 'rgba(81, 81, 81, 1)'
  }`,
}));
const BootstrapInput = styled(InputBase)(() => ({
  input: {
    display: 'block',
    width: '100%',
    padding: '0 0.75rem',
    fontSize: '1rem',
    color: 'inherit',
    height: 47,
    textAlign: 'center',
    backgroundColor: 'transparent',
    backgroundClip: 'padding-box',
  },
}));

const PettyCashRow = ({ handleModal, index, numRows }) => {
  const [disableCells, setDisableCells] = React.useState(false);
  const handleSave = (event) => {
    const row = event.target.closest('tr');
    const rowCells = Array.from(row.querySelectorAll('input'));
    const validCells = rowCells.filter((cell) => cell.value !== '');

    if (validCells.length !== 6) {
      handleModal({
        show: 'notification',
        open: true,
        severity: 'warning',
        message: 'Please fill out all fields!',
      });
    } else {
      validCells.forEach((cell) => cell.setAttribute('disabled', true));
      setDisableCells(true);
    }
  };
  const [anchorEl, setAnchorEl] = React.useState(null);
  const [activetender, setActiveTender] = React.useState('All');

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = (event) => {
    const tender = event.currentTarget.getAttribute('value');
    setActiveTender(tender);
    setAnchorEl(null);
  };

  return (
    <TableRow
      sx={{
        bgcolor: disableCells ? 'action.disabledBackground' : 'transparent',
      }}
    >
      {index > 1 ? undefined : (
        <StyledTableCell
          align="center"
          rowSpan={numRows}
          sx={{
            borderLeft: 0,
            borderBottom: 0,
            px: 2,
            verticalAlign: 'initial',
          }}
        >
          {new Date().toLocaleDateString('en-US')}
        </StyledTableCell>
      )}
      <StyledTableCell padding="none">
        <BootstrapInput
          disabled={disableCells}
          fullWidth
          aria-haspopup="true"
          sx={{ width: 110 }}
          value={toCapitalize(activetender)}
          {...(disableCells ? {} : { onClick: handleClick })}
        />
        <Menu
          anchorEl={anchorEl}
          open={Boolean(anchorEl)}
          autoFocus
          onClose={handleClose}
          id="menu-list-grow"
        >
          {constants.tenderOptions.map((tender) => (
            <MenuItem
              key={tender}
              disabled={disableCells}
              onClick={handleClose}
              sx={{ textTransform: 'uppercase' }}
              value={tender}
            >
              <Typography variant="body2"> {tender}</Typography>
            </MenuItem>
          ))}
        </Menu>
      </StyledTableCell>
      <StyledTableCell padding="checkbox" sx={{ width: '7rem' }}>
        <BootstrapInput
          disabled={disableCells}
          fullWidth
          type="number"
          data-purpose="table-row"
          data-description="petty-cash-voucher"
        />
      </StyledTableCell>
      <StyledTableCell padding="checkbox" sx={{ width: '20rem' }}>
        <BootstrapInput
          disabled={disableCells}
          fullWidth
          data-purpose="table-row"
          data-description="petty-cash-seller-name"
        />
      </StyledTableCell>
      <StyledTableCell padding="checkbox" sx={{ width: '24rem' }}>
        <BootstrapInput
          disabled={disableCells}
          fullWidth
          data-purpose="table-row"
          data-description="petty-cash-description"
        />
      </StyledTableCell>
      <StyledTableCell padding="checkbox" sx={{ width: '7rem' }}>
        <BootstrapInput
          disabled={disableCells}
          fullWidth
          data-purpose="table-row"
          data-description="petty-cash-deposite"
        />
      </StyledTableCell>
      <StyledTableCell padding="checkbox" sx={{ width: '7rem' }}>
        <BootstrapInput
          disabled={disableCells}
          fullWidth
          data-purpose="table-row"
          data-description="petty-cash-balance"
        />
      </StyledTableCell>
      <StyledTableCell
        padding="checkbox"
        sx={{ width: '5rem', borderRight: 'none' }}
        align="center"
      >
        {disableCells ? (
          <DoneIcon />
        ) : (
          <IconButton aria-label="save" size="small" onClick={handleSave}>
            <SaveIcon />
          </IconButton>
        )}
      </StyledTableCell>
    </TableRow>
  );
};

PettyCashRow.propTypes = {
  handleModal: PropTypes.func.isRequired,
  numRows: PropTypes.number.isRequired,
  index: PropTypes.number.isRequired,
};

export default PettyCashRow;
