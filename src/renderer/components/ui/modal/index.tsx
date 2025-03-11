import MuiModal, {ModalProps} from "@mui/material/Modal";
import {useAppSelector, useDispatchAction} from "@lib/redux-hooks";
import {backdropClasses, Box, Fade} from "@mui/material";
import {ModalType} from "@redux/appActions/modalSlice";
import Backdrop from "@mui/material/Backdrop";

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
   bgcolor: 'background.paper',
   border: '2px solid #000',
   borderRadius: 4,
   boxShadow: 24,
   maxHeight: '70vh',
   overflowY: 'auto',
   p: 4,
};

export default function Modal({open, maxWidth = 'sm', sx, children, persistent, ...props}: Props) {
   const {closeModal} = useDispatchAction();
   const {show} = useAppSelector((state) => state.modal);

   // Resolve the maxWidth value
   const resolvedMaxWidth = typeof maxWidth === 'string' ? maxWidthMap[maxWidth] || maxWidth : maxWidth;

   return (
      <MuiModal
         {...props}
         open={show === open}
         onClose={!persistent ? closeModal : undefined}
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
               top: 34
            },
         }}
      >
         <Fade in={Boolean(show)}>
            <Box sx={[style, {maxWidth: resolvedMaxWidth}]}>
               {children}
            </Box>
         </Fade>
      </MuiModal>
   );
}