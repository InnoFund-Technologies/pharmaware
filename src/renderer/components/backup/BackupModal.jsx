import * as React from 'react';
import PropTypes from 'prop-types';
import {
  Alert,
  Button,
  Checkbox,
  Dialog,
  DialogActions,
  DialogContent,
  FormControlLabel,
  IconButton,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import { MoreHoriz } from '@mui/icons-material';

const BackupModal = ({ open, handleBackup, setOpen }) => {
  const [flagError, setFlagError] = React.useState(false);
  const date = new Date();

  const formartDate = (n) => {
    if (n < 10) {
      return `0${n}`;
    }
    return n;
  };

  const [directory, setDirectory] = React.useState({
    dirname: '',
    filename: `backup-${date.getFullYear()}-${formartDate(
      date.getMonth() + 1
    )}-${formartDate(+Date().split(' ')[2])}.sql`,
  });

  const getLocationDirectory = async () => {
    await window.ipc.send('get-directory', 'set-directory');
    return window.ipc.receive('set-directory', (data) =>
      setDirectory((prev) => ({ ...prev, dirname: data[0] }))
    );
  };

  const handleBackupClick = () => {
    if (directory.dirname === '' || directory.dirname === undefined) {
      return setFlagError(true);
    }
    handleBackup(directory);
    return setOpen(false);
  };

  const handleChange = (event) => {
    setDirectory((prev) => ({
      ...prev,
      dirname: event.target.value,
    }));
  };

  React.useEffect(() => {
    if (directory.dirname !== '') setFlagError(false);
  }, [directory.dirname]);

  return (
    <Dialog
      open={open}
      onClose={() => setOpen(false)}
      hideBackdrop
      maxWidth="md"
    >
      <DialogContent>
        <Typography variant="h5" mb={3}>
          Backup location
        </Typography>
        <Alert severity="info" sx={{ mt: 1, mb: 3 }}>
          It is recommended to use an external location
        </Alert>
        <Stack direction="row" alignItems="center" sx={{ mb: 4 }}>
          <TextField
            size="small"
            id="backupdir"
            label="Select location"
            error={flagError}
            value={directory.dirname?.replace(/\\/g, '/').slice() || ''}
            onChange={handleChange}
            onFocus={(event) => event.target.select()}
            InputProps={{
              sx: {
                color: 'text.secondary',
                width: 430,
              },
            }}
          />
          <IconButton
            sx={{
              ml: 2,
              border: ({ palette }) => `1px solid ${palette.divider}`,
              '&:hover': {
                borderColor: 'transparent',
              },
            }}
            onClick={getLocationDirectory}
          >
            <MoreHoriz />
          </IconButton>
        </Stack>
        <TextField
          size="small"
          id="backupdir"
          label="Filename"
          value={directory.filename}
          onChange={(event) =>
            setDirectory((prev) => ({ ...prev, filename: event.target.value }))
          }
          onFocus={(event) => event.target.select()}
          fullWidth
          InputProps={{
            sx: {
              color: 'text.secondary',
              mb: 3,
            },
          }}
        />
        <FormControlLabel
          control={<Checkbox />}
          label={
            <Typography varinat="body2" color="text.secondary">
              Set as default location
            </Typography>
          }
        />
      </DialogContent>
      <DialogActions>
        <Button color="primary" variant="contained" onClick={handleBackupClick}>
          Backup
        </Button>
      </DialogActions>
    </Dialog>
  );
};
BackupModal.propTypes = {
  open: PropTypes.bool.isRequired,
  handleBackup: PropTypes.func.isRequired,
  setOpen: PropTypes.func.isRequired,
};

export default BackupModal;
