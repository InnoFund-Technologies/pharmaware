import * as React from 'react';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import {
    Box,
    Button, Container,
    Divider,
    Grid,
    IconButton,
    Typography,
} from '@mui/material';
import {Add, Delete, Edit} from '@mui/icons-material';
import NumberFormat from 'react-number-format';
import {useAppSelector} from '../util/reduxHooks';

const Services = () => {
    const services = useAppSelector((state) => state.services);

    return (
        <Container>
            <Grid container justifyContent="space-between" alignItems="center">
                <Grid item xs={7}>
                    <Typography variant="h5" component="div">
                        Services
                    </Typography>
                </Grid>
                <Grid item container xs={5} justifyContent="flex-end">
                    <div>
                        <Button
                            type="submit"
                            startIcon={<Add/>}
                            variant="contained"
                            color="primary"
                        >
                            Service
                        </Button>
                    </div>
                </Grid>
            </Grid>
            <Box my={3}>
                <Divider/>
            </Box>
            <TableContainer component={Paper}>
                <Table sx={{minWidth: 650}} aria-label="simple table">
                    <TableHead>
                        <TableRow>
                            <TableCell>ID</TableCell>
                            <TableCell>Service name</TableCell>
                            <TableCell align="right">Price</TableCell>
                            <TableCell align="right">Action</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {services.map(({id, serviceName, price}) => (
                            <TableRow
                                key={serviceName}
                                sx={{'&:last-child td, &:last-child th': {border: 0}}}
                            >
                                <TableCell>{id}</TableCell>
                                <TableCell component="th" scope="row">
                                    {serviceName}
                                </TableCell>
                                <TableCell align="right">
                                    <NumberFormat
                                        value={price}
                                        displayType="text"
                                        fixedDecimalScale
                                        thousandSeparator
                                        isNumericString
                                    />
                                </TableCell>
                                <TableCell
                                    align="right"
                                    sx={{whiteSpace: 'nowrap', pl: 2}}
                                    padding="checkbox"
                                >
                                    <IconButton size="small">
                                        <Edit/>
                                    </IconButton>
                                    <IconButton sx={{mx: 1}} aria-label="settings" size="small">
                                        <Delete/>
                                    </IconButton>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>
        </Container>
    );
};

export default Services;
