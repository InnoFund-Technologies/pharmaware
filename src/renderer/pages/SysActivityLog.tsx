import * as React from 'react';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import { FilterList } from '@mui/icons-material';
import {
  IconButton,
  TablePagination,
  Toolbar,
  Tooltip,
  Typography,
} from '@mui/material';
import { formartAMPM } from '../common/Methods';
import Section from '../containers/Section';
import { useAppSelector } from '../util/reduxHooks';

interface Data {
  timein: string;
  timeout: string;
  userId: string;
  desc: string;
}

function createData(
  timein: string,
  timeout: string,
  userId: number,
  desc: string
): Data {
  return { timein, timeout, userId, desc };
}

const rows = [
  createData(formartAMPM(new Date()), formartAMPM(new Date()), 0, 'Shift'),
  createData(formartAMPM(new Date()), formartAMPM(new Date()), 1, 'Shift'),
  createData(formartAMPM(new Date()), formartAMPM(new Date()), 2, 'Shift'),
  createData(formartAMPM(new Date()), formartAMPM(new Date()), 1, 'Shift'),
  createData(formartAMPM(new Date()), formartAMPM(new Date()), 2, 'Shift'),
  createData(formartAMPM(new Date()), formartAMPM(new Date()), 0, 'Shift'),
  createData(formartAMPM(new Date()), formartAMPM(new Date()), 2, 'Shift'),
  createData(formartAMPM(new Date()), formartAMPM(new Date()), 0, 'Shift'),
  createData(formartAMPM(new Date()), formartAMPM(new Date()), 1, 'Shift'),
  createData(formartAMPM(new Date()), formartAMPM(new Date()), 2, 'Shift'),
  createData(formartAMPM(new Date()), formartAMPM(new Date()), 1, 'Shift'),
  createData(formartAMPM(new Date()), formartAMPM(new Date()), 0, 'Shift'),
  createData(formartAMPM(new Date()), formartAMPM(new Date()), 1, 'Shift'),
];

export const SysActivityLog = () => {
  const { operators } = useAppSelector((state) => state);
  const [page, setPage] = React.useState(0);
  const [rowsPerPage, setRowsPerPage] = React.useState(8);

  const handleChangePage = (_event: unknown, newPage: number) => {
    setPage(newPage);
  };
  console.log(operators);

  const handleChangeRowsPerPage = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const emptyRows =
    rowsPerPage - Math.min(rowsPerPage, rows.length - page * rowsPerPage);

  return (
    <Section>
      <Paper>
        <Toolbar className="navbar">
          <Typography variant="h6" id="tableTitle" component="div">
            Activity Log
          </Typography>

          <Tooltip title="Filter list">
            <IconButton aria-label="filter list">
              <FilterList />
            </IconButton>
          </Tooltip>
        </Toolbar>
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Time In</TableCell>
                <TableCell>Time Out</TableCell>
                <TableCell>User</TableCell>
                <TableCell>Description</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {rows
                .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                .map((row, index) => {
                  const key = `logactivity-${index}`;
                  return (
                    <TableRow key={key}>
                      <TableCell>{row.timein}</TableCell>
                      <TableCell>{row.timeout}</TableCell>
                      <TableCell>dsd</TableCell>
                      <TableCell>{row.desc}</TableCell>
                    </TableRow>
                  );
                })}
              {emptyRows > 0 && (
                <TableRow style={{ height: 53 * emptyRows }}>
                  <TableCell colSpan={6} />
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
        <TablePagination
          rowsPerPageOptions={[7, 10, 25]}
          component="div"
          count={rows.length}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
        />
      </Paper>
    </Section>
  );
};

export default SysActivityLog;
