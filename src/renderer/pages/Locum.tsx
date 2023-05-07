import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import {
  Avatar,
  Box,
  Button,
  Grid,
  IconButton,
  Typography,
} from '@mui/material';
import { Add, DeleteOutline } from '@mui/icons-material';
import Section from '../containers/Section';
import { useAppSelector } from '../util/reduxHooks';

export const Locum = () => {
  const locums = useAppSelector((state) => state.locumns);

  return (
    <Section>
      <Box mb={3} mt={1}>
        <Grid container spacing={2}>
          <Grid container item xs={7} lg={8}>
            <Typography variant="h6" id="transactions" component="div">
              Locum Management
            </Typography>
          </Grid>
          <Grid item container xs={5} lg={4} justifyContent="flex-end">
            <Button variant="contained" color="primary" startIcon={<Add />}>
              Add Locum
            </Button>
          </Grid>
        </Grid>
      </Box>
      <TableContainer component={Paper}>
        <Table sx={{ minWidth: 650 }} aria-label="simple table">
          <TableHead>
            <TableRow>
              <TableCell>Name</TableCell>
              <TableCell align="right">Mobile</TableCell>
              <TableCell align="right">Hours&nbsp;Assigned</TableCell>
              <TableCell align="right">Hours&nbsp;Worked</TableCell>
              <TableCell>Email</TableCell>
              <TableCell>Action</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {locums.map((loc) => (
              <TableRow
                key={loc.employeeID}
                sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
              >
                <TableCell padding="none" component="th" scope="row">
                  <Box display="flex" paddingLeft={2} alignItems="center">
                    <Box>
                      <Avatar>
                        {/* {name.split(' ')[0].charAt(0) +
                                          name.split(' ')[1].charAt(0)} */}
                      </Avatar>
                    </Box>
                    <Box paddingLeft={2}>{`${loc.name}`}</Box>
                  </Box>
                </TableCell>
                <TableCell align="right">{loc.mobile}</TableCell>
                <TableCell align="right">{loc.hoursAssigned}</TableCell>
                <TableCell align="right">{loc.hoursWorked}</TableCell>
                <TableCell>{loc.email}</TableCell>
                <TableCell>
                  <IconButton aria-label="expand row" size="small">
                    <DeleteOutline />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Section>
  );
};

export default Locum;
