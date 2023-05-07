import PropTypes from 'prop-types';
import { Save } from '@mui/icons-material';
import { Button, Grid, Box } from '@mui/material';
import { DataList, DateInput } from '../../common/CustomInput';

interface UserShiftProps {
  operator: {
    name: string;
  }[];
  user: string;
}

const UserShift = ({ operator, user }: UserShiftProps) => (
  <Box p={3}>
    <Grid container spacing={2}>
      <Grid item xs={12}>
        <DataList
          id="operator"
          variant="outlined"
          label="Operator"
          options={operator.map(({ name }) => name)}
          defaultValue={user}
          placeholder="Operator"
        />
      </Grid>
      <Grid xs={6}>
        <DateInput
          disablePast
          inputVariant="outlined"
          id="date"
          placeholder="Date"
        />
      </Grid>
      <Grid xs={6}>
        <DataList
          label="Shift Type"
          variant="outlined"
          id="shift"
          options={[
            'First Shift',
            'Second Shift',
            'Third Shift',
            'Split Shift',
          ]}
          placeholder="Shift Type"
        />
      </Grid>
    </Grid>
    <Button startIcon={<Save />} variant="contained" color="primary">
      Save
    </Button>
  </Box>
);

UserShift.propTypes = {
  operator: PropTypes.arrayOf(
    PropTypes.shape({
      name: PropTypes.string,
    })
  ).isRequired,
  user: PropTypes.string.isRequired,
};

export default UserShift;
