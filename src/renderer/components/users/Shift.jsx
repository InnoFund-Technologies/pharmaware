import * as React from 'react';
import PropTypes from 'prop-types';
import { Autorenew, CalendarToday } from '@mui/icons-material';
import { Alert, Box, Typography } from '@mui/material';

const Shift = ({ shiftCase }) => {
  if (shiftCase === 'pending') {
    return (
      <Alert
        sx={{ width: 'fit-content', whiteSpace: 'nowrap' }}
        severity="info"
        icon={<Autorenew />}
      >
        <Box display="block">Pending</Box>
        <Typography variant="caption">morning</Typography>
      </Alert>
    );
  }
  if (shiftCase === 'now') {
    return (
      <Alert
        sx={{ width: 'fit-content', whiteSpace: 'nowrap' }}
        severity="info"
      >
        <Box display="block">Now</Box>
        <Typography variant="caption">morning</Typography>
      </Alert>
    );
  }
  if (shiftCase === 'done') {
    return (
      <Alert
        sx={{ width: 'fit-content', whiteSpace: 'nowrap' }}
        severity="success"
      >
        <Box display="block">Done</Box>
        <Typography variant="caption">morning</Typography>
      </Alert>
    );
  }
  if (shiftCase === 'absent') {
    return (
      <Alert
        sx={{ width: 'fit-content', whiteSpace: 'nowrap' }}
        severity="success"
      >
        <Box display="block">Absent</Box>
        <Typography variant="caption">morning</Typography>
      </Alert>
    );
  }
  if (shiftCase === 'day_off') {
    return (
      <Alert
        sx={{ width: 'fit-content', whiteSpace: 'nowrap' }}
        severity="success"
        icon={<CalendarToday />}
      >
        <Box display="block">Day Off</Box>
        <Typography variant="caption">morning</Typography>
      </Alert>
    );
  }
  return (
    <Alert
      sx={{ width: 'fit-content', whiteSpace: 'nowrap' }}
      severity="warning"
    >
      Not Assigned
    </Alert>
  );
};
Shift.propTypes = {
  shiftCase: PropTypes.string.isRequired,
};
export default Shift;
