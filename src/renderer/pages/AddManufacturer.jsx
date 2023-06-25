import * as React from 'react';
import PropTypes from 'prop-types';
import {
  Box,
  Button, Container,
  DialogActions,
  Divider,
  Grid,
  Tab,
  Tabs,
  TextField,
  Typography,
} from '@mui/material';
import { Save } from '@mui/icons-material';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import AppTabPanel from '../common/AppTabPanel';
import { DataList } from '../common/CustomInput';
import StyledTextArea from '../common/StyledTextArea';

function createData(name, calories, fat, carbs, protein) {
  return { name, calories, fat, carbs, protein };
}

const rows = [
  createData('Frozen yoghurt', 159, 6.0, 24, 4.0),
  createData('Ice cream sandwich', 237, 9.0, 37, 4.3),
  createData('Eclair', 262, 16.0, 24, 6.0),
  createData('Cupcake', 305, 3.7, 67, 4.3),
  createData('Gingerbread', 356, 16.0, 49, 3.9),
];

const MfrTable = ({ manufacturer }) => (
  <TableContainer component={Paper}>
    <Table sx={{ minWidth: 650 }} aria-label="simple table">
      <TableHead>
        <TableRow>
          <TableCell>Name</TableCell>
          <TableCell align="right">Calories</TableCell>
          <TableCell align="right">Fat&nbsp;(g)</TableCell>
          <TableCell align="right">Carbs&nbsp;(g)</TableCell>
          <TableCell align="right">Protein&nbsp;(g)</TableCell>
        </TableRow>
      </TableHead>
      <TableBody>
        {manufacturer.map((row) => (
          <TableRow
            key={row.name}
            sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
          >
            <TableCell component="th" scope="row">
              {row.name}
            </TableCell>
            <TableCell align="right">{row.calories}</TableCell>
            <TableCell align="right">{row.fat}</TableCell>
            <TableCell align="right">{row.carbs}</TableCell>
            <TableCell align="right">{row.protein}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  </TableContainer>
);

MfrTable.propTypes = {
  manufacturer: PropTypes.arrayOf(PropTypes.shape({})).isRequired,
};
const Form = ({ handleSubmit }) => (
  <Box component="form" p={2} onSubmit={handleSubmit}>
    <Grid container alignItems="center" spacing={3}>
      <Grid item xs={6}>
        <TextField
          required
          fullWidth
          variant="outlined"
          size="small"
          id="mfr_name"
          label="Manufacturer name"
        />
      </Grid>

      <Grid item xs={6} lg={3}>
        <TextField
          required
          type="number"
          fullWidth
          variant="outlined"
          size="small"
          id="mfr_mobilenumber"
          label="Mobile number"
        />
      </Grid>
      <Grid item xs={6}>
        <TextField
          required
          fullWidth
          type="email"
          variant="outlined"
          size="small"
          id="mfr_emailaddr1"
          label="Email Address 1"
        />
      </Grid>
      <Grid item xs={6}>
        <TextField
          required
          fullWidth
          type="email"
          variant="outlined"
          size="small"
          id="mfr_emailaddr2"
          label="Email Address 2"
        />
      </Grid>
      <Grid item xs={6}>
        <TextField
          required
          fullWidth
          type="number"
          variant="outlined"
          size="small"
          id="mfr_emailaddr2"
          label="Phone"
        />
      </Grid>
      <Grid item xs={6}>
        <TextField
          required
          fullWidth
          type="number"
          variant="outlined"
          size="small"
          id="mfr_contact"
          label="Contact"
        />
      </Grid>
      <Grid container alignItems="center" item xs={6}>
        <StyledTextArea minRows={2} id="mfr_addr1" placeholder="Address 1" />
      </Grid>
      <Grid container alignItems="center" item xs={6}>
        <StyledTextArea minRows={2} id="mfr_addr2" placeholder="Address 2" />
      </Grid>
      <Grid item xs={6}>
        <TextField
          required
          fullWidth
          type="number"
          variant="outlined"
          size="small"
          id="mfr_fax"
          label="Fax"
        />
      </Grid>
      <Grid item xs={6}>
        <TextField
          required
          fullWidth
          type="number"
          variant="outlined"
          size="small"
          id="mfr_numpacks"
          label="Number of packs"
        />
      </Grid>
      <Grid item xs={6}>
        <TextField
          required
          fullWidth
          variant="outlined"
          size="small"
          id="mfr_city"
          label="City"
        />
      </Grid>
      <Grid item xs={6}>
        <DataList
          fullWidth
          size="small"
          variant="outlined"
          defaultValue="Bulawayo"
          autoSelect
          options={[
            'Bulawayo',
            'Harare',
            'Manicaland',
            'Mashonaland Central',
            'Mashonaland East',
            'Mashonaland West',
            'Masvingo',
            'Matabeleland North',
            'Matabeleland South',
          ]}
        />
      </Grid>
      <Grid item xs={6} lg={4}>
        <TextField
          required
          fullWidth
          type="number"
          variant="outlined"
          size="small"
          id="mfr_zip"
          label="Zip"
        />
      </Grid>
    </Grid>
    <DialogActions>
      {' '}
      <Button
        type="submit"
        startIcon={<Save />}
        variant="contained"
        color="primary"
      >
        Add Manufacturer
      </Button>
    </DialogActions>
  </Box>
);
Form.propTypes = {
  handleSubmit: PropTypes.func.isRequired,
};
const AddManufacturer = () => {
  const [value, setValue] = React.useState(0);

  const handleSubmint = () => {};

  const handleChange = (_event, newValue) => {
    setValue(newValue);
  };

  return (
    <Container>
      <Box p={2} alignItems="center">
        <Typography variant="h5" component="div">
          {value === 0 ? 'Add New Manufacturer' : 'Manufacturer List'}
        </Typography>
      </Box>
      <Box mb={1}>
        <Divider />
      </Box>
      <Box mb={1}>
        <Paper component="div">
          <Tabs
            variant="scrollable"
            value={value}
            scrollButtons="auto"
            indicatorColor="primary"
            textColor="primary"
            onChange={handleChange}
            aria-label="nav tabs example"
          >
            <Tab
              disableRipple
              label={<Typography variant="body1">Add Manufacturer</Typography>}
              id={`nav-tab-${0}`}
              aria-controls={`nav-tabpanel-${0}`}
            />
            <Tab
              disableRipple
              label={<Typography variant="body1">Manufacturer List</Typography>}
              id={`nav-tab-${1}`}
              aria-controls={`nav-tabpanel-${1}`}
            />
          </Tabs>
        </Paper>
      </Box>
      <Paper>
        <AppTabPanel index={0} tabValue={value}>
          {' '}
          <Form handleSubmit={handleSubmint} />
        </AppTabPanel>
        <AppTabPanel index={1} tabValue={value}>
          {' '}
          <MfrTable manufacturer={rows} />
        </AppTabPanel>
      </Paper>
    </Container>
  );
};
export default AddManufacturer;
