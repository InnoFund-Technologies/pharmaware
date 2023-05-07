import * as React from 'react';
import { Tooltip, styled, tooltipClasses } from '@mui/material';
import { grey } from '@mui/material/colors';

export default styled(({ className, ...props }) => (
   <Tooltip {...props} classes={{ popper: className }} />
))(({ theme }) => ({
   [`& .${tooltipClasses.tooltip}`]: {
      backgroundColor: theme.palette.mode === 'light' ? grey[900] : '#ffffffab',
      color: theme.palette.mode === 'light' ? '#fff' : 'rgba(0, 0, 0, 0.9)',
      boxShadow: theme.shadows[1],
      maxWidth: 220,
      fontSize: theme.typography.pxToRem(14),
   },
}));
