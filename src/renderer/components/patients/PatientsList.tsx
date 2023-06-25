import * as React from 'react';
import Box from '@mui/material/Box';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import Paper from '@mui/material/Paper';
import IconButton from '@mui/material/IconButton';
import TableRowActions, {
    TableCellActions,
} from '../../common/TableRowActions';
import HistoryIcon from '@mui/icons-material/History';
import VisibilityIcon from '@mui/icons-material/Visibility';
import EditIcon from '@mui/icons-material/Edit';
import {Link, useNavigate} from 'react-router-dom';
import StyledTooltip from '../../common/StyledTooltip';
import {useAppSelector} from '../../util/reduxHooks';
import {useAction} from '../../util/hooks';
import {useDisplay} from '../../context/DisplayProvider';
import {IPatient} from '../../interface'
import EnhancedTableToolbar from "../tables/EnhancedTableToolbar";
import EnhancedTableHead from "../tables/EnhancedTableHead";
import {usePreferences, useStableSort} from "@renderer/context/UtilityProvider";

interface HeadCell {
    id: keyof IPatient;
    label: string;
    numeric: boolean;
    align?: 'left' | 'right';
    hasSort: boolean;
}

const headCells: readonly HeadCell[] = [
    {
        align: 'left',
        id: 'id',
        numeric: false,
        label: 'ID',
        hasSort: false,
    },
    {
        align: 'left',
        id: 'name',
        numeric: false,
        label: 'Name',
        hasSort: true,
    },
    {
        id: 'dateOfBirth',
        numeric: false,
        label: 'D.O.B',
        hasSort: true,
    },
    {
        align: 'left',
        id: 'gender',
        numeric: false,
        label: 'Gender',
        hasSort: false,
    },
    {
        align: 'right',
        id: 'mobile',
        numeric: true,
        label: 'Phone Number',
        hasSort: false,
    },
    {
        align: 'left',
        id: 'medicalAidNumber',
        numeric: false,
        label: 'Medical Aid',
        hasSort: false,
    },
];
type Order = 'asc' | 'desc';

export default function EnhancedTable() {
    const navigate = useNavigate();
    const [order, setOrder] = React.useState<Order>('asc');
    const [orderBy, setOrderBy] = React.useState<keyof IPatient>('id');
    const [selected] = React.useState<readonly string[]>([]);
    const patients = useAppSelector((state) => state.patients);
    const {setPatient} = useAction()
    const {dense} = usePreferences();
    const {handleModal} = useDisplay();
    const {stableSort} = useStableSort();

    const handleRequestSort = (
        _event: React.MouseEvent<unknown>,
        property: keyof IPatient
    ) => {
        const isAsc = orderBy === property && order === 'asc';
        setOrder(isAsc ? 'desc' : 'asc');
        setOrderBy(property);
    };

    // const handleViewPatient = (patient: IPatient) =>
    // if (action === 'history') {
    //     return handleModal({show: 'modal.patient-history'});
    // }
    // if (action === 'edit') {
    //     return handleModal({show: 'patientData'});
    // }
    // return navigate(`/dispensing/dispense/${action}`);

    const handleViewPatient = (patient: IPatient) => {
        setPatient(patient);
        console.log(`/dispensing/patients/${patient.id}`)
        return navigate(`/dispensing/patients/${patient.id}`)
    }

    return (
        <Box sx={{width: '100%'}}>
            <Paper sx={{width: '100%', mb: 2, pb: 2}}>
                <EnhancedTableToolbar numSelected={selected.length}/>
                <TableContainer>
                    <Table
                        sx={{minWidth: 750}}
                        aria-labelledby="tableTitle"
                        size={dense ? 'small' : 'medium'}
                    >
                        <EnhancedTableHead
                            order={order}
                            headCells={headCells}
                            orderBy={orderBy}
                            onRequestSort={handleRequestSort}
                        />
                        <TableBody>
                            {stableSort(patients, order, orderBy).map((patient, index) => {
                                return (
                                    <TableRowActions
                                        hover
                                        role="checkbox"
                                        tabIndex={-1}
                                        key={patient.id}
                                    >
                                        <TableCell onClick={() => handleViewPatient(patient)}>
                                            {index + 1}
                                        </TableCell>
                                        <TableCell
                                            sx={{whiteSpace: 'nowrap'}}
                                            onClick={() => handleViewPatient(patient)}
                                        >
                                            {patient.name}
                                        </TableCell>
                                        <TableCell onClick={() => handleViewPatient(patient)}>
                                            {patient.dateOfBirth}
                                        </TableCell>
                                        <TableCell onClick={() => handleViewPatient(patient)}>
                                            {patient.gender}
                                        </TableCell>
                                        <TableCell align="right">{patient.mobile}</TableCell>
                                        <TableCell
                                            sx={{textTransform: 'capitalize'}}
                                            onClick={() => handleViewPatient(patient)}
                                        >
                                            {patient.medicalAidNumber}
                                        </TableCell>
                                        <TableCell onClick={() => handleViewPatient(patient)}>
                                            {`${patient.address.house} ${patient.address.city}`}
                                        </TableCell>
                                        <TableCellActions>
                                            <StyledTooltip placement="top" title="history">
                                                <IconButton
                                                    size="small"
                                                    onClick={() => handleViewPatient(patient)}
                                                >
                                                    <HistoryIcon/>
                                                </IconButton>
                                            </StyledTooltip>
                                            <StyledTooltip placement="top" title="View Profile">
                                                <Link to={`${index}`}>
                                                    <IconButton
                                                        size="small"
                                                        onClick={() => handleViewPatient(patient)}
                                                    >
                                                        <VisibilityIcon/>
                                                    </IconButton>
                                                </Link>
                                            </StyledTooltip>
                                            <StyledTooltip placement="top" title="Edit Patient">
                                                <Link to={`${index}`}>
                                                    <IconButton size="small">
                                                        <EditIcon/>
                                                    </IconButton>
                                                </Link>
                                            </StyledTooltip>
                                        </TableCellActions>
                                    </TableRowActions>
                                );
                            })}
                        </TableBody>
                    </Table>
                </TableContainer>
            </Paper>
        </Box>
    );
}
