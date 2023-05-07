import * as React from 'react';
import { alpha } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import TableSortLabel from '@mui/material/TableSortLabel';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Paper from '@mui/material/Paper';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import DeleteIcon from '@mui/icons-material/Delete';
import FilterListIcon from '@mui/icons-material/FilterList';
import { visuallyHidden } from '@mui/utils';
import TableRowActions, {
  TableCellActions,
} from '../../common/TableRowActions';
import HistoryIcon from '@mui/icons-material/History';
import VisibilityIcon from '@mui/icons-material/Visibility';
import EditIcon from '@mui/icons-material/Edit';
import { Link, useNavigate } from 'react-router-dom';
import StyledTooltip from '../../common/StyledTooltip';
import { Patient } from '../../redux/patientsReducer';
import { useAppSelector } from '../../util/reduxHooks';
import { usePrefs } from '../../context/PrefsProvider';
import { useSort } from '../../util/hooks';
import { useDisplay } from '../../context/DisplayProvider';
import { useDispense } from '../../context/DispenseProvider';

interface HeadCell {
  id: keyof Patient;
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
    id: 'dob',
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
    id: 'medAidNum',
    numeric: false,
    label: 'Medical Aid',
    hasSort: false,
  },
];
type Order = 'asc' | 'desc';
interface EnhancedTableProps {
  onRequestSort: (
    event: React.MouseEvent<unknown>,
    property: keyof Patient
  ) => void;
  order: Order;
  orderBy: string;
}

function EnhancedTableHead(props: EnhancedTableProps) {
  const { order, orderBy, onRequestSort } = props;

  const createSortHandler =
    (property: keyof Patient) => (event: React.MouseEvent<unknown>) => {
      onRequestSort(event, property);
    };

  return (
    <TableHead>
      <TableRow>
        {headCells.map((headCell) => (
          <TableCell
            key={headCell.id}
            align={headCell.numeric ? 'right' : 'left'}
            sortDirection={orderBy === headCell.id ? order : false}
          >
            <TableSortLabel
              active={orderBy === headCell.id}
              direction={orderBy === headCell.id ? order : 'asc'}
              onClick={createSortHandler(headCell.id)}
            >
              {headCell.label}
              {orderBy === headCell.id ? (
                <Box component="span" sx={visuallyHidden}>
                  {order === 'desc' ? 'sorted descending' : 'sorted ascending'}
                </Box>
              ) : null}
            </TableSortLabel>
          </TableCell>
        ))}
        <TableCell>Addreess</TableCell>
      </TableRow>
    </TableHead>
  );
}

interface EnhancedTableToolbarProps {
  numSelected: number;
}

const EnhancedTableToolbar = (props: EnhancedTableToolbarProps) => {
  const { numSelected } = props;

  return (
    <Toolbar
      sx={{
        pl: { sm: 2 },
        pr: { xs: 1, sm: 1 },
        ...(numSelected > 0 && {
          bgcolor: (theme) =>
            alpha(
              theme.palette.primary.main,
              theme.palette.action.activatedOpacity
            ),
        }),
      }}
    >
      {numSelected > 0 ? (
        <Typography
          sx={{ flex: '1 1 100%' }}
          color="inherit"
          variant="subtitle1"
          component="div"
        >
          {numSelected} selected
        </Typography>
      ) : (
        <Typography
          sx={{ flex: '1 1 100%' }}
          variant="h6"
          id="tableTitle"
          component="div"
        >
          Nutrition
        </Typography>
      )}
      {numSelected > 0 ? (
        <Tooltip title="Delete">
          <IconButton>
            <DeleteIcon />
          </IconButton>
        </Tooltip>
      ) : (
        <Tooltip title="Filter list">
          <IconButton>
            <FilterListIcon />
          </IconButton>
        </Tooltip>
      )}
    </Toolbar>
  );
};

export default function EnhancedTable() {
  const navigate = useNavigate();
  const [order, setOrder] = React.useState<Order>('asc');
  const [orderBy, setOrderBy] = React.useState<keyof Patient>('id');
  const [selected] = React.useState<readonly string[]>([]);
  const patients = useAppSelector((state) => state.patients);
  const { dense } = usePrefs();
  const { handleModal } = useDisplay();
  const sort = useSort();
  const { setFieldValues } = useDispense();

  const handleRequestSort = (
    _event: React.MouseEvent<unknown>,
    property: keyof Patient
  ) => {
    const isAsc = orderBy === property && order === 'asc';
    setOrder(isAsc ? 'desc' : 'asc');
    setOrderBy(property);
  };

  const handleActionClick = (action: string | number) => {
    if (action === 'history') {
      return handleModal({ show: 'modal.patient-history' });
    }
    if (action === 'edit') {
      return handleModal({ show: 'patientData' });
    }
    return navigate(`/dispensing/dispense/${action}`);
  };

  const handleViewPatient = (patient: Patient) =>
    setFieldValues.Patient(patient);

  return (
    <Box sx={{ width: '100%' }}>
      <Paper sx={{ width: '100%', mb: 2, pb: 2 }}>
        <EnhancedTableToolbar numSelected={selected.length} />
        <TableContainer>
          <Table
            sx={{ minWidth: 750 }}
            aria-labelledby="tableTitle"
            size={dense ? 'small' : 'medium'}
          >
            <EnhancedTableHead
              order={order}
              orderBy={orderBy}
              onRequestSort={handleRequestSort}
            />
            <TableBody>
              {sort(patients, order, orderBy).map((patient, index) => {
                return (
                  <TableRowActions
                    hover
                    role="checkbox"
                    tabIndex={-1}
                    key={patient.id}
                  >
                    <TableCell onClick={() => handleActionClick(index)}>
                      {index + 1}
                    </TableCell>
                    <TableCell
                      sx={{ whiteSpace: 'nowrap' }}
                      onClick={() => handleActionClick(index)}
                    >
                      {patient.name}
                    </TableCell>
                    <TableCell onClick={() => handleActionClick(index)}>
                      {patient.dob}
                    </TableCell>
                    <TableCell onClick={() => handleActionClick(index)}>
                      {patient.gender}
                    </TableCell>
                    <TableCell align="right">{patient.mobile}</TableCell>
                    <TableCell
                      sx={{ textTransform: 'capitalize' }}
                      onClick={() => handleActionClick(index)}
                    >
                      {patient.medAidNum}
                    </TableCell>
                    <TableCell onClick={() => handleActionClick(index)}>
                      {`${patient.address.house} ${patient.address.city}`}
                    </TableCell>
                    <TableCellActions>
                      <StyledTooltip placement="top" title="history">
                        <IconButton
                          size="small"
                          onClick={() => handleActionClick('history')}
                        >
                          <HistoryIcon />
                        </IconButton>
                      </StyledTooltip>
                      <StyledTooltip placement="top" title="View Profile">
                        <Link to={`${index}`}>
                          <IconButton
                            size="small"
                            onClick={() => handleViewPatient(patient)}
                          >
                            <VisibilityIcon />
                          </IconButton>
                        </Link>
                      </StyledTooltip>
                      <StyledTooltip placement="top" title="Edit Patient">
                        <Link to={`${index}`}>
                          <IconButton size="small">
                            <EditIcon />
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
