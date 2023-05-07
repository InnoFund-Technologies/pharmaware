import * as React from 'react';
import Autocomplete from '@mui/material/Autocomplete';
import {
  Checkbox,
  FormControl,
  FormControlLabel,
  FormLabel,
  IconButton,
  InputAdornment,
  Radio,
  RadioGroup,
  Switch,
  TextField,
} from '@mui/material';
import { Visibility, VisibilityOff } from '@mui/icons-material';
import { DesktopDatePicker } from '@mui/x-date-pickers';
import DateProvider from "../containers/DateProvider";

const CustomInput = {
  Date: function Date(props) {
    const { value, label, inputProps, ...other } = props;
    return (
      <DateProvider>
        <DesktopDatePicker
          {...other}
          views={['year', 'month', 'day']}
          value={value}
          renderInput={(params) => (
            <TextField
              {...params}
              {...inputProps}
              label={label}
              helperText={null}
            />
          )}
        />
      </DateProvider>
    );
  },
  DataList: function Data_List(props) {
    const { label, style, rootStyles, variant, ...other } = props;
    return (
      <Autocomplete
        {...other}
        style={{ rootStyles }}
        disableClearable
        autoHighlight
        openOnFocus
        renderInput={(params) => (
          <TextField {...params} {...{ style, variant, label }} />
        )}
      />
    );
  },

  RadioButtons: function Radio_Buttons(props) {
    const { label, options, labelPlacement, disabled, ...other } = props;

    return (
      <FormControl component="fieldset">
        <FormLabel component="legend" className="text-dark">
          {label}
        </FormLabel>
        <RadioGroup {...other}>
          {options.map((opt, index) => {
            const key = `${opt + index}`;
            return (
              <FormControlLabel
                key={key}
                labelPlacement={labelPlacement}
                disabled={disabled}
                value={opt.replace(' ', '-')}
                label={opt}
                control={<Radio />}
              />
            );
          })}
        </RadioGroup>
      </FormControl>
    );
  },

  CheckBox: function Check_Box(props) {
    const { label, ...other } = props;

    return label ? (
      <FormControlLabel label={label} control={<Checkbox {...other} />} />
    ) : (
      <Checkbox {...other} />
    );
  },

  SwitchButton: function Switch_Button(props) {
    const { label, ...other } = props;
    return label ? (
      <FormControlLabel {...props} control={<Switch {...other} />} />
    ) : (
      <Switch {...other} />
    );
  },

  MetricInput: function Metric_Input(props) {
    const { adornment, ...other } = props;
    return (
      <TextField
        {...other}
        type="number"
        InputProps={{
          endAdornment: (
            <InputAdornment position="end">{adornment}</InputAdornment>
          ),
        }}
      />
    );
  },

  PassWord: function Pass_word(props) {
    const { showPassword, setShowPassword, noVisibility, ...other } = props;

    return (
      <TextField
        {...other}
        type={showPassword ? 'text' : 'password'}
        {...(!noVisibility && {
          InputProps: {
            endAdornment: (
              <InputAdornment position="end">
                <IconButton
                  tabIndex={-1}
                  onClick={() => setShowPassword(!showPassword)}
                  onMouseDown={(event) => event.preventDefault()}
                  edge="end"
                >
                  {showPassword ? <Visibility /> : <VisibilityOff />}
                </IconButton>
              </InputAdornment>
            ),
          },
        })}
      />
    );
  },
};

export const DateInput = (props) => {
  const { value, onChange } = props;
  const [selectedDate, setSelectedDate] = React.useState(value || new Date());

  const handleChange = (newStateValue) => {
    console.log(newStateValue);
    setSelectedDate(newStateValue);
    // return onChange(newStateValue);
  };
  const newprops = { ...props, value: selectedDate, onChange: handleChange };
  return <CustomInput.Date {...newprops} />;
};

export const DataList = (props) => <CustomInput.DataList {...props} />;

export const RadioButtons = (props) => {
  const { value, ...other } = props;
  const [val, setValue] = React.useState(value);
  const handleChange = (event) => {
    setValue(event.target.value);
  };
  const newprops = { ...other, value: val || '', onChange: handleChange };
  return <CustomInput.RadioButtons {...newprops} />;
};

export const CheckBox = (props) => <CustomInput.CheckBox {...props} />;

export const SwitchButton = (props) => <CustomInput.SwitchButton {...props} />;

export const MetricInput = (props) => <CustomInput.MetricInput {...props} />;
export const PassWord = (props) => {
  const [showPassword, setShowPassword] = React.useState(false);

  const newprops = {
    ...props,
    showPassword,
    setShowPassword,
  };

  return <CustomInput.PassWord {...newprops} />;
};
