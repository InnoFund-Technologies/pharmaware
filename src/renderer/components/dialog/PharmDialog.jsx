import * as React from 'react';
import { string, bool } from 'prop-types';
import { visuallyHidden } from '@mui/utils';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import Autocomplete from '@mui/material/Autocomplete';
import TextField from '@mui/material/TextField';
import { useSelector } from 'react-redux';
import { Box } from '@mui/material';
import { PassWord } from '../../common/CustomInput';
import { useDisplay } from '../../context/DisplayProvider';

const dialogLayout = ({ actions, content, title }) => (
  <>
    <DialogTitle>{title}</DialogTitle>
    <DialogContent>{content}</DialogContent>
    <DialogActions sx={{ p: 3 }}>
      {actions.map(({ func, name }) => (
        <Button variant="contained" onClick={func} key={name}>
          {name}
        </Button>
      ))}
    </DialogActions>
  </>
);

const Content = ({ component }) => {
  const sales = useSelector((state) => state.sales);

  switch (component) {
    case 'reprint-script':
      return dialogLayout({
        title: 'Enter script number',
        content: (
          <Autocomplete
            disablePortal
            options={sales}
            sx={{ width: 300 }}
            getOptionLabel={(n) => n.rx}
            renderInput={(params) => (
              // eslint-disable-next-line react/jsx-props-no-spreading
              <TextField {...params} label="Search script" />
            )}
          />
        ),
        actions: [
          {
            name: 'Find script',
          },
        ],
      });
    case 'password':
      return dialogLayout({
        title: 'Enter password',
        content: (
          <Box sx={{ py: 2, width: 500 }}>
            <PassWord
              fullWidth
              name="password"
              noVisibility
              sx={{ fontSize: '2rem' }}
              required
              autoFocus
              label="Password"
              variant="standard"
            />
          </Box>
        ),
        actions: [
          {
            name: 'Confirm',
          },
        ],
      });

    default:
      return <Box sx={{ visuallyHidden }} />;
  }
};

Content.propTypes = {
  component: string.isRequired,
};

const PharmDialog = ({ open, component }) => {
  const { handleModal } = useDisplay();

  return (
    <Dialog
      open={open}
      onClose={() => handleModal()}
      hideBackdrop
      maxWidth="md"
    >
      <Content component={component} />
    </Dialog>
  );
};

PharmDialog.propTypes = {
  open: bool.isRequired,
  component: string.isRequired,
};

export default PharmDialog;
