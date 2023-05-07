import * as React from 'react';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import { Divider, Grid } from '@mui/material';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import { Box } from '@mui/system';

const TAX_RATE = 0.07;

function ccyFormat(num) {
  return `${num.toFixed(2)}`;
}

function priceRow(qty, unit) {
  return qty * unit;
}

function createRow(desc, qty, unit) {
  const price = priceRow(qty, unit);
  return { desc, qty, unit, price };
}

function subtotal(items) {
  return items.map(({ price }) => price).reduce((sum, i) => sum + i, 0);
}

const rows = [
  createRow('Paperclips (Box)', 100, 1.15),
  createRow('Paper (Case)', 10, 45.99),
  createRow('Waste Basket', 2, 17.99),
];

const invoiceSubtotal = subtotal(rows);
const invoiceTaxes = TAX_RATE * invoiceSubtotal;
const invoiceTotal = invoiceTaxes + invoiceSubtotal;

const PurchasesInvoice = () => (
  <>
    <Typography variant="h6" pl={2} pt={1} pb={3}>
      Invoice #000112
    </Typography>
    <Card sx={{ maxWidth: 750, mx: 'auto' }}>
      <CardContent sx={{ p: 3 }}>
        <Typography variant="h6" gutterBottom>
          Hello Anna Walley,
        </Typography>
        <Typography component="div" variant="body1" color="text.secondary">
          This is the receipt for a payment of $268.85 (USD) you made to
          Material App.
        </Typography>
        <Grid container mt={3}>
          <Grid item md={6} xs={12}>
            <Typography variant="body2" component="div">
              Payment No.
              <Box component="div" mb={0.8} />
              741037024
            </Typography>
          </Grid>
          <Grid item md={6} textAlign="end">
            Invoice #000112
          </Grid>
        </Grid>
        <Divider sx={{ py: 2 }} />
        <Grid container mt={3}>
          <Grid item md={6} xs={12}>
            <Typography variant="body2" component="div">
              Client
              <Box component="div" mb={0.8} />
              Anna Walley 4183
              <Box component="div" mb={0.8} />
              Forest Avenue Marondera
              <Box component="div" mb={0.8} />
              10011
              <Box component="div" mb={0.8} />
              Zimbabwe
              <Box component="div" mb={0.8} />
              anna@walley.com
            </Typography>
          </Grid>
          <Grid item md={6} xs={12}>
            <Typography variant="body2" textAlign="end" component="div">
              Payment To
              <Box component="div" mb={0.8} />
              Phamaware LLC
              <Box component="div" mb={0.8} />
              354 Roy Alley
              <Box component="div" mb={0.8} />
              Denver
              <Box component="div" mb={0.8} />
              80202
              <Box component="div" mb={0.8} />
              Zimbabwe
              <Box component="div" mb={0.8} />
              anna@walley.com
            </Typography>
          </Grid>
        </Grid>
        <TableContainer sx={{ px: 0, pt: 4 }}>
          <Table aria-label="spanning table">
            <TableHead>
              <TableRow>
                <TableCell align="center" colSpan={3}>
                  Details
                </TableCell>
                <TableCell align="right">Price</TableCell>
              </TableRow>
              <TableRow>
                <TableCell>Description</TableCell>
                <TableCell align="right">Quantity.</TableCell>
                <TableCell align="right">Unit</TableCell>
                <TableCell align="right">Sum</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {rows.map((row) => (
                <TableRow key={row.desc}>
                  <TableCell>{row.desc}</TableCell>
                  <TableCell align="right">{row.qty}</TableCell>
                  <TableCell align="right">{row.unit}</TableCell>
                  <TableCell align="right">{ccyFormat(row.price)}</TableCell>
                </TableRow>
              ))}

              <TableRow>
                <TableCell rowSpan={3} />
                <TableCell colSpan={2}>Subtotal</TableCell>
                <TableCell align="right">
                  {ccyFormat(invoiceSubtotal)}
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell>Tax</TableCell>
                <TableCell align="right">{`${(TAX_RATE * 100).toFixed(
                  0
                )} %`}</TableCell>
                <TableCell align="right">{ccyFormat(invoiceTaxes)}</TableCell>
              </TableRow>
              <TableRow>
                <TableCell colSpan={2}>Total</TableCell>
                <TableCell align="right">{ccyFormat(invoiceTotal)}</TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </TableContainer>
      </CardContent>
      <CardActions>
        <Button size="small">Learn More</Button>
      </CardActions>
    </Card>
  </>
);

export default PurchasesInvoice;
