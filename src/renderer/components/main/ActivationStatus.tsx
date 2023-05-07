import Backdrop from '@mui/material/Backdrop';
import Button from '@mui/material/Button';
import Grid from '@mui/material/Grid';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import { useAction } from '../../util/hooks';
import { useAppSelector } from '../../util/reduxHooks';

const ActivationStatus = () => {
  const sysActStatus = useAppSelector((state) => state.activation.status);
  const { activateSystem } = useAction();

  return sysActStatus ? (
    <div />
  ) : (
    <Backdrop
      open={!sysActStatus}
      sx={{ zIndex: 10, backdropFilter: 'blur(1px)' }}
    >
      <Paper
        elevation={2}
        sx={{
          borderLeft: ({ palette }) => `5px solid ${palette.error.main}`,
          mb: 2,
          borderRadius: 4,
        }}
      >
        <Grid container p={2}>
          <Grid item xs={4}>
            <Typography variant="h6">Dispenseware is not activated!</Typography>
            <Typography variant="body2" color="text.secondary">
              Please add a valid licence to activate
            </Typography>
          </Grid>
          <Grid
            item
            xs={8}
            container
            alignItems="center"
            justifyContent="flex-end"
          >
            <TextField
              size="small"
              variant="outlined"
              autoFocus
              placeholder="Enter your liscence key"
              color="success"
            />
            <span>
              <Button
                sx={{ ml: 2 }}
                onClick={() => activateSystem(true)}
                variant="contained"
                color="primary"
              >
                Activate
              </Button>
            </span>
          </Grid>
        </Grid>
      </Paper>
    </Backdrop>
  );
};

export default ActivationStatus;
