import * as React from 'react';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell, {tableCellClasses} from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import {Chip, Divider, Stack, styled} from "@mui/material";
import TableHead from "@mui/material/TableHead";
import {useAppSelector} from "@renderer/util/reduxHooks";

const StyledTableCell = styled(TableCell)(({theme}) => ({
    [`&.${tableCellClasses.head}`]: {
        backgroundColor: theme.palette.common.black,
        color: theme.palette.common.white,
    },
    [`&.${tableCellClasses.body}`]: {
        fontSize: 14,
        padding: '10px 16px'
    },
}));

const StyledTableRow = styled(TableRow)(({}) => ({
    '&:last-child td, &:last-child th': {
        border: 0,
    },
}));

interface HeadCell {
    id: string;
    numeric: boolean;
    disablePadding: boolean;
    headerName: string;
}

const headCells: readonly HeadCell[] = [
    {id: 'tradeName', numeric: false, disablePadding: false, headerName: 'Description'},
    {id: 'code', numeric: false, disablePadding: false, headerName: 'Code'},
    {id: 'strength', numeric: false, disablePadding: false, headerName: 'Strength'},
    {id: 'dosageInitials', numeric: false, disablePadding: false, headerName: 'Dosage'},
    {id: 'packSize', numeric: true, disablePadding: false, headerName: 'Pack Size'},
    {id: 'quantity', numeric: true, disablePadding: false, headerName: 'Quantity'},
    {id: 'price', numeric: true, disablePadding: false, headerName: 'Price'},
];

export default function CustomPaginationActionsTable() {
    const {dispenseList} = useAppSelector((state) => state);
    const rows = React.useMemo(() => dispenseList, [dispenseList])

    // Avoid a layout jump when reaching the last page with empty rows.
    const emptyRows = 6 - Math.min(6, dispenseList.length);


    return (
        <TableContainer component={Paper} sx={{height: 338}}>
            <Table sx={{minWidth: 500}} size={'small'} stickyHeader>
                <TableHead>
                    <TableRow>
                        {headCells.map((headerCell) => (
                            <StyledTableCell key={headerCell.id}>
                                {headerCell.headerName}
                            </StyledTableCell>
                        ))}
                    </TableRow>
                </TableHead>
                <TableBody>
                    {rows.map((row) => (
                        <StyledTableRow key={row.code}>
                            <StyledTableCell component="th" scope="row">
                                <Stack direction={'row'} alignItems={'center'}>
                                    <Chip label={row.form || 'form'}/>
                                    <Divider flexItem orientation={'vertical'} sx={{mx: 2}}/>
                                    {row.tradeName}
                                </Stack>
                            </StyledTableCell>
                            <StyledTableCell component="th" scope="row">
                                {row.code}
                            </StyledTableCell>
                            <StyledTableCell style={{width: 160}} align="right">
                                {row.strength}
                            </StyledTableCell>
                            <StyledTableCell style={{width: 160}} align="right">
                                {row.dosageInitials}
                            </StyledTableCell>
                            <StyledTableCell style={{width: 160}} align="right">
                                {row.packSize}
                            </StyledTableCell>
                            <StyledTableCell style={{width: 160}} align="right">
                                {row.quantity}
                            </StyledTableCell>
                            <StyledTableCell style={{width: 160}} align="right">
                                {row.sellPrice}
                            </StyledTableCell>
                        </StyledTableRow>
                    ))}
                    {emptyRows > 0 && (
                        <StyledTableRow style={{height: 53 * emptyRows}}>
                            <StyledTableCell colSpan={6}/>
                        </StyledTableRow>
                    )}
                </TableBody>
            </Table>
        </TableContainer>
    );
}
