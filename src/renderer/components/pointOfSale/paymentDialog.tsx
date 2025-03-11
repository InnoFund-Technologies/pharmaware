import React from 'react';
import {
   Box,
   Button,
   Dialog,
   DialogActions,
   DialogContent,
   DialogTitle,
   FormControl,
   FormControlLabel,
   Grid2,
   InputAdornment,
   InputLabel,
   MenuItem,
   Radio,
   RadioGroup,
   Select,
   TextField,
   Typography
} from '@mui/material';
import MoneyIcon from '@mui/icons-material/Money';

interface PaymentDialogProps {
   open: boolean;
   onClose: () => void;
   total: number;
   paymentMethod: string;
   setPaymentMethod: (method: string) => void;
   amountTendered: string;
   setAmountTendered: (amount: string) => void;
   openNumPad: (type: string, id?: number, initialValue?: string) => void;
   formatMoney: (amount: number) => string;
   completePayment: () => void;
}

const PaymentDialog: React.FC<PaymentDialogProps> = (
   {
      open,
      onClose,
      total,
      paymentMethod,
      setPaymentMethod,
      amountTendered,
      setAmountTendered,
      openNumPad,
      formatMoney,
      completePayment,
   }) => (
   <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>
         <Box sx={{display: 'flex', alignItems: 'center'}}>
            <MoneyIcon sx={{mr: 1}}/> Complete Payment
         </Box>
      </DialogTitle>
      <DialogContent dividers>
         <Typography variant="h6" gutterBottom>Total Amount: {formatMoney(total)}</Typography>
         <FormControl component="fieldset" sx={{mb: 2}}>
            <Typography variant="subtitle2" gutterBottom>Payment Method</Typography>
            <RadioGroup value={paymentMethod} onChange={(e) => setPaymentMethod(e.target.value)} row>
               <FormControlLabel value="cash" control={<Radio/>} label="Cash"/>
               <FormControlLabel value="card" control={<Radio/>} label="Card"/>
               <FormControlLabel value="insurance" control={<Radio/>} label="Insurance"/>
            </RadioGroup>
         </FormControl>
         {paymentMethod === 'cash' && (
            <Box sx={{mb: 2}}>
               <TextField
                  label="Amount Tendered"
                  variant="outlined"
                  fullWidth
                  value={amountTendered}
                  onChange={(e) => setAmountTendered(e.target.value)}
                  onClick={() => openNumPad('tendered', undefined, amountTendered)}
                  InputProps={{
                     readOnly: true,
                     startAdornment: <InputAdornment position="start">$</InputAdornment>,
                  }}
               />
               {parseFloat(amountTendered) > total && (
                  <Box sx={{mt: 1, p: 1, bgcolor: '#e8f5e9', borderRadius: 1}}>
                     <Typography>Change Due: {formatMoney(parseFloat(amountTendered) - total)}</Typography>
                  </Box>
               )}
            </Box>
         )}
         {paymentMethod === 'card' && (
            <Box sx={{mb: 2}}>
               <FormControl fullWidth sx={{mb: 2}}>
                  <InputLabel>Card Type</InputLabel>
                  <Select label="Card Type" defaultValue="visa">
                     <MenuItem value="visa">Visa</MenuItem>
                     <MenuItem value="mastercard">Mastercard</MenuItem>
                     <MenuItem value="amex">American Express</MenuItem>
                     <MenuItem value="discover">Discover</MenuItem>
                  </Select>
               </FormControl>
               <TextField label="Card Number" variant="outlined" fullWidth placeholder="XXXX XXXX XXXX XXXX"
                          sx={{mb: 2}}/>
               <Grid2 container spacing={2}>
                  <Grid2 size={{xs: 6}}>
                     <TextField label="Expiry Date" variant="outlined" fullWidth placeholder="MM/YY"/>
                  </Grid2>
                  <Grid2 size={{xs: 6}}>
                     <TextField label="CVV" variant="outlined" fullWidth placeholder="XXX"/>
                  </Grid2>
               </Grid2>
            </Box>
         )}
         {paymentMethod === 'insurance' && (
            <Box sx={{mb: 2}}>
               <TextField label="Insurance Provider" variant="outlined" fullWidth sx={{mb: 2}}/>
               <TextField label="Policy Number" variant="outlined" fullWidth sx={{mb: 2}}/>
               <TextField label="Member ID" variant="outlined" fullWidth/>
            </Box>
         )}
      </DialogContent>
      <DialogActions>
         <Button onClick={onClose}>Cancel</Button>
         <Button
            variant="contained"
            color="primary"
            disabled={paymentMethod === 'cash' && (!amountTendered || parseFloat(amountTendered) < total)}
            onClick={completePayment}
         >
            Complete Payment
         </Button>
      </DialogActions>
   </Dialog>
);

export default PaymentDialog;