import React, {RefObject} from 'react';
import {Box, Divider, Grid2, Paper, TextField, Typography} from '@mui/material';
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
      <Grid2 container spacing={1}>
         {['7', '8', '9', '4', '5', '6', '1', '2', '3', '0', '.'].map((num) => (
            <Grid2 size={{xs: 4}} key={num}>
               <NumPadButton variant="outlined" fullWidth onClick={() => handleNumPadClick(num)}>
                  {num}
               </NumPadButton>
            </Grid2>
         ))}
         <Grid2 size={{xs: 4}}>
            <NumPadButton variant="contained" color="primary" fullWidth onClick={() => handleNumPadClick('enter')}>
               Enter
            </NumPadButton>
         </Grid2>
         <Grid2 size={{xs: 4}}>
            <NumPadButton variant="contained" color="error" fullWidth onClick={() => handleNumPadClick('clear')}>
               Clear
            </NumPadButton>
         </Grid2>
         <Grid2 size={{xs: 4}}>
            <NumPadButton variant="outlined" color="warning" fullWidth onClick={() => handleNumPadClick('backspace')}>
               ←
            </NumPadButton>
         </Grid2>
      </Grid2>
   </Paper>
);

export default NumPad;