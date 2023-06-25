import * as React from 'react';
import {
    Box,
    Button, Container,
    Grid,
    IconButton,
    TextField,
    Typography,
} from '@mui/material';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import {Close} from '@mui/icons-material';
import {useSelector} from 'react-redux';
import Header from '../components/header/Header';
import {DataList} from '../common/CustomInput';
import ProductSearch from '../common/ProductSearch';
import {isExisting, randomDate} from '../common/Methods';
import {useDisplay} from '../context/DisplayProvider';
import DatePickerInput from "../common/DatePickerInput";

function createData(tradeName, expected, counted) {
    return {tradeName, expected, counted};
}

const rows = [
    createData('Frozen yoghurt', 6.0, 2),
    createData('Ice cream sandwich', 9.0, 10),
    createData('Eclair', 262, 262),
    createData('Cupcake', 305, 305),
    createData('Gingerbread', 356, 300),
    createData('chloride solution', 20, 20),
];

const InventoryCount = () => {
    const drugs = useSelector((state) => state.drugs);
    const [selectedProd, setSelectedProd] = React.useState({});
    const [value, setValue] = React.useState(null);
    const [countValue, setCountValue] = React.useState('');
    const [countedDrugs, setCountedDrugs] = React.useState(rows);
    const searchEl = React.useRef();
    const {handleModal} = useDisplay();

    const handleSelected = (selected) => {
        setSelectedProd(selected);
    };

    const handleCountSubmit = (event) => {
        event.preventDefault();
        event.target.reset();
        searchEl.current.focus();
        searchEl.current.select();
        // console.log(selectedProd);
        isExisting(
            createData(selectedProd.tradeName, selectedProd.qty, countValue),
            setCountedDrugs,
            countedDrugs
        );
    };

    React.useEffect(() => {
        // console.log(countedDrugs);
    }, [countedDrugs]);

    return (
        <Container>
            <Header header="Inventory Count" searchFunc={() => undefined}>
                <Button
                    onClick={() =>
                        handleModal({
                            show: 'modal',
                            open: true,
                            data: {
                                title: 'Add Inventory Count',
                                children: (
                                    <Box width={420} margin="auto" p={3}>
                                        <Grid container spacing={3}>
                                            <Grid item xs={6}>
                                                <DatePickerInput
                                                    id="date"
                                                    label="Date"
                                                />
                                            </Grid>
                                            <Grid item xs={6}>
                                                <TextField variant="outlined" label="Start Time"/>
                                            </Grid>
                                            <Grid item xs={6}>
                                                <TextField variant="outlined" label="Count tradeName"/>
                                            </Grid>
                                            <Grid item xs={6}>
                                                <DataList
                                                    label="Count Type"
                                                    variant="outlined"
                                                    options={['Full Count', 'Partial Count']}
                                                    placeholder="Count Type"
                                                />
                                            </Grid>
                                            <Grid container item xs={12} justifyContent="flex-end">
                                                <Button variant="contained" color="primary">
                                                    Save
                                                </Button>
                                            </Grid>
                                        </Grid>
                                    </Box>
                                ),
                            },
                        })
                    }
                    color="primary"
                    variant="contained"
                >
                    Add Inventory Count
                </Button>
            </Header>
            <Typography variant="body1">
                Create, schedule and complete counts to keep track of your inventory.
            </Typography>
            <Box mt={3}>
                <Grid container spacing={3}>
                    <Grid item xs={3}>
                        <TableContainer component={Paper}>
                            <Table aria-label="simple table">
                                <TableHead>
                                    <TableRow>
                                        <TableCell>
                                            <Typography variant="h6">Inventory Count</Typography>
                                        </TableCell>
                                        <TableCell/>
                                    </TableRow>
                                </TableHead>
                                <TableBody>
                                    {rows.map((row) => (
                                        <TableRow
                                            key={row.tradeName}
                                            sx={{
                                                '&:last-child td, &:last-child th': {
                                                    border: 0,
                                                },
                                            }}
                                        >
                                            <TableCell component="th" scope="row">
                                                {row.tradeName}
                                                <Typography variant="body2" color="text.secondary">
                                                    Date: {randomDate()}
                                                </Typography>
                                            </TableCell>
                                            <TableCell align="right">
                                                <IconButton size="small">
                                                    <Close/>
                                                </IconButton>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </TableContainer>
                    </Grid>
                    <Grid item xs={9}>
                        <Grid container spacing={3}>
                            <Grid
                                component="form"
                                onSubmit={handleCountSubmit}
                                item
                                xs={12}
                                container
                                spacing={3}
                            >
                                <Grid item xs={7}>
                                    <ProductSearch
                                        ref={searchEl}
                                        value={value}
                                        setValue={setValue}
                                        options={drugs}
                                        handleSelected={handleSelected}
                                    />
                                </Grid>
                                <Grid item xs={3}>
                                    <TextField
                                        variant="outlined"
                                        required
                                        value={countValue}
                                        onChange={(event) => setCountValue(event.target.value)}
                                        type="number"
                                        size="small"
                                        label="Quantity"
                                    />
                                </Grid>
                                <Grid item xs={2}>
                                    <Button type="submit" color="primary" variant="contained">
                                        Count
                                    </Button>
                                </Grid>
                            </Grid>

                            <Grid item xs={12}>
                                <TableContainer component={Paper}>
                                    <Table aria-label="simple table">
                                        <TableHead>
                                            <TableRow>
                                                <TableCell>Name</TableCell>
                                                <TableCell align="right">Expected</TableCell>
                                                <TableCell align="right">Counted</TableCell>
                                            </TableRow>
                                        </TableHead>
                                        <TableBody>
                                            {countedDrugs.map((drug, index) => {
                                                const key = `counted-${index}`;
                                                return (
                                                    <TableRow
                                                        key={key}
                                                        sx={{
                                                            '&:last-child td, &:last-child th': {
                                                                border: 0,
                                                            },
                                                        }}
                                                    >
                                                        <TableCell component="th" scope="row">
                                                            {drug.tradeName}
                                                        </TableCell>
                                                        <TableCell align="right">
                                                            <Typography
                                                                color={
                                                                    drug.expected === drug.counted
                                                                        ? 'textSuccess'
                                                                        : 'textSuccess'
                                                                }
                                                            >
                                                                {drug.expected}
                                                            </Typography>
                                                        </TableCell>
                                                        <TableCell align="right">
                                                            <Typography
                                                                color={
                                                                    drug.expected === drug.counted
                                                                        ? 'textSuccess'
                                                                        : 'textSuccess'
                                                                }
                                                            >
                                                                {drug.counted}
                                                            </Typography>
                                                        </TableCell>
                                                    </TableRow>
                                                );
                                            })}
                                        </TableBody>
                                    </Table>
                                </TableContainer>
                            </Grid>
                        </Grid>
                    </Grid>
                </Grid>
            </Box>
        </Container>
    );
};

export default InventoryCount;
