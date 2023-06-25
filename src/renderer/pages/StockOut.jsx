import * as React from 'react';
import PropTypes from 'prop-types';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import {Button, Container, IconButton, Typography} from '@mui/material';
import Box from '@mui/material/Box';
import Collapse from '@mui/material/Collapse';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';
import {handleTableSearchFunc, randomDate} from '../common/Methods';
import Header from '../components/header/Header';

function createData(
    dateout,
    name,
    employee,
    mobile,
    address,
    code,
    prodName,
    str,
    form,
    qty
) {
    return {
        name,
        employee,
        dateout,
        mobile,
        address,
        products: [{code, prodName, str, form, qty}],
    };
}

const Row = (props) => {
    const {row} = props;
    const [open, setOpen] = React.useState(false);

    return (
        <>
            <TableRow
                sx={{
                    '& > *': {
                        borderBottom: 'unset',
                    },
                }}
                onClick={() => setOpen(!open)}
            >
                <TableCell>{row.dateout}</TableCell>
                <TableCell component="th" scope="row">
                    {row.name}
                </TableCell>
                <TableCell>{row.employee}</TableCell>
                <TableCell align="right">{row.mobile}</TableCell>
                <TableCell>{row.address}</TableCell>
                <TableCell align="right" padding="checkbox">
                    <IconButton aria-label="expand row" size="small">
                        {open ? <KeyboardArrowUpIcon/> : <KeyboardArrowDownIcon/>}
                    </IconButton>
                </TableCell>
            </TableRow>
            <TableRow>
                <TableCell style={{paddingBottom: 0, paddingTop: 0}} colSpan={6}>
                    <Collapse in={open} timeout="auto" unmountOnExit>
                        <Box margin={1}>
                            <Typography variant="h6" gutterBottom component="div">
                                Drugs
                            </Typography>
                            <Table>
                                <TableHead>
                                    <TableRow>
                                        <TableCell>id</TableCell>
                                        <TableCell>Strength</TableCell>
                                        <TableCell>Form</TableCell>
                                        <TableCell align="right">Quantity</TableCell>
                                        <TableCell align="center">Action</TableCell>
                                    </TableRow>
                                </TableHead>
                                <TableBody>
                                    {row.products.map((product) => (
                                        <TableRow key={product.code}>
                                            <TableCell component="th" scope="row">
                                                {product.prodName}
                                            </TableCell>
                                            <TableCell>{product.str}</TableCell>
                                            <TableCell>{product.form}</TableCell>
                                            <TableCell align="right">{product.qty}</TableCell>
                                            <TableCell
                                                align="center"
                                                sx={{whiteSpace: 'nowrap'}}
                                                padding="checkbox"
                                            >
                                                <Button size="small" color="success">
                                                    Returned
                                                </Button>
                                                <Button size="small" color="secondary">
                                                    Replaced
                                                </Button>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </Box>
                    </Collapse>
                </TableCell>
            </TableRow>
        </>
    );
};

Row.propTypes = {
    row: PropTypes.shape({
        dateout: PropTypes.string.isRequired,
        name: PropTypes.string.isRequired,
        employee: PropTypes.string.isRequired,
        mobile: PropTypes.string.isRequired,
        address: PropTypes.string.isRequired,
    }).isRequired,
};

const StockOut = () => {
    const rows = [
        createData(
            randomDate(),
            'Watershed Pharmacy',
            'Harry Johnson',
            '01374987221',
            '21 Baker Street Marondera',
            1,
            'Abacavir',
            '5 MG',
            'tab',
            400
        ),
        createData(
            randomDate(),
            'Country Pharmacy',
            'Takudzwa Maruwa',
            '01174987221',
            '21 Baker Street Marondera',
            2,
            'Acyclovir',
            '45 MG',
            'tab',
            460
        ),
        createData(
            randomDate(),
            'Legends Pharmacy',
            'Kat Nash',
            '01176987789',
            '2021 baker st paradise rusape',
            3,
            'Calyzid',
            '200 ML',
            'syr',
            2
        ),
        createData(
            randomDate(),
            'Greensview Pharmacy',
            'Buster Bluth',
            '01173456782',
            '89 cresent Marondera',
            4,
            'Dextrose',
            '25 MG',
            'tab',
            20
        ),
        createData(
            randomDate(),
            'Healthgate Pharmacy',
            'Charlie Chirume',
            '01139287883',
            '201 baker st eastlie Marondera',
            5,
            '4cs Children\'s Cough Syrup',
            '100 ML',
            'syr',
            20
        ),
    ];
    return (
        <Container>
            <Header
                header="Stock Out"
                searchFunc={handleTableSearchFunc('stockout')}
            />
            <TableContainer>
                <Table id="stockout">
                    <TableHead>
                        <TableRow>
                            <TableCell>Date out</TableCell>
                            <TableCell>Name</TableCell>
                            <TableCell>Employee</TableCell>
                            <TableCell align="right">Mobile</TableCell>
                            <TableCell>Address</TableCell>
                            <TableCell/>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {rows.map((row) => (
                            <Row key={row.name} row={row}/>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>
        </Container>
    );
};
export default StockOut;
