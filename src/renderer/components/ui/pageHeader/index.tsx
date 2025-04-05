import React from 'react';
import {Box, Button, Paper, Typography} from '@mui/material';

interface Props {
   icon?: React.ReactNode;
   header?: React.ReactNode;
   sticky?: boolean;
   action?: {
      label: string;
      startIcon?: React.ReactNode;
      cb: () => void;
      disabled?: boolean;
   };

}

const PageHeader: React.FC<Props> = ({sticky, action, icon, header}) => (
   <Box sx={{px: 2, pb: 2, mx: -2, ...(sticky ? {position: 'sticky', top: 0,} : {}), zIndex: 100}}>
      <Paper sx={{p: 2}}>
         <Box sx={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
            <Typography variant="h5" sx={{display: 'flex', gap: 2, alignItems: 'center'}}>
               {icon} {header}
            </Typography>
            {
               action && (
                  <Button
                     variant="contained"
                     color="primary"
                     size="large"
                     startIcon={action.startIcon}
                     disabled={action.disabled}
                     onClick={action.cb}
                     sx={{height: 50}}
                  >
                     {action.label}
                  </Button>
               )
            }
         </Box>
      </Paper>
   </Box>
);

export default PageHeader;