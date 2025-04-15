import MuiModal, {ModalProps} from "@mui/material/Modal";
import {useAppSelector, useDispatchAction} from "@lib/redux-hooks";
import {backdropClasses, Fade, Paper} from "@mui/material";
import {ModalType} from "@redux/appActions/modalSlice";
import Backdrop from "@mui/material/Backdrop";
import {useCallback, useMemo} from "react";

interface Props extends Omit<ModalProps, "open"> {
   open: ModalType | null;
   maxWidth?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | false | string;
   persistent?: boolean;
}

// Define the mapping for maxWidth values
const maxWidthMap = {
   xs: 400, // Tiny
   sm: 600, // Small
   md: 900, // Medium
   lg: 1200, // Large
   xl: 1536, // Extra large
};

const style = {
   position: 'absolute',
   top: '50%',
   width: '100%',
   left: '50%',
   transform: 'translate(-50%, -50%)',
   boxShadow: 24,
   maxHeight: '80vh',
   overflowY: 'auto',
   p: 3,
};

export default function Modal({open, maxWidth = 'sm', sx, children, persistent, ...props}: Props) {
   const {closeModal} = useDispatchAction();
   const {onClose, ...rest} = props
   const {show} = useAppSelector((state) => state.modal);

   // Resolve the maxWidth value
   const resolvedMaxWidth = useMemo(() => typeof maxWidth === 'string' ? maxWidthMap[maxWidth] || maxWidth : maxWidth, [maxWidth]);

   const handleClose = useCallback((event: Record<string, unknown>, reason: 'backdropClick' | 'escapeKeyDown') => {
      // If persistent and trying to close via backdrop click or escape key, prevent closing
      if (persistent && (reason === 'backdropClick' || reason === 'escapeKeyDown')) {
         return;
      }

      // Call the provided onClose handler if it exists
      onClose?.(event, reason);

      // Close the modal (if not persistent or closing programmatically)
      if (!persistent || (reason !== 'backdropClick' && reason !== 'escapeKeyDown')) {
         closeModal();
      }
   }, [persistent, onClose]);

   return (
      <MuiModal
         tabIndex={-1}
         {...rest}
         open={show === open}
         onClose={handleClose}
         closeAfterTransition
         slots={{backdrop: Backdrop}}
         slotProps={{
            backdrop: {
               timeout: 500,
            },
         }}
         sx={{
            ...sx,
            top: 34,
            [`& .${backdropClasses.root}`]: {
               top: 34,
               bottom: 28
            },
         }}
      >
         <Fade in={Boolean(show)}>
            <Paper sx={[style, {maxWidth: resolvedMaxWidth}]}>
               {children}
            </Paper>
         </Fade>
      </MuiModal>
   );
}