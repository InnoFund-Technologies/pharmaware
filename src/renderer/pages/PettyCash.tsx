import React from 'react';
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
import PettyCashRow from '../components/pettyCash/PettyCashRow';
import Section from '../containers/Section';
import { array } from '../common/Methods';
import Header from '../components/header/Header';
import { useDisplay } from '../context/DisplayProvider';

const PettyCash = () => {
  const [rows, setRows] = React.useState<number[]>(array(6));
  const { handleModal } = useDisplay();
  const addNewRow = () => setRows([...rows, rows.push(rows.length + 1)]);

  return (
    <Section>
      <Header header="Petty Cash" />
      <Paper sx={{ pb: 3, boxShadow: 5, borderRadius: 3, px: 2 }}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Date</TableCell>
              <TableCell>Tender</TableCell>
              <TableCell>Voucher</TableCell>
              <TableCell>Name</TableCell>
              <TableCell>Description</TableCell>
              <TableCell>Deposite</TableCell>
              <TableCell>Balance</TableCell>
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
              <PettyCashRow
                key={i}
                index={i}
                numRows={rows.length}
                handleModal={handleModal}
              />
            ))}
            <TableRow>
              <TableCell rowSpan={3} colSpan={3} />
              <TableCell colSpan={3}>Subtotal</TableCell>
              <TableCell align="right">610.88</TableCell>
            </TableRow>
            <TableRow>
              <TableCell colSpan={2}>Tax</TableCell>
              <TableCell align="right">7%</TableCell>
              <TableCell align="right">42.76</TableCell>
            </TableRow>
            <TableRow>
              <TableCell colSpan={3}>Total</TableCell>
              <TableCell align="right">653.64</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </Paper>
    </Section>
  );
};

export default PettyCash;
