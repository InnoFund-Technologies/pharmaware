import React from 'react';
import { Paper, Typography, Divider, Box, Button } from '@mui/material';
import ReceiptLongIcon from '@mui/icons-material/ReceiptLong';

interface POSActionsProps {
   cartItems: any[];
   setCartItems: (items: any[]) => void;
}

const POSActions: React.FC<POSActionsProps> = ({ cartItems, setCartItems }) => (
   <Paper sx={{ p: 2, mb: 2, position: 'sticky', top: 116 }}>
      <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center' }}>
         <ReceiptLongIcon sx={{ mr: 1, fontSize: 20 }} /> Actions
      </Typography>
      <Divider sx={{ mb: 2 }} />
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
         <Button
            variant="outlined"
            color="error"
            onClick={() => setCartItems([])}
            disabled={cartItems.length === 0}
            fullWidth
         >
            Clear Cart
         </Button>
         <Button variant="outlined" fullWidth>Save Transaction</Button>
         <Button variant="outlined" fullWidth>Customer History</Button>
      </Box>
   </Paper>
);

export default POSActions;