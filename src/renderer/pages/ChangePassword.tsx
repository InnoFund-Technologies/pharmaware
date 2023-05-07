import * as React from 'react';
import {
  Box,
  CircularProgress,
  Divider,
  Grid,
  IconButton,
  Paper,
  TextField,
  Typography,
} from '@mui/material';
import HelpOutlineIcon from '@mui/icons-material/HelpOutline';
import { DataList, PassWord } from '../common/CustomInput';
import Section from '../containers/Section';
import StyledTooltip from '../common/StyledTooltip';
import { useAppSelector } from '../util/reduxHooks';
import { LoadingButton } from '@mui/lab';

const ChangePassword = () => {
  const users = useAppSelector((state) => state.users);
  const [flagError, setFlagError] = React.useState({
    newPass: false,
    currentPass: false,
    confirmPass: false,
  });

  const [newPassVerify, setNewPassVerify] = React.useState({
    newPass: '',
    currentPass: '',
    confirmPass: '',
  });

  const [loading, setLoading] = React.useState(false);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setNewPassVerify({
      ...newPassVerify,
      [event.target.name]: event.target.value,
    });
    const newPass = newPassVerify.newPass.split('');
    const confirmPass = newPassVerify.confirmPass.split('');
    if (event.target.name === 'confirmPass') {
      if (newPass.length > 0) {
        if (event.target.value.length > 0) {
          confirmPass.map((letter, i) => {
            if (newPass.indexOf(letter) === i) {
              return setFlagError({
                ...flagError,
                [event.target.name]: false,
              });
            }
            return setFlagError({ ...flagError, [event.target.name]: true });
          });
        } else {
          setFlagError({ ...flagError, [event.target.name]: false });
        }
      }
    } else if (event.target.name === 'newPass') {
      if (confirmPass.length > 0) {
        if (event.target.value.length > 0) {
          newPass.map((letter, i) => {
            if (confirmPass.indexOf(letter) === i) {
              return setFlagError({
                ...flagError,
                [event.target.name]: false,
              });
            }
            return setFlagError({ ...flagError, [event.target.name]: true });
          });
        } else {
          setFlagError({ ...flagError, [event.target.name]: false });
        }
      }
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
  };

  return (
    <Section>
      <Paper
        onSubmit={handleSubmit}
        component="form"
        sx={{
          width: 460,
          position: 'absolute',
          textAlign: 'center',
          p: 3,
          left: '50%',
          top: '50%',
          transform: 'translate(-50%,-50%)',
        }}
      >
        <Typography variant="h4">Change Password</Typography>
        <Box marginTop={4} marginBottom={5}>
          <Divider />
        </Box>
        <Grid container spacing={3}>
          <Grid item xs={12}>
            <DataList
              variant="outlined"
              name="username"
              label="Username"
              options={users.map((n) => n.name)}
            />
          </Grid>
          <Grid item xs={12}>
            <Box position="relative">
              <TextField
                required
                spellCheck="false"
                value={newPassVerify.currentPass}
                autoFocus
                error={flagError.currentPass}
                name="currentPass"
                onChange={handleChange}
                variant="outlined"
                fullWidth
                label="Current Password"
              />
              <Box position="absolute" top="8px" right="1px">
                <StyledTooltip
                  tabIndex={-1}
                  title={
                    <Typography color="inherit" variant="caption">
                      If you have forgotten your password you need the Admin to
                      login to override the current password under Users in
                      Control Panel!
                    </Typography>
                  }
                >
                  <IconButton>
                    <HelpOutlineIcon />
                  </IconButton>
                </StyledTooltip>
              </Box>
            </Box>
          </Grid>
          <Grid item xs={12}>
            <PassWord
              onChange={handleChange}
              name="newPass"
              error={flagError.newPass}
              required
              value={newPassVerify.newPass}
              spellCheck="false"
              variant="outlined"
              fullWidth
              label="New Password"
            />
          </Grid>
          <Grid item xs={12}>
            <PassWord
              onChange={handleChange}
              error={flagError.confirmPass}
              name="confirmPass"
              value={newPassVerify.confirmPass}
              required
              spellCheck="false"
              variant="outlined"
              fullWidth
              label="Confirm Password"
            />
          </Grid>
          <Grid item xs={12}>
            <Box marginTop={2}>
              <LoadingButton
                variant="contained"
                loading={loading}
                loadingPosition="start"
                startIcon={<CircularProgress />}
                sx={{ py: 0 }}
                onClick={() => setLoading(!loading)}
              >
                Change Password
              </LoadingButton>
            </Box>
          </Grid>
        </Grid>
      </Paper>
    </Section>
  );
};

export default ChangePassword;
