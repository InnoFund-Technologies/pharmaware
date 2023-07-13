import * as React from 'react';
import {
  Box,
  Collapse,
  IconButton,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
} from '@mui/material';
import { KeyboardArrowDown, KeyboardArrowUp } from '@mui/icons-material';
import { array, formatAsMoney } from '@renderer/common/Methods';
import {IDrug} from "@renderer/interface";

export default function Row(props: { drug: IDrug }) {
  const { drug } = props;
  const [open, setOpen] = React.useState(false);

  return (
    <>
      <TableRow
        sx={{ '& > *': { borderBottom: 'none' } }}
        onClick={() => setOpen(!open)}
      >
        <TableCell>{drug.code}</TableCell>
        <TableCell>{drug.tradeName}</TableCell>
        <TableCell align="right">{drug.strength}</TableCell>
        <TableCell align="center" sx={{ textTransform: 'uppercase' }}>
          {drug.category}
        </TableCell>
        <TableCell align="right">{drug.expiryDate}</TableCell>
        <TableCell>{drug.prePackSize}</TableCell>
        <TableCell align="right">{formatAsMoney(drug.sellPrice)}</TableCell>
        <TableCell>
          <Box>
            <IconButton aria-label="expand row" size="small">
              {open ? <KeyboardArrowUp /> : <KeyboardArrowDown />}
            </IconButton>
          </Box>
        </TableCell>
      </TableRow>
      <TableRow>
        <TableCell padding="checkbox" colSpan={8}>
          <Collapse in={open} timeout="auto" unmountOnExit>
            <Table size="small" sx={{ my: 2 }}>
              <TableHead>
                <TableRow>
                  <TableCell>Tradename </TableCell>
                  <TableCell>Strength</TableCell>
                  <TableCell>Prepack Size</TableCell>
                  <TableCell>Price</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                <TableRow>
                  {array(4).map((index: number) => {
                    const key = `shiftDay-${index + 1}`;
                    return (
                      <TableCell key={key}>
                        <TextField variant="outlined" size="small" />
                      </TableCell>
                    );
                  })}
                </TableRow>
              </TableBody>
            </Table>
          </Collapse>
        </TableCell>
      </TableRow>
    </>
  );
}

function LabelConfig({ drugs }: { drugs: IDrug[] }): JSX.Element {
  return (
    <TableContainer>
      <Table
        sx={{
          minWidth: 720,
          '& th': { whiteSpace: 'nowrap' },
        }}
        aria-labelledby="tableTitle"
        aria-label="enhanced table"
        id="transactions-table"
      >
        <TableHead>
          <TableRow>
            <TableCell>Code</TableCell>
            <TableCell>Trade name</TableCell>
            <TableCell align="right">Strength</TableCell>
            <TableCell align="center">Category</TableCell>
            <TableCell align="right">Expiry Date</TableCell>
            <TableCell>Pre-pack Size</TableCell>
            <TableCell align="right">Price</TableCell>
            <TableCell />
          </TableRow>
        </TableHead>
        <TableBody>
          {drugs.map((drug, index) => {
            const key = `sale-history-row-${index}`;
            return <Row key={key} drug={drug} />;
          })}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
