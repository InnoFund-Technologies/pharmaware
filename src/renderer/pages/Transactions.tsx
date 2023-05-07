import * as React from 'react';
import { Box, Button, ButtonGroup } from '@mui/material';
import { Print } from '@mui/icons-material';
import TransactionsTable from '../components/transactions/TransactionsTable';
import Header from '../components/header/Header';
import { handleTableSearchFunc } from '../common/Methods';
import Section from '../containers/Section';
import { DataList } from '../common/CustomInput';

const Transactions = () => {
  const [transStatus, setTransStatus] = React.useState('all');

  return (
    <Section className="transactions">
      <Header
        searchFunc={() => handleTableSearchFunc('transactions-table')}
        header="Sales History"
      />
      <Box
        display="flex"
        justifyContent="space-between"
        alignItems="center"
        py={2}
      >
        <ButtonGroup variant="outlined">
          <Button startIcon={<Print />}>Print</Button>
        </ButtonGroup>
        <Box width={210}>
          <DataList
            label="Transaction status"
            variant="outlined"
            disableListWrap
            onInputChange={(
              _event: React.ChangeEvent<HTMLInputElement>,
              newInputValue: string
            ) => {
              setTransStatus(newInputValue);
            }}
            size="small"
            defaultValue="All"
            id="stock_show"
            options={['All', 'Completed', 'Canceled', 'Pending']}
          />
        </Box>
      </Box>
      <TransactionsTable transStatus={transStatus.toLowerCase()} />
    </Section>
  );
};

export default Transactions;
