import React from 'react';
import {
   Box,
   IconButton,
   InputAdornment,
   Paper,
   Table,
   TableBody,
   TableCell,
   TableContainer,
   TableHead,
   TableRow,
   TextField,
   Tooltip,
   Typography
} from '@mui/material';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import PercentIcon from '@mui/icons-material/Percent';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import {grey} from '@mui/material/colors';

interface CartTableProps {
   cartItems: any[];
   removeFromCart: (id: number) => void;
   updateQuantity: (id: number, qty: number) => void;
   updateDiscount: (id: number, discount: string | number) => void;
   updateDiscountType: (id: number, type: 'amount' | 'percentage') => void;
   calculateItemTotal: (item: any) => number;
   openNumPad: (type: string, id?: number, initialValue?: string) => void;
   formatMoney: (amount: number) => string;
}

const CartTable: React.FC<CartTableProps> = (
   {
      cartItems,
      removeFromCart,
      updateQuantity,
      updateDiscount,
      updateDiscountType,
      calculateItemTotal,
      openNumPad,
      formatMoney,
   }) => (
   <Paper sx={{overflow: 'hidden', p: 0}}>
      <Box sx={{p: 2, bgcolor: '#e3f2fd'}}>
         <Typography variant="h6" sx={{display: 'flex', alignItems: 'center'}}>
            <ShoppingCartIcon sx={{mr: 1, fontSize: 20}}/> Current Cart
         </Typography>
      </Box>
      <TableContainer sx={{height: 350}}>
         <Table stickyHeader size="small">
            <TableHead>
               <TableRow>
                  <TableCell sx={{py: 1.5, fontWeight: 600}}>Product Name</TableCell>
                  <TableCell sx={{py: 1.5, fontWeight: 600}}>Unit Price</TableCell>
                  <TableCell sx={{py: 1.5, fontWeight: 600}} align="center">Quantity</TableCell>
                  <TableCell sx={{py: 1.5, fontWeight: 600}} align="center">Discount</TableCell>
                  <TableCell sx={{py: 1.5, fontWeight: 600}} align="right">Total</TableCell>
                  <TableCell sx={{py: 1.5, fontWeight: 600}} align="center">Actions</TableCell>
               </TableRow>
            </TableHead>
            <TableBody>
               {cartItems.length === 0 ? (
                  <TableRow>
                     <TableCell colSpan={6} align="center" sx={{py: 8}}>
                        <ShoppingCartIcon sx={{fontSize: 40, color: grey[400], mb: 1}}/>
                        <Typography color="text.secondary">Cart is empty</Typography>
                     </TableCell>
                  </TableRow>
               ) : (
                  cartItems.map((item) => (
                     <TableRow key={item.id} hover>
                        <TableCell>
                           {item.name}
                           {item.prescription && (
                              <Typography variant="caption" display="block" color="text.secondary">
                                 Rx: {item.rxNumber}
                              </Typography>
                           )}
                        </TableCell>
                        <TableCell>{formatMoney(item.price)}</TableCell>
                        <TableCell align="center">
                           <Box sx={{display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                              <IconButton size="small" onClick={() => updateQuantity(item.id, item.quantity - 1)}>
                                 <RemoveIcon fontSize="small"/>
                              </IconButton>
                              <Typography
                                 sx={{mx: 1, cursor: 'pointer'}}
                                 onClick={() => openNumPad('quantity', item.id, item.quantity.toString())}
                              >
                                 {item.quantity}
                              </Typography>
                              <IconButton size="small" onClick={() => updateQuantity(item.id, item.quantity + 1)}>
                                 <AddIcon fontSize="small"/>
                              </IconButton>
                           </Box>
                        </TableCell>
                        <TableCell align="center">
                           <Box sx={{display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                              <TextField
                                 size="small"
                                 type="text"
                                 variant="outlined"
                                 value={item.discount || ''}
                                 onClick={() => openNumPad('discount', item.id, item.discount?.toString())}
                                 slotProps={{
                                    input: {
                                       readOnly: true,
                                       startAdornment: (
                                          <InputAdornment position="start">
                                             {item.discountType === 'amount' ? '$' : '%'}
                                          </InputAdornment>
                                       ),
                                       sx: {width: '80px'},
                                    },
                                 }}
                              />
                              <Tooltip
                                 title={item.discountType === 'amount' ? 'Switch to percentage' : 'Switch to amount'}>
                                 <IconButton
                                    size="small"
                                    onClick={() => updateDiscountType(item.id, item.discountType === 'amount' ? 'percentage' : 'amount')}
                                    sx={{ml: 1}}
                                 >
                                    {item.discountType === 'amount' ? <PercentIcon fontSize="small"/> :
                                       <AttachMoneyIcon fontSize="small"/>}
                                 </IconButton>
                              </Tooltip>
                           </Box>
                        </TableCell>
                        <TableCell align="right">{formatMoney(calculateItemTotal(item))}</TableCell>
                        <TableCell align="center">
                           <IconButton size="small" onClick={() => removeFromCart(item.id)}>
                              <DeleteIcon fontSize="small" color="error"/>
                           </IconButton>
                        </TableCell>
                     </TableRow>
                  ))
               )}
            </TableBody>
         </Table>
      </TableContainer>
   </Paper>
);

export default CartTable;