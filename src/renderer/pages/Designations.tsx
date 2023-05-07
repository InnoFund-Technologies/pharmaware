import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import {
  Box,
  Button,
  DialogActions,
  Divider,
  Grid,
  IconButton,
  TextField,
  Typography,
} from '@mui/material';
import { Add, Delete, Edit, Save } from '@mui/icons-material';
import { useAppSelector } from '../util/reduxHooks';
import { useDisplay } from '../context/DisplayProvider';

const Designations = () => {
  const designations = useAppSelector((state) => state.designations);
  const { handleModal } = useDisplay();

  return (
    <>
      <Grid container justifyContent="space-between" alignItems="center">
        <Grid item xs={7}>
          <Typography variant="h5" component="div">
            Designation
          </Typography>
        </Grid>
        <Grid item container xs={5} justifyContent="flex-end">
          <div>
            <Button
              onClick={() =>
                handleModal({
                  show: 'modal',
                  open: true,
                  data: {
                    title: 'Add New Designation',
                    children: (
                      <Box p={3}>
                        <TextField
                          fullWidth
                          type="text"
                          id="positionname"
                          label="Position Name"
                          variant="outlined"
                        />
                        <Box pt={3}>
                          <DialogActions>
                            <Button
                              startIcon={<Save />}
                              variant="contained"
                              color="primary"
                            >
                              Add
                            </Button>
                          </DialogActions>
                        </Box>
                      </Box>
                    ),
                  },
                })
              }
              startIcon={<Add />}
              variant="contained"
              color="primary"
            >
              Add Designation
            </Button>
          </div>
        </Grid>
      </Grid>
      <Box my={3}>
        <Divider />
      </Box>

      <TableContainer component={Paper} sx={{ pb: 2 }}>
        <Table sx={{ minWidth: 650 }}>
          <TableHead>
            <TableRow>
              <TableCell>ID</TableCell>
              <TableCell>Designation Name</TableCell>
              <TableCell align="right">Action</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {designations.map((dept) => (
              <TableRow key={dept.name}>
                <TableCell>{dept.id}</TableCell>
                <TableCell>{dept.name}</TableCell>
                <TableCell align="right" padding="none">
                  <IconButton size="small">
                    {' '}
                    <Edit />
                  </IconButton>
                  <Box display="inline-block" mx={2}>
                    <IconButton size="small">
                      {' '}
                      <Delete />
                    </IconButton>
                  </Box>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </>
  );
};

export default Designations;
