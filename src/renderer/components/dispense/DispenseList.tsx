import {
    Box,
    Button,
    ButtonGroup,
    Paper,
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableRow,
    Typography,
} from '@mui/material';
import {green, grey} from '@mui/material/colors';
import Delete from '@mui/icons-material/Delete';
import Edit from '@mui/icons-material/Edit';
import {formatAsMoney, totalFunc} from '../../common/Methods';
import {IDrug} from '../../redux/drugsReducer';
import {useDispense} from "../../context/DispenseProvider";
import React from "react";

interface HeadCell {
    id: string;
    numeric: boolean;
    disablePadding: boolean;
    label: string;
}

const headCells: readonly HeadCell[] = [
    {
        id: 'code',
        numeric: false,
        disablePadding: false,
        label: 'Code',
    },
    {id: 'descr', numeric: false, disablePadding: false, label: 'Description'},
    {id: 'strength', numeric: false, disablePadding: false, label: 'Strength'},
    {
        id: 'form',
        numeric: false,
        disablePadding: false,
        label: 'Form',
    },
    {id: 'dosage', numeric: false, disablePadding: false, label: 'Dosage'},
    {id: 'packSize', numeric: true, disablePadding: false, label: 'Pack Size'},
    {
        id: 'qty',
        numeric: true,
        disablePadding: false,
        label: 'Quantity',
    },
    {id: 'price', numeric: true, disablePadding: false, label: 'Price'},
];

const EnhancedTableHead = () => (
    <TableHead>
        <TableRow>
            {headCells.map((headCell) => (
                <TableCell
                    key={headCell.label}
                    sx={{fontWeight: 'bold'}}
                    align={headCell.numeric ? 'right' : 'left'}
                    padding={headCell.disablePadding ? 'none' : 'normal'}
                >
                    {headCell.label}
                </TableCell>
            ))}
        </TableRow>
    </TableHead>
);

const DispenseList = () => {

    const {dispenseList} = useDispense();


    function isSelected(code: number): boolean {
        return dispenseList.indexOf(code) !== -1;
    }

    // * deletes drug on button click
    function handleDeleteDrugs() {
        handleDelete(dispenseList.length - 1);
    }

    // * adds empty rows to keep table shape
    const emptyRows = 8 - Math.min(8, dispenseList.length);

    // * adds drugs to edit on button click
    const handleDrugEdit = () => {
        const toEdit = dispenseList.filter(
            (drug) => dispenseList.indexOf(drug.code) !== -1
        )[0];
        const newList = dispenseList.filter(
            (drug) => dispenseList.indexOf(drug.code) === -1
        );
        appendToEdit(toEdit);
    };

    // * add drugs to edit on row dbclick
    function handleDoubleClick(drug: Drug): void {
        const newList = dispenseList.filter(({code}) => code !== drug.code);
        appendToEdit(drug);
    }

    const handleKeyDown = (event: React.KeyboardEvent) => {
        if (event.key === 'Delete') {
            handleDeleteDrugs();
        }
    };

    return (
        <Paper
            elevation={2}
            sx={{
                overflow: 'hidden',
                height: 343,
                position: 'relative',
                overflowY: 'scroll',
                '& > ::-webkit-scrollbar': {
                    backgroundColor: 'background.paper',
                    float: 'right',
                },
                '& > ::-webkit-scrollbar-thumb': {
                    backgroundColor: 'background.paper',
                },
                '&:hover ::-webkit-scrollbar-thumb': {
                    backgroundColor: ({palette}) =>
                        palette.mode === 'light' ? grey[400] : '#555',
                },
            }}
        >
            <Table size="small" stickyHeader>
                <EnhancedTableHead/>
                <Paper
                    component="caption"
                    sx={{
                        position: 'sticky',
                        bottom: 0,
                        padding: '5px!important',
                    }}
                >
                    <Box sx={{display: 'flex', px: 2, justifyContent: 'space-between'}}>
                        <Box sx={{display: 'inherit'}}>
                            <Typography variant="h5" sx={{mr: 2}}>
                                Total:
                            </Typography>
                            <Typography variant="h5" sx={{color: green[300]}}>
                                {formatAsMoney(
                                    totalFunc(dispenseList.map((drug) => drug.sellPrice))
                                )}
                            </Typography>
                        </Box>
                        <Box>
                            <ButtonGroup variant="text">
                                <Button
                                    sx={{px: 1.5}}
                                    size="small"
                                    disabled={dispenseList.length === 0}
                                    startIcon={<Delete/>}
                                    onClick={() => handleDeleteDrugs()}
                                >
                                    Delete
                                </Button>
                                <Button
                                    sx={{px: 1.5}}
                                    size="small"
                                    disabled={!(dispenseList.length === 1)}
                                    onClick={() => handleDrugEdit()}
                                    startIcon={<Edit/>}
                                >
                                    Edit
                                </Button>
                            </ButtonGroup>
                        </Box>
                    </Box>
                </Paper>
                <TableBody>
                    {dispenseList.map((drug) => {
                        const rowKey = `dispensed-drug-${drug.code}`;
                        const isItemSelected = isSelected(+drug.code);
                        return (
                            <TableRow
                                key={rowKey}
                                hover
                                onClick={() => handleTableClick(drug)}
                                onDoubleClick={() => handleDoubleClick(drug)}
                                // sx={{ userSelect: 'none' }}
                                selected={isItemSelected}
                                onKeyDown={handleKeyDown}
                            >
                                <TableCell align="left">{drug.code}</TableCell>
                                <TableCell
                                    component="th"
                                    scope="row"
                                    sx={{textTransform: 'capitalize'}}
                                >
                                    {drug.tradeName}
                                </TableCell>
                                <TableCell sx={{textTransform: 'uppercase'}}>
                                    {drug.strength}{' '}
                                </TableCell>
                                <TableCell sx={{textTransform: 'uppercase'}}>
                                    {drug.form}
                                </TableCell>
                                <TableCell sx={{textTransform: 'uppercase'}}>
                                    {drug.dosageInitials}
                                </TableCell>
                                <TableCell align="center">{drug.packSize}</TableCell>
                                <TableCell align="right">{drug.quantity}</TableCell>
                                <TableCell align="right">{drug.sellPrice}</TableCell>
                            </TableRow>
                        );
                    })}
                    {emptyRows > 0 && (
                        <TableRow
                            style={{
                                height: 33 * emptyRows,
                            }}
                        >
                            <TableCell colSpan={8}/>
                        </TableRow>
                    )}
                </TableBody>
            </Table>
        </Paper>
    );
};

export default DispenseList;
