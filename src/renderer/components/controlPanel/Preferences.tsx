import {
  Box,
  Divider,
  FormControlLabel,
  FormHelperText,
  Grid,
  Radio,
  RadioGroup,
  Switch,
  ToggleButton,
  ToggleButtonGroup,
  Typography,
} from '@mui/material';
import {usePreferences} from "@renderer/context/UtilityProvider";

const Preferences = () => {
  const {
    textCase,
    colorMode,
    dense,
    handleColorMode,
    handleChangeDense,
    handleTextCase,
  } = usePreferences();

  return (
    <div>
      <Typography variant="h5">Preferences</Typography>
      <Divider sx={{ my: 3 }} />
      <Box mt={6}>
        <Grid container spacing={2} justifyContent="center">
          <Grid item container xs={10} spacing={2} justifyContent="center">
            <Grid item xs={12} justifyContent="center" spacing={3} container>
              <Grid container item xs={6} alignItems="center">
                Description
              </Grid>
              <Grid
                container
                item
                xs={6}
                justifyContent="flex-start"
                alignItems="center"
              >
                Action
              </Grid>
            </Grid>
            <Grid item xs={12} container>
              <Divider />
            </Grid>
            <Grid item xs={12} justifyContent="center" spacing={3} container>
              <Grid container item xs={6} alignItems="center">
                <Typography>Theme</Typography>
                <Grid container item xs={12}>
                  <FormHelperText>Changes color mode</FormHelperText>
                </Grid>
              </Grid>
              <Grid
                container
                item
                xs={6}
                justifyContent="flex-start"
                alignItems="center"
              >
                <RadioGroup
                  value={colorMode}
                  onChange={(event) => handleColorMode(event.target.value)}
                >
                  <FormControlLabel
                    value="light"
                    control={<Radio />}
                    label="Light"
                  />
                  <FormControlLabel
                    value="dark"
                    control={<Radio />}
                    label="Dark"
                  />
                  <FormControlLabel
                    value="system"
                    control={<Radio />}
                    label="System"
                  />
                </RadioGroup>
              </Grid>
              <Grid item xs={12}>
                <Divider />
              </Grid>
            </Grid>
            <Grid item xs={12} justifyContent="center" spacing={3} container>
              <Grid container item xs={6} alignItems="center">
                <Typography>Tables</Typography>
                <Grid container item xs={12}>
                  <FormHelperText>
                    Creates table rows with bigger padding
                  </FormHelperText>
                </Grid>
              </Grid>
              <Grid
                container
                item
                xs={6}
                justifyContent="flex-start"
                alignItems="center"
              >
                <Switch checked={dense} onChange={handleChangeDense} />
              </Grid>
              <Grid item xs={12}>
                <Divider />
              </Grid>
            </Grid>
            <Grid item xs={12} justifyContent="center" spacing={3} container>
              <Grid container item xs={6} alignItems="center">
                <Typography>Text Case</Typography>
              </Grid>
              <Grid
                container
                item
                xs={6}
                justifyContent="flex-start"
                alignItems="center"
              >
                <ToggleButtonGroup
                  size="small"
                  value={textCase}
                  exclusive
                  onChange={(
                    _event: unknown,
                    value: 'initial' | 'uppercase'
                  ) => handleTextCase(value)}
                  aria-label="text alignment"
                >
                  <ToggleButton value="initial" aria-label="centered">
                    Initial
                  </ToggleButton>
                  <ToggleButton value="uppercase" aria-label="left aligned">
                    Uppercase
                  </ToggleButton>
                </ToggleButtonGroup>
              </Grid>
              <Grid item xs={12}>
                <Divider />
              </Grid>
            </Grid>
          </Grid>
        </Grid>
      </Box>
    </div>
  );
};

export default Preferences;
