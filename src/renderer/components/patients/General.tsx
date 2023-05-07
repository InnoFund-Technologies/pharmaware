import { Button, Grid, TextField, Typography } from '@mui/material';
import { DateInput, MetricInput } from '../../common/CustomInput';
import { useDispense } from '../../context/DispenseProvider';
import Datalist from '../customInput/Datalist';

interface Props {
  formOptions: {
    gender: string[];
    prefixes: string[];
  };
  measurement: {
    heightUnits: string;
    weightUnits: string;
  };
  handleChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
}

const General = ({ handleChange, measurement, formOptions }: Props) => {
  const { patient } = useDispense();
  const {
    name,
    dob,
    gender,
    prefix,
    id,
    sufix,
    height,
    weight,
    email,
    address,
    mobile,
  } = patient;

  return (
    <Grid container spacing={3}>
      <Grid
        item
        xs={12}
        container
        alignItems="center"
        justifyContent="space-between"
      >
        <Typography variant="h6" color="text.secondary">
          Personal Details
        </Typography>
        <span>
          <Button variant="outlined">Edit Details</Button>
        </span>
      </Grid>
      <Grid item xs={4}>
        <TextField
          fullWidth
          size="small"
          name="id"
          value={id}
          onChange={handleChange}
          variant="outlined"
          label="Patient ID"
          disabled
        />
      </Grid>
      <Grid item xs={4}>
        <Datalist
          variant="outlined"
          name="prefix"
          autoSelect
          size="small"
          value={prefix}
          onChange={handleChange}
          options={formOptions.prefixes}
          label="Prefix"
        />
      </Grid>
      <Grid item xs={4}>
        <TextField
          fullWidth
          size="small"
          name="sufix"
          value={sufix}
          onChange={handleChange}
          variant="outlined"
          label="Sufix"
        />
      </Grid>
      <Grid item xs={6}>
        <TextField
          fullWidth
          size="small"
          name="name"
          value={name}
          onChange={handleChange}
          variant="outlined"
          label="Full name"
        />
      </Grid>
      <Grid item xs={3}>
        <Datalist
          variant="outlined"
          size="small"
          name="gender"
          value={gender}
          onChange={handleChange}
          autoSelect
          options={formOptions.gender}
          label="Gender"
        />
      </Grid>
      <Grid item xs={3}>
        <DateInput
          size="small"
          name="dob"
          variant="dialog"
          inputProps={{
            fullWidth: true,
            size: 'small',
          }}
          onChange
          value={dob}
          inputVariant="outlined"
          disableFuture
          label="DOB"
        />
      </Grid>
      <Grid item xs={3}>
        <MetricInput
          size="small"
          name="height"
          variant="outlined"
          value={height}
          onChange={handleChange}
          fullWidth
          adornment={measurement.heightUnits}
          label="Height"
        />
      </Grid>
      <Grid item xs={3}>
        <MetricInput
          size="small"
          name="weight"
          variant="outlined"
          value={weight}
          onChange={handleChange}
          fullWidth
          adornment={measurement.weightUnits}
          label="Weight"
        />
      </Grid>
      <Grid item xs={3}>
        <TextField
          size="small"
          name="tel"
          variant="outlined"
          value={mobile}
          onChange={handleChange}
          fullWidth
          label="Tel"
        />
      </Grid>
      <Grid item xs={3}>
        <TextField
          size="small"
          name="email"
          variant="outlined"
          value={email}
          onChange={handleChange}
          fullWidth
          label="Email"
        />
      </Grid>
      <Grid item xs={6}>
        <TextField
          size="small"
          name="house"
          variant="outlined"
          value={address.house}
          onChange={handleChange}
          fullWidth
          label="Address"
        />
      </Grid>
      <Grid item xs={3}>
        <TextField
          size="small"
          name="house"
          variant="outlined"
          value={address.city}
          onChange={handleChange}
          fullWidth
          label="City"
        />
      </Grid>
      <Grid item xs={3}>
        <Datalist
          variant="outlined"
          size="small"
          name="state"
          value={address.state}
          onChange={handleChange}
          autoSelect
          options={[
            'Bulawayo',
            'Harare',
            'Manicaland Mutare',
            'Mashonaland Central',
            'Mashonaland East',
            'Mashonaland West',
            'Masvingo',
            'Matabeleland North',
            'Matabeleland South',
            'Midlands',
          ]}
          label="State"
        />
      </Grid>
    </Grid>
  );
};

export default General;
