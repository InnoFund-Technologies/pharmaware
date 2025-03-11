import Grid2 from "@mui/material/Grid2";
import React, {useState} from "react";
import {Button, styled} from "@mui/material";

// Custom styled NumPad component
const NumPadButton = styled(Button)(() => ({
   minWidth: '60px',
   height: '60px',
   margin: '4px',
   borderRadius: '8px',
   fontSize: '1.25rem',
   fontWeight: 'bold',
}));

export default function Numpad () {
   const [numPadValue, setNumPadValue] = useState('');
   const [numPadTarget, setNumPadTarget] = useState<{ type: string; id?: number } | null>(null);

   // Handle discount change
   const updateDiscount = (productId: number, discountValue: string | number) => {
      const updatedCart = cartItems.map((item) =>
         item.id === productId
            ? {
               ...item,
               discount: typeof discountValue === 'string' ? parseFloat(discountValue) || 0 : discountValue,
            }
            : item
      );
      setCartItems(updatedCart);
   };

   // Apply NumPad value to the appropriate target
   const applyNumPadValue = () => {
      if (!numPadTarget) return;

      const value = parseFloat(numPadValue);
      if (isNaN(value)) return;

      if (numPadTarget.type === 'tendered') {
         setAmountTendered(value.toString());
      } else if (numPadTarget.type === 'discount' && numPadTarget.id) {
         updateDiscount(numPadTarget.id, value);
      } else if (numPadTarget.type === 'quantity' && numPadTarget.id) {
         updateQuantity(numPadTarget.id, value);
      }

      setNumPadValue('');
   };

   // Handle NumPad input
   const handleNumPadClick = (value: string) => {
      if (value === 'backspace') {
         setNumPadValue((prev) => prev.slice(0, -1));
      } else if (value === 'clear') {
         setNumPadValue('');
      } else if (value === 'enter') {
         applyNumPadValue();
      } else {
         // Don't allow multiple decimal points
         if (value === '.' && numPadValue.includes('.')) return;
         setNumPadValue((prev) => prev + value);
      }
   };

   return (
      <Grid2 container spacing={1}>
         {['7', '8', '9', '4', '5', '6', '1', '2', '3', '0', '.'].map((num) => (
            <Grid2 size={{xs: 4}} key={num}>
               <NumPadButton variant="outlined" fullWidth onClick={() => handleNumPadClick(num)}>
                  {num}
               </NumPadButton>
            </Grid2>
         ))}
         <Grid2 size={{xs: 4}}>
            <NumPadButton variant="contained" color="primary" fullWidth
                          onClick={() => handleNumPadClick('enter')}>
               Enter
            </NumPadButton>
         </Grid2>
         <Grid2 size={{xs: 4}}>
            <NumPadButton variant="contained" color="error" fullWidth
                          onClick={() => handleNumPadClick('clear')}>
               Clear
            </NumPadButton>
         </Grid2>
         <Grid2 size={{xs: 4}}>
            <NumPadButton variant="outlined" color="warning" fullWidth
                          onClick={() => handleNumPadClick('backspace')}>
               ←
            </NumPadButton>
         </Grid2>
      </Grid2>
   )
}