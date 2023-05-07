import * as React from 'react';
import PropTypes from 'prop-types';
import {
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Slide,
  Typography,
} from '@mui/material';

const Transition = React.forwardRef((props, ref) => (
  <Slide direction="up" ref={ref} {...props} />
));

const AppDialog = (props) => {
  const {
    open,
    handleClose,
    dialogTitle = 'Title',
    children,
    dialogActions,
    keepMounted,
    className = '',
    style = '',
    helperText,
    ariaDescribedby,
    onEscapeKeyDown = () => undefined,
    actionsClass = '',
    contentClass = '',
    id,
  } = props;
  return (
    <Dialog
      open={open}
      onClose={(event, reason) => {
        if (reason === 'escapeKeyDown') {
          onEscapeKeyDown(event);
        }
        handleClose(event);
      }}
      disableEscapeKeyDown
      TransitionComponent={Transition}
      keepMounted={keepMounted}
      maxWidth={false}
      className={className}
      style={style}
      aria-labelledby={id}
      aria-describedby={ariaDescribedby}
    >
      <DialogTitle id={id}>{dialogTitle}</DialogTitle>
      {helperText ? (
        <small>
          <Typography className="px-4 ">{helperText}</Typography>
        </small>
      ) : undefined}
      <DialogContent className={contentClass}>{children}</DialogContent>
      <DialogActions className={actionsClass}>{dialogActions}</DialogActions>
    </Dialog>
  );
};

AppDialog.defaultProps = {
  dialogTitle: 'Title',
  style: {},
  onEscapeKeyDown: () => undefined,
  actionsClass: '',
  contentClass: '',
  ariaDescribedby: '',
  id: '',
};
AppDialog.propTypes = {
  open: PropTypes.bool.isRequired,
  handleClose: PropTypes.func.isRequired,
  dialogTitle: PropTypes.string,
  children: PropTypes.oneOfType([PropTypes.array, PropTypes.node]).isRequired,
  dialogActions: PropTypes.oneOfType([PropTypes.array, PropTypes.node])
    .isRequired,
  keepMounted: PropTypes.bool.isRequired,
  className: PropTypes.bool.isRequired,
  style: PropTypes.shape({}),
  helperText: PropTypes.string.isRequired,
  ariaDescribedby: PropTypes.string,
  onEscapeKeyDown: PropTypes,
  actionsClass: PropTypes.string,
  contentClass: PropTypes.string,
  id: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
};
export default AppDialog;
