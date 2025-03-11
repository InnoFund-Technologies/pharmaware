import React from 'react';
import { Box, Paper, Typography, Button } from '@mui/material';
import PointOfSaleIcon from '@mui/icons-material/PointOfSale';
import ShoppingBagIcon from '@mui/icons-material/ShoppingBag';

interface POSHeaderProps {
   cartItems: any[];
   setPaymentDialogOpen: (open: boolean) => void;
}

const POSHeader: React.FC<POSHeaderProps> = ({ cartItems, setPaymentDialogOpen }) => (
   <Box sx={{ p: 2, mx: -2, bgcolor: 'background.paper', position: 'sticky', top: 0, zIndex: 100 }}>
      <Paper sx={{ p: 2 }}>
         <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Typography variant="h5" sx={{ display: 'flex', alignItems: 'center' }}>
               <PointOfSaleIcon sx={{ mr: 1 }} /> Pharmacy Point of Sale
            </Typography>
            <Button
               variant="contained"
               color="primary"
               size="large"
               startIcon={<ShoppingBagIcon />}
               disabled={cartItems.length === 0}
               onClick={() => setPaymentDialogOpen(true)}
               sx={{ height: 50 }}
            >
               Process Transaction
            </Button>
         </Box>
      </Paper>
   </Box>
);

export default POSHeader;