import React, {useRef} from 'react';
import {Button, Dialog, DialogActions, DialogContent, DialogTitle, InputAdornment, TextField} from '@mui/material';
import NumPad from "@components/pointOfSale/numPad";

interface NumPadDialogProps {
   open: boolean;
   onClose: () => void;
   numPadValue: string;
   setNumPadValue: (value: string) => void;
   numPadTarget: { type: string; id?: number } | null;
   cartItems: any[];
   handleNumPadClick: (value: string) => void;
   applyNumPadValue: () => void;
}

const NumPadDialog: React.FC<NumPadDialogProps> = (
   {
      open,
      onClose,
      numPadValue,
      setNumPadValue,
      numPadTarget,
      cartItems,
      handleNumPadClick,
      applyNumPadValue,
   }) => {
   const numPadInputRef = useRef<HTMLInputElement>(null);

   return (
      <Dialog open={open} onClose={onClose} maxWidth="xs" fullWidth>
         <DialogTitle>
            Enter{' '}
            {numPadTarget?.type === 'tendered'
               ? 'Amount'
               : numPadTarget?.type === 'quantity'
                  ? 'Quantity'
                  : 'Discount'}
         </DialogTitle>
         <DialogContent>
            <TextField
               variant="outlined"
               fullWidth
               value={numPadValue}
               onChange={(e) => setNumPadValue(e.target.value)}
               sx={{mb: 2, fontSize: '1.5rem', input: {textAlign: 'right'}}}
               slotProps={{
                  input: {
                     readOnly: true,
                     startAdornment:
                        numPadTarget?.type === 'discount' && cartItems.find((item) => item.id === numPadTarget.id)?.discountType === 'amount' ? (
                           <InputAdornment position="start">$</InputAdornment>
                        ) : numPadTarget?.type === 'discount' && cartItems.find((item) => item.id === numPadTarget.id)?.discountType === 'percentage' ? (
                           <InputAdornment position="start">%</InputAdornment>
                        ) : numPadTarget?.type === 'tendered' ? (
                           <InputAdornment position="start">$</InputAdornment>
                        ) : null,
                  }
               }}
            />
            <NumPad
               numPadValue={numPadValue}
               setNumPadValue={setNumPadValue}
               handleNumPadClick={handleNumPadClick}
               numPadInputRef={numPadInputRef}/>
         </DialogContent>
         <DialogActions>
            <Button onClick={onClose}>Cancel</Button>
            <Button variant="contained" color="primary" onClick={() => {
               applyNumPadValue();
               onClose();
            }}>
               Apply
            </Button>
         </DialogActions>
      </Dialog>
   );
}
export default NumPadDialog;