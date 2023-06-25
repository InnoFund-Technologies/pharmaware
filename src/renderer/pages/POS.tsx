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
import {Container, Typography} from '@mui/material';
import {green} from '@mui/material/colors';
import PosRow from '../components/pos/PosRow';
import {totalFunc} from '../common/Methods';
import {useMoneyFormatter} from "../context/UtilityProvider";
import {ISale} from "../interface";

const rows = [
    {
        code: 1,
        form: 'tab',
        tradeName: 'chloride solution',
        strength: '0.5 mg',
        total: 6.158397907832761,
        sellPrice: 1.3505258569808687,
        quantity: 6,
        discount: 24,
    },
    {
        code: 4,
        form: 'tab',
        tradeName: '4cs children\'s cough and cold syrup',
        strength: '0.5 mg',
        total: 50.94806594837881,
        sellPrice: 8.985549549978627,
        quantity: 9,
        discount: 37,
    },
    {
        code: 7,
        form: 'tab',
        tradeName: 'abacavir',
        strength: '0.5 mg',
        total: 9353.104849769103,
        sellPrice: 584.5690531105689,
        quantity: 16,
        discount: 0,
    },
    {
        code: 3,
        form: 'tab',
        tradeName: '3tc',
        strength: '0.5 mg',
        total: 7.1857723865874235,
        sellPrice: 5.88515346976857,
        quantity: 3.7,
        discount: 67,
    },
    {
        code: 8,
        form: 'tab',
        tradeName: 'abacavir sulphate',
        strength: '0.5 mg',
        total: 2742.1817588380113,
        sellPrice: 336.05168613210924,
        quantity: 16,
        discount: 49,
    },
]

const POS = () => {
    const {numberFormat} = useMoneyFormatter()
    const [products, setProducts] = React.useState<ISale[]>(rows);
    const handleControl = (newProduct: {
        code: number;
        form: string;
        tradeName: string;
        strength: string;
        total: number;
        sellPrice: number;
        quantity: number;
        discount: number;
    }) =>
        setProducts((prev) => {
            const index = prev.findIndex((prod) => prod.code === newProduct.code);
            prev.splice(index, 1, newProduct);
            return prev;
        });

    return (
        <Container>
            <Grid container spacing={3}>
                <Grid item xs={8} lg={9}>
                    <Paper sx={{overflow: 'hidden'}}>
                        <TableContainer placeholder="No items Selected" sx={{height: 350}}>
                            <Table stickyHeader size="small">
                                <TableHead>
                                    <TableRow>
                                        <TableCell sx={{py: 1.5, fontWeight: 600}}>
                                            Product Name/Desc.
                                        </TableCell>
                                        <TableCell sx={{py: 1.5, fontWeight: 600}}>
                                            Unit Price
                                        </TableCell>
                                        <TableCell sx={{py: 1.5, fontWeight: 600}} align="center">
                                            Quantity
                                        </TableCell>
                                        <TableCell sx={{py: 1.5, fontWeight: 600}} align="center">
                                            Discount
                                        </TableCell>
                                        <TableCell sx={{py: 1.5, fontWeight: 600}} align="right">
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
                                            borderLeft: ({palette}) => `1px solid ${palette.divider}`,
                                        }}
                                    >
                                        <Typography variant="body2" mb={1} fontWeight={600}>
                                            TOTAL AMOUNT
                                        </Typography>
                                        <Typography variant="h4" sx={{color: green[300]}}>
                                            {
                                                numberFormat.format(
                                                    totalFunc(products.map(({total}) => total))
                                                )
                                            }
                                        </Typography>
                                        <Typography/>
                                    </TableCell>
                                </TableRow>
                                <TableRow>
                                    <TableCell
                                        colSpan={3}
                                        sx={{py: 1, background: '#232323',}}
                                    >
                                        <Typography variant="body2" color="textSecondary">
                                            Discount
                                        </Typography>
                                    </TableCell>
                                    <TableCell
                                        align="right"
                                        sx={{background: '#232323',}}
                                    >
                                        {totalFunc(products.map((n) => n.discount)) || '--'}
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
                                        '&:last-child td, &:last-child th': {border: 0},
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
                <Grid item xs={4} lg={3}>
                    <Paper sx={{borderRadius: 4}}>
                        <Button>Purchase</Button>
                    </Paper>
                </Grid>
            </Grid>
        </Container>
    );
};

export default POS;
