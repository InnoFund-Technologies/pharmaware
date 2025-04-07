import React, {RefObject} from 'react';
import {Box, Divider, Grid, Paper, TextField, Typography} from '@mui/material';
import {NumPadButton} from './numPadButton';

interface NumPadProps {
   numPadValue: string;
   setNumPadValue: (value: string) => void;
   handleNumPadClick: (value: string) => void;
   numPadInputRef: RefObject<HTMLInputElement| null> ;
}

const NumPad: React.FC<NumPadProps> = ({numPadValue, setNumPadValue, handleNumPadClick, numPadInputRef}) => (
   <Paper sx={{p: 2, position: 'sticky', top: 348}}>
      <Typography variant="h6" gutterBottom>Numeric Keypad</Typography>
      <Divider sx={{mb: 2}}/>
      <Box sx={{mb: 2}}>
         <TextField
            variant="outlined"
            fullWidth
            value={numPadValue}
            onChange={(e) => setNumPadValue(e.target.value)}
            placeholder="Enter value..."
            inputRef={numPadInputRef}
            slotProps={{
               input: {
                  readOnly: true,
                  sx: {fontSize: '1.25rem', textAlign: 'right'},
               }
            }}
         />
      </Box>
      <Grid container spacing={1}>
         {['7', '8', '9', '4', '5', '6', '1', '2', '3', '0', '.'].map((num) => (
            <Grid size={{xs: 4}} key={num}>
               <NumPadButton variant="outlined" fullWidth onClick={() => handleNumPadClick(num)}>
                  {num}
               </NumPadButton>
            </Grid>
         ))}
         <Grid size={{xs: 4}}>
            <NumPadButton variant="contained" color="primary" fullWidth onClick={() => handleNumPadClick('enter')}>
               Enter
            </NumPadButton>
         </Grid>
         <Grid size={{xs: 4}}>
            <NumPadButton variant="contained" color="error" fullWidth onClick={() => handleNumPadClick('clear')}>
               Clear
            </NumPadButton>
         </Grid>
         <Grid size={{xs: 4}}>
            <NumPadButton variant="outlined" color="warning" fullWidth onClick={() => handleNumPadClick('backspace')}>
               ←
            </NumPadButton>
         </Grid>
      </Grid>
   </Paper>
);

export default NumPad;