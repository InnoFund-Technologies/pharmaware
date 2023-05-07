import * as React from 'react';
import PropTypes from 'prop-types';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import { Box, IconButton } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';

const AppDialog = (props) => {
   const { title, content, action } = props;
   const { handleModal, open } = props;
   const handleClose = () => handleModal({ show: '', open: false });

   return (
      <div>
         <Dialog open={open} onClose={handleClose}>
            <DialogTitle>
               <IconButton
                  aria-label="close dialog"
                  sx={{
                     position: 'absolute',
                     right: (theme) => theme.spacing(0.5),
                     top: (theme) => theme.spacing(0.5),
                  }}
                  onClick={handleClose}
               >
                  <CloseIcon />
               </IconButton>
               {title}
            </DialogTitle>
            <DialogContent>{content}</DialogContent>
            <Box pt={2}>
               <DialogActions>{action}</DialogActions>
            </Box>
         </Dialog>
      </div>
   );
};

AppDialog.propTypes = {
   open: PropTypes.bool.isRequired,
   title: PropTypes.string.isRequired,
   content: PropTypes.oneOfType([PropTypes.node, PropTypes.object]).isRequired,
   action: PropTypes.oneOfType([PropTypes.node, PropTypes.object]).isRequired,
   handleModal: PropTypes.func.isRequired,
};
export default AppDialog;
