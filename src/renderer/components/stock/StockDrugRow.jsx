/* eslint-disable react/jsx-props-no-spreading */
import * as React from 'react';
import PropTypes from 'prop-types';
import {
  Box,
  IconButton,
  Popover,
  styled,
  TableCell,
  TableRow,
} from '@mui/material';
import { Delete, Edit, MoreHoriz } from '@mui/icons-material';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import { CheckBox } from '../../common/CustomInput';
import { formatAsMoney, sliceText } from '../../common/Methods';

const StockDrugRow = (props) => {
  const [anchorEl, setAnchorEl] = React.useState(null);
  const {
    isItemSelected,
    className,
    handleClick,
    handleModal,
    drug,
    labelId,
    ...other
  } = props;
  const toggleElements = (event) => setAnchorEl(event.currentTarget);

  return (
    <TableRow
      hover
      role="checkbox"
      onClick={(event) => handleClick(event, drug.code)}
      {...other}
      // className={ ? 'disabled-dispense' : ''}
      aria-checked={isItemSelected}
      tabIndex={-1}
      selected={isItemSelected}
    >
      <TableCell className={className} align="left">
        <CheckBox
          checked={isItemSelected}
          disabled={drug.negDispense}
          inputProps={{ 'aria-labelledby': labelId }}
        />
      </TableCell>
      <TableCell align="left">{drug.code}</TableCell>
      <TableCell
        align="left"
        sx={{ textTransform: 'capitalize' }}
        title={drug.tradeName}
      >
        {sliceText(drug.tradeName, 20)}
      </TableCell>
      <TableCell align="right" padding="none">
        {drug.str}
      </TableCell>
      <TableCell align="right" className="text-uppercase">
        {drug.cat.toUpperCase()}
      </TableCell>
      <TableCell align="right">{drug.form}</TableCell>
      <TableCell align="right">{drug.batNum}</TableCell>
      <TableCell align="center" padding="none">
        {drug.qty}
      </TableCell>
      <TableCell align="center" padding="none">
        {drug.orderDt}
      </TableCell>
      <TableCell padding="none" align="right">
        {drug.expDt}
      </TableCell>
      <TableCell align="right">{formatAsMoney(drug.sellPrice)}</TableCell>
      <TableCell className="text-center" padding="none" align="center">
        <IconButton aria-label="settings" size="small" onClick={toggleElements}>
          <MoreHoriz />
        </IconButton>{' '}
        <Popover
          id="stock Poper"
          open={Boolean(anchorEl)}
          anchorEl={anchorEl}
          onClose={() => setAnchorEl(null)}
          anchorOrigin={{
            vertical: 'bottom',
            horizontal: 'center',
          }}
          transformOrigin={{
            vertical: 'top',
            horizontal: 'center',
          }}
        >
          <Box
            display="flex"
            p={1}
            justifyContent="space-around"
            alignItems="center"
            minWidth={80}
          >
            <Box>
              <IconButton size="small">
                <InfoOutlinedIcon />
              </IconButton>
            </Box>
            <Box>
              <IconButton size="small">
                <Edit />
              </IconButton>
            </Box>
            <Box>
              <IconButton
                onClick={() =>
                  handleModal({
                    show: 'pass',
                    open: true,
                    buttonText: 'Confirm delete',
                  })
                }
                size="small"
              >
                <Delete />
              </IconButton>
            </Box>
          </Box>
        </Popover>
      </TableCell>
    </TableRow>
  );
};

export default styled(StockDrugRow)(() => ({
  root: {
    userSelect: 'none',
    '&:nth-of-type(odd)': {
      backgroundColor: '#ffffff0d',
    },
  },
}));

StockDrugRow.propTypes = {
  drug: PropTypes.shape({
    sellPrice: PropTypes.number,
    expDt: PropTypes.string,
    orderDt: PropTypes.string,
    negDispense: PropTypes.bool,
    tradeName: PropTypes.string,
    qty: PropTypes.number,
    form: PropTypes.string,
    batNum: PropTypes.string,
    cat: PropTypes.string,
    code: PropTypes.number,
    str: PropTypes.string,
  }).isRequired,
  labelId: PropTypes.string.isRequired,
  handleClick: PropTypes.func.isRequired,
  handleModal: PropTypes.func.isRequired,
  className: PropTypes.string.isRequired,
  isItemSelected: PropTypes.bool.isRequired,
};
