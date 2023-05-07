import * as React from 'react';
import PropTypes from 'prop-types';
import PrintIcon from '@mui/icons-material/Print';
import { Box, Button, Paper } from '@mui/material';
import { useSelector } from 'react-redux';
import constants from '../../redux/constants';
import { formartAMPM, formatAsMoney } from '../../common/Methods';

const Row = ({ leftVal, rightVal }) => (
  <Box
    sx={{
      my: 1,
      px: 1,
      display: 'flex',
      justifyContent: 'space-between',
    }}
  >
    <span>{leftVal}</span>
    <span>{rightVal}</span>
  </Box>
);

Row.propTypes = {
  leftVal: PropTypes.oneOfType([
    PropTypes.number,
    PropTypes.string,
    PropTypes.node,
  ]).isRequired,
  rightVal: PropTypes.oneOfType([PropTypes.number, PropTypes.string])
    .isRequired,
};

const ZRead = ({ zreadData }) => {
  const readTotal = (values) => {
    const total = [];
    values.map((zread) => total.push(zread.amt));
    return total.reduce((acc, crv) => acc + crv, 0);
  };
  return (
    <>
      <Row leftVal="Tender Summary" rightVal="Ammount" />
      {zreadData.map((read, index) => {
        const key = `zRead-${index}`;
        return (
          <Row key={key} leftVal={read.zR} rightVal={formatAsMoney(read.amt)} />
        );
      })}
      <Row leftVal="Tax %" rightVal="0.00" />
      <Row leftVal="Subtotal" rightVal="0.00" />
      <Row leftVal="Total" rightVal={formatAsMoney(readTotal(zreadData))} />
    </>
  );
};

ZRead.propTypes = {
  zreadData: PropTypes.arrayOf(
    PropTypes.shape({
      zR: PropTypes.string,
      amt: PropTypes.number,
    })
  ).isRequired,
};

const XRead = ({ xreadData, totalTrans, transCount }) => {
  const calculator = (read) => {
    const map = read.method.split('_')[1];
    switch (map) {
      case 'ed':
        return formatAsMoney(parseFloat(totalTrans + xreadData.reads[0].amt));
      case 'tc':
        return transCount;
      case 'atv':
        return formatAsMoney(parseFloat(totalTrans) / parseFloat(transCount));

      default:
        return read.amt;
    }
  };
  return (
    <>
      <Box>Media-In-Drawer Summary (Calculated)</Box>

      {xreadData.reads.map((xread) => (
        <Row key={xread.xR} leftVal={xread.xR} rightVal={calculator(xread)} />
      ))}
    </>
  );
};

XRead.propTypes = {
  transCount: PropTypes.number.isRequired,
  totalTrans: PropTypes.number.isRequired,
  xreadData: PropTypes.shape({
    reads: PropTypes.arrayOf(
      PropTypes.shape({
        xR: PropTypes.string,
        amt: PropTypes.number,
        method: PropTypes.string,
      })
    ),
  }).isRequired,
};

const ZXRead = ({ readType }) => {
  const sales = useSelector((state) => state.sales);
  const [totalTrans, setTotalTrans] = React.useState(0);
  const [transCount, setTransCount] = React.useState(0);
  const data = constants;

  React.useEffect(() => {
    const prices = [];
    sales.map((patient) => {
      patient.drugs.map((transaction) => prices.push(transaction.price));
      return null;
    });
    setTransCount(prices.length);
    setTotalTrans(prices.reduce((acc, crv) => acc + crv, 0));
  }, [sales]);

  return (
    <Paper
      sx={{
        borderRadius: (theme) => theme.shape.borderRadius,
        position: 'relative',
        outline: 'none',
        width: '28rem',
        overflowY: 'auto',
        textTransform: 'uppercase',
        height: '36rem',
      }}
    >
      <Paper
        elevation={1}
        sx={{ py: 1, px: 2, marginBottom: 1, borderRadius: 0 }}
      >
        <Button
          variant="contained"
          type="submit"
          color="primary"
          startIcon={<PrintIcon />}
          action-role="add"
        >
          Print
        </Button>
      </Paper>
      <Box
        container
        sx={{
          fontFamily: 'Courier New, Courier, monospace;',
          textAlign: 'center',
        }}
      >
        <Box>Pharmacy</Box>
        <Box>
          low priced drugs for all! <br />
          Buy cheap drugs, live well
        </Box>
        <Box>2887 37th ave Portland</Box>
        <Row leftVal="Operator: Takudzwa Maruwa" rightVal="Machine No: 2" />
        <Row
          leftVal={<strong>{readType}-read&nbsp;</strong>}
          rightVal={formartAMPM(new Date())}
        />

        <Box>
          {readType === 'Z' ? (
            <ZRead zreadData={data.tenderSummary.zRead} />
          ) : (
            <XRead
              totalTrans={totalTrans}
              transCount={transCount}
              xreadData={data.tenderSummary.xRead}
            />
          )}
        </Box>
      </Box>
    </Paper>
  );
};

ZXRead.propTypes = {
  readType: PropTypes.string.isRequired,
};

export default ZXRead;
