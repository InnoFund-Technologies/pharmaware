import * as React from 'react';
import PropTypes from 'prop-types';
import {
    IconButton,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    styled,
    Checkbox,
} from '@mui/material';
import {Visibility} from '@mui/icons-material';
import {formatAsMoney, totalFunc} from '../../common/Methods';
import TableRowActions, {
    TableCellActions,
} from '../../common/TableRowActions';
import {useDisplay} from '../../context/DisplayProvider';
import {useAppSelector} from '../../util/reduxHooks';

interface HeadCell {
    align: 'left' | 'center' | 'right';
    id: string;
    disablePadding: boolean;
    label: string;
}

const headCells: readonly HeadCell[] = [
    {
        align: 'left',
        id: 'patientName',
        disablePadding: false,
        label: 'Patient Name',
    },
    {
        align: 'left',
        id: 'date',
        disablePadding: false,
        label: 'Date/Time',
    },
    {
        align: 'right',
        id: 'rx',
        disablePadding: false,
        label: 'Rx',
    },
    {
        align: 'right',
        id: 'repeats',
        disablePadding: false,
        label: 'Repeats',
    },
    {
        align: 'left',
        id: 'operator',
        disablePadding: false,
        label: 'Operator',
    },
    {
        align: 'center',
        id: 'status',
        disablePadding: false,
        label: 'Status',
    },
    {
        align: 'right',
        id: 'price',
        disablePadding: false,
        label: 'Amount',
    },
];

const StyledRow = styled(TableRowActions)(({theme}) => ({
    position: 'relative',
    '&:hover': {
        '& .tr-actions': {
            display: 'flex',
        },
    },
    highlight:
        theme.palette.mode === 'light'
            ? {
                color: theme.palette.primary.main,
                backgroundColor: '#007bff3b',
            }
            : {
                color: theme.palette.text.primary,
                backgroundColor: '#007bff3b',
            },
}));

interface TransactionsTableProps {
    transStatus: string;
}

const TransactionsTable = ({transStatus}: TransactionsTableProps) => {
    const [selected, setSelected] = React.useState<string | []>([]);
    const {handleModal} = useDisplay();
    const sales = useAppSelector((state) => state.sales);

    const handleSelectAllClick = (event: React.ChangeEvent<HTMLInputElement>) => {
        if (event.target.checked) {
            const newSelected = sales.map((n) => n.id);
            setSelected(newSelected);
            return;
        }
        setSelected([]);
    };

    const filterBy = (arr: { status: string }[]) => {
        if (transStatus !== 'all') {
            return arr.filter((row) => row.status === transStatus);
        }
        return arr;
    };

    const handleClick = (_event: React.MouseEvent<unknown>, name: string) => {
        const selectedIndex = selected.indexOf(name);
        let newSelected: readonly string[] = [];

        if (selectedIndex === -1) {
            newSelected = newSelected.concat(selected, name);
        } else if (selectedIndex === 0) {
            newSelected = newSelected.concat(selected.slice(1));
        } else if (selectedIndex === selected.length - 1) {
            newSelected = newSelected.concat(selected.slice(0, -1));
        } else if (selectedIndex > 0) {
            newSelected = newSelected.concat(
                selected.slice(0, selectedIndex),
                selected.slice(selectedIndex + 1)
            );
        }

        setSelected(newSelected);
    };

    const isSelected = (id: string) => selected.indexOf(id) !== -1;

    const showReceipt = (id: string) =>
        handleModal({
            show: `modal.receipts_${id}`,
        });

    return (
        <TableContainer>
            <Table>
                <TableHead>
                    <TableRow>
                        <TableCell padding="checkbox">
                            <Checkbox
                                indeterminate={
                                    selected.length > 0 && selected.length < sales.length
                                }
                                checked={sales.length > 0 && selected.length === sales.length}
                                onChange={handleSelectAllClick}
                            />
                        </TableCell>
                        {headCells.map((headCell) => (
                            <TableCell
                                key={headCell.id}
                                align={headCell.align}
                                padding={headCell.disablePadding ? 'none' : 'normal'}
                            >
                                {headCell.label}
                            </TableCell>
                        ))}
                    </TableRow>
                </TableHead>
                <TableBody>
                    {filterBy(sales).map((sale, index) => {
                        const key = `sale-history-sale-${index}`;
                        return (
                            <StyledRow
                                key={key}
                                hover
                                tabIndex={-1}
                                role="checkbox"
                                selected={isSelected(sale.id)}
                            >
                                <TableCell
                                    onClick={(e) => handleClick(e, sale.id)}
                                    padding="checkbox"
                                >
                                    <Checkbox checked={isSelected(sale.id)}/>
                                </TableCell>
                                <TableCell
                                    onClick={(e) => handleClick(e, sale.id)}
                                    align="left"
                                >
                                    {sale.name}
                                </TableCell>
                                <TableCell
                                    onClick={(e) => handleClick(e, sale.id)}
                                    component="th"
                                    scope="row"
                                >
                                    {sale.date}
                                </TableCell>
                                <TableCell
                                    onClick={(e) => handleClick(e, sale.id)}
                                    align="right"
                                >
                                    {sale.rx}
                                </TableCell>
                                <TableCell
                                    onClick={(e) => handleClick(e, sale.id)}
                                    align="right"
                                >
                                    {sale.repeats}
                                </TableCell>
                                <TableCell>{sale.operator}</TableCell>
                                <TableCell
                                    onClick={(e) => handleClick(e, sale.id)}
                                    align="center"
                                >
                                    {sale.status}
                                </TableCell>
                                <TableCell
                                    onClick={(e) => handleClick(e, sale.id)}
                                    align="right"
                                >
                                    {formatAsMoney(
                                        totalFunc(sale.drugs.map((drug) => drug.sellPrice))
                                    )}
                                </TableCell>
                                <TableCellActions>
                                    <IconButton onClick={() => showReceipt(sale.id)} size="small">
                                        <Visibility/>
                                    </IconButton>
                                </TableCellActions>
                            </StyledRow>
                        );
                    })}
                </TableBody>
            </Table>
        </TableContainer>
    );
};

export default TransactionsTable;

TransactionsTable.propTypes = {
    transStatus: PropTypes.string.isRequired,
};
