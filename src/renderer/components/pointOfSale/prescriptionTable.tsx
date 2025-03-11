import React from 'react';
import {Button, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography} from '@mui/material';

interface PrescriptionTableProps {
   prescriptions: any[];
   addToCart: (product: any, isPrescription: boolean) => void;
}

const PrescriptionTable: React.FC<PrescriptionTableProps> = ({prescriptions, addToCart}) => (
   <TableContainer sx={{maxHeight: 300}}>
      <Table stickyHeader size="small">
         <TableHead>
            <TableRow>
               <TableCell sx={{fontWeight: 'bold'}}>Rx Number</TableCell>
               <TableCell sx={{fontWeight: 'bold'}}>Patient</TableCell>
               <TableCell sx={{fontWeight: 'bold'}}>Medication</TableCell>
               <TableCell sx={{fontWeight: 'bold'}} align="right">Price</TableCell>
               <TableCell sx={{fontWeight: 'bold'}} align="right">Insurance</TableCell>
               <TableCell sx={{fontWeight: 'bold'}} align="center">Action</TableCell>
            </TableRow>
         </TableHead>
         <TableBody>
            {prescriptions.length === 0 ? (
               <TableRow>
                  <TableCell colSpan={6} align="center" sx={{py: 3}}>
                     <Typography color="text.secondary">No prescriptions found</Typography>
                  </TableCell>
               </TableRow>
            ) : (
               prescriptions.map((rx) => (
                  <TableRow key={rx.id} hover>
                     <TableCell>{rx.rxNumber}</TableCell>
                     <TableCell>{rx.patientName}</TableCell>
                     <TableCell>{rx.medication}</TableCell>
                     <TableCell align="right">{new Intl.NumberFormat('en-US', {
                        style: 'currency',
                        currency: 'USD'
                     }).format(rx.price)}</TableCell>
                     <TableCell align="right">{new Intl.NumberFormat('en-US', {
                        style: 'currency',
                        currency: 'USD'
                     }).format(rx.insuranceCovered || 0)}</TableCell>
                     <TableCell align="center">
                        <Button
                           variant="contained"
                           size="small"
                           onClick={() =>
                              addToCart(
                                 {
                                    id: rx.id,
                                    name: rx.medication,
                                    price: rx.price - (rx.insuranceCovered || 0),
                                    category: 1,
                                    rxNumber: rx.rxNumber,
                                 },
                                 true
                              )
                           }
                        >
                           Add to Cart
                        </Button>
                     </TableCell>
                  </TableRow>
               ))
            )}
         </TableBody>
      </Table>
   </TableContainer>
);

export default PrescriptionTable;