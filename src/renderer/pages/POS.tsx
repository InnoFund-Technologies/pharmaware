import React from 'react';
import Button from '@mui/material/Button';
import Grid from '@mui/material/Grid';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import { Typography } from '@mui/material';
import { green } from '@mui/material/colors';
import PosRow from '../components/pos/PosRow';
import { totalFunc } from '../common/Methods';

const POS = () => {
  const [products, setProducts] = React.useState([
    {
      code: 1,
      form: 'tab',
      prodName: 'chloride solution',
      str: '0.5 mg',
      total: 6.158397907832761,
      unitPrice: 1.3505258569808687,
      qty: 6,
      disc: 24,
    },
    {
      code: 4,
      form: 'tab',
      prodName: '4cs childrens cough and cold syrup',
      str: '0.5 mg',
      total: 50.94806594837881,
      unitPrice: 8.985549549978627,
      qty: 9,
      disc: 37,
    },
    {
      code: 7,
      form: 'tab',
      prodName: 'abacavir',
      str: '0.5 mg',
      total: 9353.104849769103,
      unitPrice: 584.5690531105689,
      qty: 16,
      disc: 0,
    },
    {
      code: 3,
      form: 'tab',
      prodName: '3tc',
      str: '0.5 mg',
      total: 7.1857723865874235,
      unitPrice: 5.88515346976857,
      qty: 3.7,
      disc: 67,
    },
    {
      code: 8,
      form: 'tab',
      prodName: 'abacavir sulphate',
      str: '0.5 mg',
      total: 2742.1817588380113,
      unitPrice: 336.05168613210924,
      qty: 16,
      disc: 49,
    },
  ]);

  const handleControl = (newProduct: {
    code: number;
    form: string;
    prodName: string;
    str: string;
    total: number;
    unitPrice: number;
    qty: number;
    disc: number;
  }) =>
    setProducts((prev) => {
      const index = prev.findIndex((prod) => prod.code === newProduct.code);
      prev.splice(index, 1, newProduct);
      return prev;
    });

  return (
    <Grid container sx={{ height: '100%' }}>
      <Grid item xs={8} lg={9} p={3}>
        <Paper sx={{ overflow: 'hidden' }}>
          <TableContainer placeholder="No items Selected" sx={{ height: 350 }}>
            <Table stickyHeader size="small">
              <TableHead>
                <TableRow sx={{}}>
                  <TableCell
                    sx={{
                      py: 1.5,
                      fontWeight: 600,
                      background: ({ palette }) => palette.background.tile,
                    }}
                  >
                    Product Name/Desc.
                  </TableCell>
                  <TableCell
                    sx={{
                      py: 1.5,
                      fontWeight: 600,
                      background: ({ palette }) => palette.background.tile,
                    }}
                    align="center"
                  >
                    Unit Price
                  </TableCell>
                  <TableCell
                    sx={{
                      py: 1.5,
                      fontWeight: 600,
                      background: ({ palette }) => palette.background.tile,
                    }}
                    align="center"
                  >
                    Quantity
                  </TableCell>
                  <TableCell
                    sx={{
                      py: 1.5,
                      fontWeight: 600,
                      background: ({ palette }) => palette.background.tile,
                    }}
                    align="center"
                  >
                    Discount
                  </TableCell>
                  <TableCell
                    sx={{
                      py: 1.5,
                      fontWeight: 600,
                      background: ({ palette }) => palette.background.tile,
                    }}
                    align="center"
                  >
                    Total
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {products.map((product) => (
                  <PosRow
                    key={product.code}
                    product={product}
                    handleControl={handleControl}
                  />
                ))}
              </TableBody>
            </Table>
          </TableContainer>
          <Table size="small">
            <TableBody>
              <TableRow>
                <TableCell
                  colSpan={3}
                  sx={{
                    py: 1,
                    background: '#232323',
                  }}
                >
                  <Typography variant="body2" color="textSecondary">
                    Subtotal
                  </Typography>
                </TableCell>
                <TableCell
                  align="right"
                  sx={{
                    background: '#232323',
                  }}
                >
                  --
                </TableCell>
                <TableCell
                  rowSpan={4}
                  width={260}
                  align="center"
                  sx={{
                    background: '#232323',
                    border: 0,
                    borderLeft: ({ palette }) => `1px solid ${palette.divider}`,
                  }}
                >
                  <Typography variant="body2" mb={1} fontWeight={600}>
                    TOTAL AMOUNT
                  </Typography>
                  <Typography variant="h4" sx={{ color: green[300] }}>
                    {`$${
                      totalFunc(products.map(({ total }) => total)).toFixed(
                        2
                      ) || '--'
                    }`}
                  </Typography>
                  <Typography />
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell
                  colSpan={3}
                  sx={{
                    py: 1,
                    background: '#232323',
                  }}
                >
                  <Typography variant="body2" color="textSecondary">
                    Discount
                  </Typography>
                </TableCell>
                <TableCell
                  align="right"
                  sx={{
                    background: '#232323',
                  }}
                >
                  {totalFunc(products.map((n) => n.disc)) || '--'}
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell
                  colSpan={2}
                  sx={{
                    py: 1,
                    background: '#232323',
                  }}
                >
                  <Typography variant="body2" color="textSecondary">
                    Tax
                  </Typography>
                </TableCell>
                <TableCell
                  align="right"
                  sx={{
                    background: '#232323',
                  }}
                >
                  --
                </TableCell>
                <TableCell
                  align="right"
                  sx={{
                    background: '#232323',
                  }}
                >
                  --
                </TableCell>
              </TableRow>
              <TableRow
                sx={{
                  '&:last-child td, &:last-child th': { border: 0 },
                }}
              >
                <TableCell
                  colSpan={3}
                  sx={{
                    py: 1,
                    background: '#232323',
                  }}
                >
                  <Typography variant="body2" color="textSecondary">
                    Total Items
                  </Typography>
                </TableCell>
                <TableCell
                  align="right"
                  sx={{
                    background: '#232323',
                  }}
                >
                  {products.length || '--'}
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </Paper>
      </Grid>
      <Grid item xs={4} lg={3} component={Paper} sx={{ borderRadius: 0 }}>
        <Button>Purchase</Button>
      </Grid>
    </Grid>
  );
};

export default POS;
