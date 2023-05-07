import React from 'react';
import PropTypes from 'prop-types';
import { IconButton, TableCell, TableRow, Typography } from '@mui/material';
import { Add } from '@mui/icons-material';
import QuantityControl from '../../common/QuantityControl';

interface Prod {
  product: {
    code: number;
    form: number;
    prodName: string;
    str: string;
    total: number;
    unitPrice: number;
    qty: number;
    disc: number;
  };
}

interface PosRowProps {
  product: Prod['product'];
  handleControl: (prod: Prod['product']) => typeof prod;
}

const totalCalc = ({
  disc,
  unitPrice,
  qty,
}: {
  disc: number;
  unitPrice: number;
  qty: number;
}): number => {
  return unitPrice * qty - unitPrice * qty * (disc / 100);
};

const PosRow = (props: PosRowProps) => {
  const { product, handleControl } = props;
  const { prodName, unitPrice, disc, qty, form, str, total } = product;
  const [value, setValue] = React.useState<number>(qty);

  React.useEffect(() => {
    const newProd = {
      ...product,
      qty: value,
      total: totalCalc({ disc, unitPrice, qty: value }),
    };
    handleControl(newProd);
  }, [disc, handleControl, product, unitPrice, value]);

  return (
    <TableRow
      key={prodName + qty + unitPrice}
      sx={{
        '&:last-child td, &:last-child th': { border: 0 },
      }}
    >
      <TableCell component="th" scope="row">
        <Typography
          variant="body1"
          sx={{
            fontWeight: 500,
            textTransform: 'capitalize',
          }}
        >
          {prodName}
        </Typography>
        <Typography variant="body2" color="textSecondary">
          {form}&nbsp;{str}
        </Typography>
      </TableCell>
      <TableCell align="center">{`$${unitPrice.toFixed(2)}`}</TableCell>
      <TableCell align="center">
        <QuantityControl value={value} setValue={setValue} />
      </TableCell>
      <TableCell align="center">
        {disc === 0 ? (
          <IconButton size="small">
            <Add />
          </IconButton>
        ) : (
          disc
        )}
      </TableCell>
      <TableCell align="center">{`$${total.toFixed(2)}`}</TableCell>
    </TableRow>
  );
};

PosRow.propTypes = {
  product: PropTypes.shape({
    prodName: PropTypes.string,
    unitPrice: PropTypes.number,
    disc: PropTypes.number,
    qty: PropTypes.number,
    form: PropTypes.string,
    str: PropTypes.string,
    total: PropTypes.number,
    code: PropTypes.number,
  }).isRequired,
  handleControl: PropTypes.func.isRequired,
};

export default PosRow;
