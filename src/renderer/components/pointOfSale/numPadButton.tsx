import {styled} from '@mui/system';
import {Button} from '@mui/material';

export const NumPadButton = styled(Button)(() => ({
   minWidth: '60px',
   height: '60px',
   margin: '4px',
   borderRadius: '8px',
   fontSize: '1.25rem',
   fontWeight: 'bold',
}));