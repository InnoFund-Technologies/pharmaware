import * as React from 'react';
import Snackbar, { SnackbarCloseReason } from '@mui/material/Snackbar';
import { Alert, AlertColor } from "@mui/material";

export interface SnackbarMessage {
   message: string;
   key: number;
   severity: AlertColor;
}

// Create a module-level state to store snackbar data
let snackPack: SnackbarMessage[] = [];
let openSnacks: Record<number, boolean> = {};
let positions: Record<number, number> = {};
let listeners: React.Dispatch<React.SetStateAction<number>>[] = [];

// Notify all components that use the hook about state changes
const notifyListeners = () => {
   listeners.forEach(listener => listener(Date.now()));
};

// Core functions to manage snackbars
const showSnackbar = (message: string, severity: AlertColor) => {
   const newSnack = { message, key: new Date().getTime(), severity };

   // Calculate position based on how many are currently open
   const visibleSnacks = Object.keys(openSnacks).filter(k => openSnacks[Number(k)]).length;

   snackPack = [...snackPack, newSnack];
   openSnacks = { ...openSnacks, [newSnack.key]: true };
   positions = { ...positions, [newSnack.key]: visibleSnacks };

   notifyListeners();
};

const closeSnackbar = (key: number) => {
   openSnacks = { ...openSnacks, [key]: false };
   notifyListeners();
};

const removeSnackbar = (key: number) => {
   const removedPosition = positions[key];

   snackPack = snackPack.filter(item => item.key !== key);

   // Remove from positions
   const { [key]: _, ...restPositions } = positions;
   positions = { ...restPositions };

   // Adjust positions of remaining snackbars
   Object.keys(positions).forEach((k) => {
      const numKey = Number(k);
      const pos = positions[numKey];
      if (pos > removedPosition) {
         positions[numKey] = pos - 1;
      }
   });

   notifyListeners();
};

// Create the hook API
export const useSnackbar = () => {
   // Use a state to force re-renders when snackbar state changes
   const [_, setUpdateSignal] = React.useState(0);

   // Register this component to be notified of changes
   React.useEffect(() => {
      listeners.push(setUpdateSignal);
      return () => {
         listeners = listeners.filter(listener => listener !== setUpdateSignal);
      };
   }, []);

   // Return the API methods
   return {
      success: (message: string) => showSnackbar(message, 'success'),
      error: (message: string) => showSnackbar(message, 'error'),
      warning: (message: string) => showSnackbar(message, 'warning'),
      info: (message: string) => showSnackbar(message, 'info')
   };
};

// Component to render the snackbars
export const SnackbarProvider: React.FC = () => {
   // Use a state to force re-renders when snackbar state changes
   const [_, setUpdateSignal] = React.useState(0);

   // Register this component to be notified of changes
   React.useEffect(() => {
      listeners.push(setUpdateSignal);
      return () => {
         listeners = listeners.filter(listener => listener !== setUpdateSignal);
      };
   }, []);

   const handleClose = (key: number) => (
      _: unknown,
      reason?: SnackbarCloseReason,
   ) => {
      if (reason === 'clickaway') {
         return;
      }
      closeSnackbar(key);
   };

   const handleExited = (key: number) => () => {
      removeSnackbar(key);
   };

   return (
      <>
         {snackPack.map((snack) => (
            <Snackbar
               key={snack.key}
               open={openSnacks[snack.key] || false}
               onClose={handleClose(snack.key)}
               slotProps={{ transition: { onExited: handleExited(snack.key) } }}
               autoHideDuration={6000}
               anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
               sx={{ bottom: { xs: 40 + (positions[snack.key] * 70) } }}
            >
               <Alert
                  severity={snack.severity}
                  onClose={handleClose(snack.key)}
                  sx={{ width: '100%', py: 1.2, px: 2, color: 'white' }}
                  variant="filled"
               >
                  {snack.message}
               </Alert>
            </Snackbar>
         ))}
      </>
   );
};
