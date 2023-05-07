import * as React from 'react';
import PropTypes from 'prop-types';
import { Checkbox, IconButton, TableCell, TableRow } from '@mui/material';
import { Delete, Edit } from '@mui/icons-material';
import { sliceText } from '../../common/Methods';
import { useAction } from '../../util/hooks';

const NearExpdrug = ({ handleClick, isItemSelected, dispenseDrug, labelId }) => {
  const { closeModal } = useAction();
  return (
    <TableRow
      hover
      role="checkbox"
      aria-checked={isItemSelected}
      tabIndex={-1}
      onClick={handleClick(dispenseDrug.code)}
      key={dispenseDrug.code}
      selected={isItemSelected}
    >
      <TableCell padding="checkbox">
        <Checkbox checked={isItemSelected} />
      </TableCell>
      <TableCell
        component="th"
        id={labelId}
        scope="dispenseDrug"
        sx={{ textTransform: 'capitalize' }}
        padding="none"
      >
        {`${sliceText(dispenseDrug.tradeName, 25)} ${dispenseDrug.str} `}
      </TableCell>
      <TableCell align="right" sx={{ textTransform: 'uppercase' }}>
        {dispenseDrug.form}
      </TableCell>
      <TableCell align="right">{dispenseDrug.batNum}</TableCell>
      <TableCell align="right">{dispenseDrug.orderDt}</TableCell>
      <TableCell align="right">{dispenseDrug.expDt}</TableCell>
      <TableCell align="right">{dispenseDrug.qty}</TableCell>
      <TableCell align="center" sx={{ width: 100 }} padding="checkbox">
        <IconButton aria-label="settings" size="small">
          <Edit />
        </IconButton>
        <IconButton
          onClick={() =>
            closeModal({
              show: 'pass',
              open: true,
              buttonText: 'Confirm delete',
            })
          }
          aria-label="settings"
          size="small"
        >
          <Delete />
        </IconButton>
      </TableCell>
    </TableRow>
  );
};

NearExpdrug.propTypes = {
  handleClick: PropTypes.func.isRequired,
  dispenseDrug: PropTypes.shape({
    tradeName: PropTypes.string,
    batNum: PropTypes.string,
    orderDt: PropTypes.string,
    expDt: PropTypes.string,
    form: PropTypes.string,
    str: PropTypes.string,
    qty: PropTypes.number,
    code: PropTypes.number,
  }).isRequired,
  isItemSelected: PropTypes.bool.isRequired,
  labelId: PropTypes.string.isRequired,
};
export default NearExpdrug;
