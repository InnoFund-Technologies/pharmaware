import * as React from 'react';
import {
  IconButton,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Tooltip,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import { array } from '../common/Methods';
import BatchInvRow from '../components/invoicing/BatchInvRow';
import Header from '../components/header/Header';
import Section from '../containers/Section';

const columns = [
  'Customer',
  'Mobile',
  'Terms',
  'Invoice Date',
  'Due Date',
  'Location of Sale',
  'Product/Service',
  'Description',
  'Qty',
  'Rate',
  'Amount',
  'Tax',
  'Subtotal',
  'Tax Subtotal',
  'Sales Tax Subtotal',
  'Total',
];

const BatchInvoicing = () => {
  const [rows, setRows] = React.useState<number[]>(array(8));
  const addNewRow = () => setRows(rows.concat(rows.length + 1));

  return (
    <Section noScroll>
      <Header header="Batch Invoicing" />
      <Paper
        sx={{
          width: '100%',
          overflowX: 'auto',
          height: 'calc(100% - 56px)',
        }}
      >
        <Table>
          <TableHead>
            <TableRow>
              <TableCell />
              {columns.map((colName) => (
                <TableCell
                  key={colName}
                  sx={{
                    whiteSpace: 'nowrap',
                    fontWeight: 600,
                    fontSize: '1rem',
                  }}
                >
                  {colName}
                </TableCell>
              ))}

              <TableCell>
                <Tooltip title="Add new row">
                  <IconButton aria-label="new row" onClick={() => addNewRow()}>
                    <AddIcon />
                  </IconButton>
                </Tooltip>
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {rows.map((i) => (
              <BatchInvRow key={i} id={i} />
            ))}
            {/* <TableRow>
              <TableCell rowSpan={3} />
              <TableCell colSpan={5}>Subtotal</TableCell>
              <TableCell align="right">610.88</TableCell>
            </TableRow>
            <TableRow>
              <TableCell colSpan={4}>Tax</TableCell>
              <TableCell align="right">7%</TableCell>
              <TableCell align="right">42.76</TableCell>
            </TableRow>
            <TableRow>
              <TableCell colSpan={5}>Total</TableCell>
              <TableCell align="right">653.64</TableCell>
            </TableRow> */}
          </TableBody>
        </Table>
      </Paper>
    </Section>
  );
};

export default BatchInvoicing;
