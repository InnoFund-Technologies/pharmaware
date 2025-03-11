import React from 'react';
import {Box, Divider, Typography, Grid2, alpha} from '@mui/material';
import { green } from '@mui/material/colors';

interface CartTotalsProps {
   subtotal: number;
   discountTotal: number;
   tax: number;
   total: number;
   totalItems: number;
   formatMoney: (amount: number) => string;
}

const CartTotals: React.FC<CartTotalsProps> = ({ subtotal, discountTotal, tax, total, totalItems, formatMoney }) => (
   <Box sx={{ p: 2 }}>
      <Grid2 container spacing={2}>
         <Grid2 size={{ xs: 7 }}>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
               <Divider />
               <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Typography variant="body2" color="text.secondary">Subtotal:</Typography>
                  <Typography variant="body1">{formatMoney(subtotal)}</Typography>
               </Box>
               <Divider />
               <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Typography variant="body2" color="text.secondary">Discount:</Typography>
                  <Typography variant="body1" color="error">{formatMoney(discountTotal)}</Typography>
               </Box>
               <Divider />
               <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Typography variant="body2" color="text.secondary">Tax (5%):</Typography>
                  <Typography variant="body1">{formatMoney(tax)}</Typography>
               </Box>
               <Divider />
               <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Typography variant="body2" color="text.secondary">Items:</Typography>
                  <Typography variant="body1">{totalItems}</Typography>
               </Box>
            </Box>
         </Grid2>
         <Grid2 size={{ xs: 5 }}>
            <Box
               sx={{
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center',
                  alignItems: 'center',
                  bgcolor: alpha(green[600], 0.1),
                  borderRadius: 1,
                  p: 2,
               }}
            >
               <Typography variant="body2" fontWeight={600}>TOTAL AMOUNT</Typography>
               <Typography variant="h4" sx={{ color: green[800], fontWeight: 'bold' }}>
                  {formatMoney(total)}
               </Typography>
            </Box>
         </Grid2>
      </Grid2>
   </Box>
);

export default CartTotals;