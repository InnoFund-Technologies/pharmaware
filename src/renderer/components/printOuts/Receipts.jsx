import * as React from 'react';
import PropTypes from 'prop-types';
import Button from '@mui/material/Button';
import KeyboardArrowLeft from '@mui/icons-material/KeyboardArrowLeft';
import KeyboardArrowRight from '@mui/icons-material/KeyboardArrowRight';
import {
  Box,
  styled,
  MobileStepper,
  Paper,
  Typography,
  useTheme,
} from '@mui/material';
import { useSelector } from 'react-redux';
import SwipeableViews from 'react-swipeable-views';
import ReceiptIcon from '@mui/icons-material/Receipt';
import { formatAsMoney, totalFunc } from '../../common/Methods';
import TenderSelect from '../../common/TenderSelect';

const StyledRow = ({ descr, content }) => {
  const Row = styled(Typography)(({ theme }) => ({
    display: 'flex',
    justifyContent: 'space-between',
    margin: theme.spacing(1, 0),
  }));

  return (
    <Row variant="code">
      <span>{descr}</span>
      <span>{content}</span>
    </Row>
  );
};

StyledRow.propTypes = {
  descr: PropTypes.string.isRequired,
  content: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
};

const Receipts = ({ receiptID }) => {
  const theme = useTheme();
  const receipts = useSelector((state) => state.sales);
  const [activeStep, setActiveStep] = React.useState(0);
  const [receiptArr, setReceiptArr] = React.useState([]);
  const maxSteps = receiptArr.length;

  React.useEffect(() => {
    if (receiptID) {
      return setReceiptArr(() => receipts.filter((li) => li.id === +receiptID));
    }
    return setReceiptArr(() => receipts);
  }, [receiptID, receipts]);

  const handlePrint = (e) => {
    e.preventDefault();
    // eslint-disable-next-line no-console
    console.log('print Coming soon');
  };

  const handleStep = (d) => {
    if (d === 'next') {
      return (
        activeStep < receiptArr.length &&
        setActiveStep((prevActiveStep) => prevActiveStep + 1)
      );
    }
    return setActiveStep((prevActiveStep) => prevActiveStep - 1);
  };

  const filterByTender = (tender) =>
    tender !== 'all' &&
    setReceiptArr(() =>
      receiptArr.filter((trans) => trans.tender.toLowerCase() === tender)
    );

  const handleTenderChange = (n) => {
    setActiveStep(() => 0);
    return filterByTender(String(n));
  };

  return (
    <Box width="28rem">
      <TenderSelect
        handlePrint={handlePrint}
        handleTenderChange={handleTenderChange}
        disablePrint={receiptArr.length === 0}
      />
      <Paper
        id="receiptForm"
        elevation={0}
        component="form"
        sx={{ textAlign: 'center', position: 'relative' }}
      >
        <Box sx={{ padding: 1, overflowY: 'auto', height: 490 }}>
          {receiptArr.length !== 0 ? (
            <SwipeableViews
              axis="x"
              index={activeStep}
              animateHeight
              style={{ overflowX: 'hidden' }}
            >
              {receiptArr.map(
                ({ drugs, operator, date, rx, sellPrice }, index) => {
                  const receiptid = `receipt-${index}`;
                  return (
                    <Box
                      key={receiptid}
                      sx={{
                        fontFamily: "'Courier New', Courier, monospace",
                        fontSize: 16,
                        textTransform: 'uppercase',
                      }}
                    >
                      <Box
                        sx={{
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'center',
                        }}
                      >
                        <Typography variant="code">Pharmacy</Typography>
                        <Typography variant="code">
                          low priced drugs for all!
                        </Typography>
                        <Typography variant="code">
                          Buy cheap drugs, live well
                        </Typography>
                        <Typography variant="code">2887 37th ave</Typography>
                        <Typography variant="code">Zimbabwe</Typography>
                      </Box>
                      <StyledRow descr={operator} content={date} />
                      <StyledRow descr="RX" content={rx} />
                      <StyledRow descr="Item" content="price" />

                      {drugs.map((drug, i) => {
                        const key = `reciept-row-${i}`;
                        return (
                          <StyledRow
                            key={key}
                            descr={`${drug.tradeName} ${drug.str} `}
                            content={formatAsMoney(drug.sellPrice)}
                          />
                        );
                      })}
                      <StyledRow descr="Items Sold" content={drugs.length} />
                      <StyledRow
                        descr="Subtotal"
                        content={formatAsMoney(
                          totalFunc(drugs.map((drug) => drug.sellPrice))
                        )}
                      />
                      <StyledRow descr="Tax %" content="0.00" />
                      <StyledRow
                        descr="Total"
                        content={formatAsMoney(sellPrice)}
                      />
                      <StyledRow descr="Change Due" content="0.00" />
                    </Box>
                  );
                }
              )}
            </SwipeableViews>
          ) : (
            <Box
              color="text.disabled"
              sx={{
                textAlign: 'center',
                paddingTop: 15,
                fontWeight: 'bold',
                fontSize: 20.375,
              }}
            >
              <ReceiptIcon sx={{ fontSize: 163 }} />
              <br />
              <span>No Receipt</span>
            </Box>
          )}
        </Box>
        <MobileStepper
          steps={maxSteps}
          sx={{
            bottom: 0,
            position: 'sticky',
            left: 0,
            right: 0,
            borderRadius: '0 0 0.25rem 0.25rem',
          }}
          variant="text"
          activeStep={activeStep}
          nextButton={
            <Button
              size="small"
              onClick={() => handleStep('next')}
              disabled={activeStep === maxSteps - 1 || maxSteps === 0}
            >
              Next
              {theme.direction === 'rtl' ? (
                <KeyboardArrowLeft />
              ) : (
                <KeyboardArrowRight />
              )}
            </Button>
          }
          backButton={
            <Button
              size="small"
              onClick={() => handleStep()}
              disabled={activeStep === 0}
            >
              {theme.direction === 'rtl' ? (
                <KeyboardArrowRight />
              ) : (
                <KeyboardArrowLeft />
              )}
              Back
            </Button>
          }
        />
      </Paper>
    </Box>
  );
};

Receipts.defaultProps = {
  receiptID: false,
};

Receipts.propTypes = {
  receiptID: PropTypes.oneOfType([PropTypes.string, PropTypes.bool]),
};
export default Receipts;
